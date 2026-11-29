import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, normalizePath, type Plugin } from 'vite'

export const themeStorageKey = 'explore:theme'

const entryUrl = '/@explore/entry.js'
const entryId = '\0explore-entry'

const themePreload = `try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)})
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {}`

export function explore({ config = 'apps.config.ts' }: { config?: string } = {}): Plugin {
  let configPath = ''
  return {
    name: 'mirumo:explore',
    configResolved(resolved) {
      configPath = normalizePath(`${resolved.root}/${config}`)
    },
    resolveId(id) {
      return id === entryUrl ? entryId : undefined
    },
    load(id) {
      if (id !== entryId) return undefined
      return [
        `import { mountExplore } from '@mirumo/explore'`,
        `import config from ${JSON.stringify(configPath)}`,
        `mountExplore(config)`,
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
