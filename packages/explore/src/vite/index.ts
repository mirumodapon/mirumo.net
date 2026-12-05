import path from 'node:path'
import { createMarkdown, type MarkdownRenderer } from '@mirumo/markdown'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath, type Plugin } from 'vite'
import { contentModule } from './content'

export const themeStorageKey = 'explore:theme'

const entryUrl = '/@explore/entry.js'
const entryId = '\0explore-entry'
const contentUrl = '/@explore/content.js'
const contentId = '\0explore-content'

const themePreload = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)})
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {}`

export const pageHtml = `<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`

export type ExplorePluginOptions = {
  config?: string
  content?: string
}

export function explore({
  config = 'apps.config.ts',
  content = 'content',
}: ExplorePluginOptions = {}): Plugin {
  let configPath = ''
  let htmlPath = ''
  let contentDir = ''
  let renderer: Promise<MarkdownRenderer> | undefined
  return {
    name: 'mirumo:explore',
    enforce: 'pre',
    config(user) {
      const root = normalizePath(path.resolve(user.root ?? process.cwd()))
      return { build: { rollupOptions: { input: `${root}/index.html` } } }
    },
    configResolved(resolved) {
      configPath = normalizePath(`${resolved.root}/${config}`)
      htmlPath = normalizePath(`${resolved.root}/index.html`)
      contentDir = normalizePath(path.resolve(resolved.root, content))
    },
    configureServer(server) {
      server.watcher.add(contentDir)
      server.watcher.on('all', (_event, file) => {
        if (!normalizePath(file).startsWith(`${contentDir}/`)) return
        const module = server.moduleGraph.getModuleById(contentId)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      })
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? '/'
        const pathname = url.split('?')[0]
        if (pathname !== '/' && pathname !== '/index.html') return next()
        try {
          const html = await server.transformIndexHtml(url, pageHtml)
          res.setHeader('Content-Type', 'text/html')
          res.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
    resolveId(id) {
      if (id === entryUrl) return entryId
      if (id === contentUrl) return contentId
      if (normalizePath(id) === htmlPath) return htmlPath
      return undefined
    },
    async load(id) {
      if (id === htmlPath) return pageHtml
      if (id === contentId) {
        renderer ??= createMarkdown()
        const { code, files } = await contentModule(contentDir, await renderer)
        for (const file of files) this.addWatchFile(file)
        return code
      }
      if (id !== entryId) return undefined
      return [
        `import { mountExplore } from '@mirumo/explore'`,
        `import config from ${JSON.stringify(configPath)}`,
        `import content from ${JSON.stringify(contentUrl)}`,
        `mountExplore(config, content)`,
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
  plugins: [react(), tailwindcss(), explore()],
  build: {
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
})
