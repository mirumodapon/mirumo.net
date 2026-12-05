import { existsSync } from 'node:fs'
import path from 'node:path'
import { createMarkdown, type MarkdownRenderer } from '@mirumo/markdown'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath, runnerImport, type Plugin } from 'vite'
import type { PageConfig } from '../config'
import { loadPage } from './document'
import { htmlFile, listPages, slugFromUrl, type PageFile } from './pages'

export const themeStorageKey = 'page:theme'

const entryUrl = (slug: string) => `/@page/entry.js?slug=${encodeURIComponent(slug)}`
const documentUrl = (slug: string) => `/@page/document.js?slug=${encodeURIComponent(slug)}`
const entryPrefix = '\0page-entry:'
const documentPrefix = '\0page-document:'

const themePreload = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)})
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {}`

export type PagePluginOptions = {
  config?: string
  content?: string
}

function virtualSlug(id: string, url: string): string | undefined {
  const [pathname, query = ''] = id.split('?')
  if (pathname !== url) return undefined
  return new URLSearchParams(query).get('slug') ?? undefined
}

function pageList(pages: PageFile[]): string {
  const items = pages.map(
    ({ slug }) => `<li><a href="/${slug}${slug ? '/' : ''}">/${slug}</a></li>`,
  )
  return `<!doctype html><meta charset="utf-8" /><title>pages</title><ul>${items.join('')}</ul>`
}

export function page({
  config = 'page.config.ts',
  content = 'pages',
}: PagePluginOptions = {}): Plugin {
  let root = ''
  let configPath = ''
  let contentDir = ''
  let renderer: Promise<MarkdownRenderer> | undefined

  const loadConfig = async (): Promise<PageConfig> => {
    if (!existsSync(configPath)) return {}
    try {
      const { module } = await runnerImport<{ default?: PageConfig }>(configPath, {
        configFile: false,
        root,
        logLevel: 'silent',
      })
      return module.default ?? {}
    } catch (error) {
      throw new Error(
        `[page] ${config}: could not load it at build time. Import definePage from '@mirumo/page/config', not '@mirumo/page'.`,
        { cause: error },
      )
    }
  }

  const findPage = async (slug: string) =>
    (await listPages(contentDir)).find((entry) => entry.slug === slug)

  const load = async (entry: PageFile) =>
    loadPage(
      entry.file,
      path.posix.dirname(htmlFile(root, entry.slug)),
      await (renderer ??= createMarkdown()),
      await loadConfig(),
    )

  const slugOfHtml = (file: string) => {
    const dir = path.posix.dirname(path.posix.relative(root, normalizePath(file)))
    return dir === '.' ? '' : dir
  }

  return {
    name: 'mirumo:page',
    enforce: 'pre',
    async config(user) {
      const base = normalizePath(path.resolve(user.root ?? process.cwd()))
      const pages = await listPages(normalizePath(path.resolve(base, content)))
      if (pages.length === 0) throw new Error(`[page] no markdown pages in ${content}/`)
      const input = Object.fromEntries(
        pages.map(({ slug }) => [slug || 'index', htmlFile(base, slug)]),
      )
      return { build: { rollupOptions: { input } } }
    },
    configResolved(resolved) {
      root = normalizePath(resolved.root)
      configPath = normalizePath(`${root}/${config}`)
      contentDir = normalizePath(path.resolve(root, content))
    },
    configureServer(server) {
      server.watcher.add([contentDir, configPath])
      server.watcher.on('all', (_event, file) => {
        const changed = normalizePath(file)
        if (changed !== configPath && !changed.startsWith(`${contentDir}/`)) return
        for (const module of server.moduleGraph.idToModuleMap.values()) {
          if (module.id?.startsWith(documentPrefix)) server.moduleGraph.invalidateModule(module)
        }
        server.ws.send({ type: 'full-reload' })
      })
      server.middlewares.use(async (req, res, next) => {
        const [pathname = '/'] = (req.url ?? '/').split('?')
        const slug = slugFromUrl(pathname)
        if (slug === undefined || pathname.startsWith('/@') || /\.(?!html$)\w+$/.test(pathname)) {
          return next()
        }
        try {
          const entry = await findPage(slug)
          if (!entry) {
            if (slug !== '') return next()
            res.setHeader('Content-Type', 'text/html')
            return res.end(pageList(await listPages(contentDir)))
          }
          if (slug && !pathname.endsWith('/') && !pathname.endsWith('.html')) {
            res.statusCode = 302
            res.setHeader('Location', `${pathname}/`)
            return res.end()
          }
          const url = htmlFile('', slug)
          const html = await server.transformIndexHtml(url, (await load(entry)).html)
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
    resolveId(id) {
      const entry = virtualSlug(id, '/@page/entry.js')
      if (entry !== undefined) return entryPrefix + entry
      const document = virtualSlug(id, '/@page/document.js')
      if (document !== undefined) return documentPrefix + document
      const file = normalizePath(id)
      if (file.startsWith(`${root}/`) && file.endsWith('/index.html')) return file
      return undefined
    },
    async load(id) {
      if (id.startsWith(entryPrefix)) {
        const slug = id.slice(entryPrefix.length)
        return [
          `import { mountPage } from '@mirumo/page'`,
          existsSync(configPath)
            ? `import config from ${JSON.stringify(configPath)}`
            : 'const config = {}',
          `import document from ${JSON.stringify(documentUrl(slug))}`,
          `mountPage(config, document)`,
        ].join('\n')
      }
      const isDocument = id.startsWith(documentPrefix)
      const isHtml = !isDocument && id.startsWith(`${root}/`) && id.endsWith('/index.html')
      if (!isDocument && !isHtml) return undefined
      const slug = isDocument ? id.slice(documentPrefix.length) : slugOfHtml(id)
      const entry = await findPage(slug)
      if (!entry) return undefined
      this.addWatchFile(entry.file)
      if (existsSync(configPath)) this.addWatchFile(configPath)
      const loaded = await load(entry)
      return isDocument ? loaded.module : loaded.html
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (_html, ctx) => [
        { tag: 'script', children: themePreload, injectTo: 'head' },
        {
          tag: 'script',
          attrs: { type: 'module', src: entryUrl(slugOfHtml(ctx.filename)) },
          injectTo: 'body',
        },
      ],
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), page()],
  build: {
    assetsDir: 'page-assets',
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
})
