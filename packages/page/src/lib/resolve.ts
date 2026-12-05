import type { CtpThemeLabels } from '@mirumo/catppuccin-ui'
import { defaultThemeLabels, type PageConfig, type PageLink } from '../config'
import type { PageMeta } from './document'

export type ResolvedPage = {
  lang: string
  documentTitle: string
  back?: PageLink
  themeLabels: CtpThemeLabels
  meta: [name: string, value: string][]
}

const propertyPrefix = /^(?:og|article|book|profile|music|video|fb):/

export const metaAttribute = (name: string) => (propertyPrefix.test(name) ? 'property' : 'name')

export function resolveBack(
  global: PageLink | undefined,
  local: Partial<PageLink> | false | undefined,
): Partial<PageLink> | undefined {
  if (local === false) return undefined
  if (!local) return global
  return { ...global, ...local }
}

export function resolvePage(config: PageConfig, page: PageMeta): ResolvedPage {
  const tags: Record<string, string | string[] | null | undefined> = {
    ...config.meta,
    'og:title': page.documentTitle ?? page.title,
    ...(page.description && { description: page.description, 'og:description': page.description }),
    ...page.meta,
  }
  const meta = Object.entries(tags).flatMap(([name, value]): [string, string][] => {
    if (value == null) return []
    if (!Array.isArray(value)) return [[name, value]]
    if (metaAttribute(name) === 'name') return [[name, value.join(', ')]]
    return value.map((item) => [name, item])
  })
  const back = resolveBack(config.back, page.back)
  return {
    lang: page.lang ?? config.lang ?? 'zh-Hant',
    documentTitle: page.documentTitle ?? page.title,
    back: back?.href && back.label ? (back as PageLink) : undefined,
    themeLabels: { ...defaultThemeLabels, ...config.labels?.theme, ...page.labels?.theme },
    meta,
  }
}
