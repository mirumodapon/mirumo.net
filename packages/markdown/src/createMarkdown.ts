import { alert } from '@mdit/plugin-alert'
import { imgLazyload } from '@mdit/plugin-img-lazyload'
import { legacyImgSize } from '@mdit/plugin-img-size'
import { ins } from '@mdit/plugin-ins'
import { mark } from '@mdit/plugin-mark'
import { sub } from '@mdit/plugin-sub'
import { sup } from '@mdit/plugin-sup'
import { fromHighlighter } from '@shikijs/markdown-it/core'
import MarkdownIt, { type MarkdownIt as Md } from 'markdown-it'
import { bundledLanguages, createHighlighter, type BundledLanguage } from 'shiki'
import { assetPlaceholder, isRelativeAsset } from './lib/assets'
import { containers } from './plugins/container'
import { sourceLines } from './plugins/sourceLines'

export const shikiThemes = { light: 'catppuccin-latte', dark: 'catppuccin-mocha' } as const

export type RenderedMarkdown = {
  html: string
  assets: string[]
}

export type MarkdownRenderer = {
  render: (source: string) => Promise<RenderedMarkdown>
}

type Env = { assets: string[] }

function isBundledLanguage(lang: string): lang is BundledLanguage {
  return lang in bundledLanguages
}

function fenceLanguages(md: Md, source: string): string[] {
  return md
    .parse(source, { assets: [] })
    .filter((token) => token.type === 'fence')
    .map((token) => token.info.trim().split(/\s+/)[0]!.toLowerCase())
    .filter(Boolean)
}

function collectAssets(md: Md) {
  const image = md.renderer.rules.image!
  md.renderer.rules.image = (tokens, index, options, env, self) => {
    const token = tokens[index]!
    const src = String(token.attrGet('src') ?? '')
    const assets = (env as Partial<Env> | undefined)?.assets
    if (assets && src && isRelativeAsset(src)) {
      token.attrSet('src', assetPlaceholder(assets.length))
      assets.push(decodeURI(src))
    }
    return image(tokens, index, options, env, self)
  }
}

export type MarkdownOptions = {
  sourceLines?: boolean
}

export async function createMarkdown(options: MarkdownOptions = {}): Promise<MarkdownRenderer> {
  const highlighter = await createHighlighter({
    themes: Object.values(shikiThemes),
    langs: [],
  })
  const md = new MarkdownIt({ html: true, linkify: true })
    .use(
      fromHighlighter(highlighter, {
        themes: shikiThemes,
        defaultColor: false,
      }),
    )
    .use(sub)
    .use(sup)
    .use(ins)
    .use(mark)
    .use(alert)
    .use(containers)
    .use(legacyImgSize)
    .use(imgLazyload)
  collectAssets(md)
  if (options.sourceLines) md.use(sourceLines)
  const highlight = md.options.highlight!
  md.options.highlight = (code, lang, attrs) => {
    const known = !lang || highlighter.getLoadedLanguages().includes(lang)
    return highlight(code, known ? lang : 'text', attrs)
  }

  return {
    async render(source) {
      const loaded = new Set(highlighter.getLoadedLanguages())
      for (const lang of new Set(fenceLanguages(md, source))) {
        if (!loaded.has(lang) && isBundledLanguage(lang)) await highlighter.loadLanguage(lang)
      }
      const env: Env = { assets: [] }
      const html = md.render(source, env)
      return { html, assets: env.assets }
    },
  }
}
