import { existsSync } from 'node:fs'
import path from 'node:path'
import { createMarkdown, type MarkdownRenderer } from '@mirumo/markdown'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath, runnerImport, type Plugin } from 'vite'
import type { PageConfig } from '../config'
import { loadPage } from './document'

export const themeStorageKey = 'page:theme'

const entryUrl = '/@page/entry.js'
const entryId = '\0page-entry'
const documentUrl = '/@page/document.js'
const documentId = '\0page-document'

const themePreload = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)})
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {}`

export type PagePluginOptions = {
  config?: string
  content?: string
}

export function page({
  config = 'page.config.ts',
  content = 'index.md',
}: PagePluginOptions = {}): Plugin {
  let root = ''
  let configPath = ''
  let htmlPath = ''
  let contentPath = ''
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
  const load = async () =>
    loadPage(contentPath, root, await (renderer ??= createMarkdown()), await loadConfig())
  return {
    name: 'mirumo:page',
    enforce: 'pre',
    config(user) {
      const base = normalizePath(path.resolve(user.root ?? process.cwd()))
      return { build: { rollupOptions: { input: `${base}/index.html` } } }
    },
    configResolved(resolved) {
      root = normalizePath(resolved.root)
      configPath = normalizePath(`${root}/${config}`)
      htmlPath = normalizePath(`${root}/index.html`)
      contentPath = normalizePath(path.resolve(root, content))
    },
    configureServer(server) {
      server.watcher.add([contentPath, configPath])
      server.watcher.on('change', (file) => {
        const changed = normalizePath(file)
        if (changed === configPath) return server.ws.send({ type: 'full-reload' })
        if (changed !== contentPath) return
        const module = server.moduleGraph.getModuleById(documentId)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      })
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? '/'
        const pathname = url.split('?')[0]
        if (pathname !== '/' && pathname !== '/index.html') return next()
        try {
          const html = await server.transformIndexHtml(url, (await load()).html)
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
    resolveId(id) {
      if (id === entryUrl) return entryId
      if (id === documentUrl) return documentId
      if (normalizePath(id) === htmlPath) return htmlPath
      return undefined
    },
    async load(id) {
      if (id === htmlPath) {
        this.addWatchFile(contentPath)
        if (existsSync(configPath)) this.addWatchFile(configPath)
        return (await load()).html
      }
      if (id === documentId) {
        this.addWatchFile(contentPath)
        return (await load()).module
      }
      if (id !== entryId) return undefined
      const hasConfig = existsSync(configPath)
      return [
        `import { mountPage } from '@mirumo/page'`,
        hasConfig ? `import config from ${JSON.stringify(configPath)}` : 'const config = {}',
        `import document from ${JSON.stringify(documentUrl)}`,
        `mountPage(config, document)`,
      ].join('\n')
    },
    transformIndexHtml: {
      order: 'pre',
      handler: () => [
        { tag: 'script', children: themePreload, injectTo: 'head' },
        { tag: 'script', attrs: { type: 'module', src: entryUrl }, injectTo: 'body' },
      ],
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), page()],
  build: {
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
})
