import { describe, expect, it } from 'vitest'
import { metaAttribute, resolveBack, resolvePage } from '../src/lib/resolve'

describe('resolveBack', () => {
  const global = { href: '../', label: '首頁' }

  it('uses the global link unless the page changes it', () => {
    expect(resolveBack(global, undefined)).toEqual(global)
    expect(resolveBack(global, { label: '返回' })).toEqual({ href: '../', label: '返回' })
    expect(resolveBack(global, false)).toBeUndefined()
    expect(resolveBack(undefined, { href: '/' })).toEqual({ href: '/' })
  })
})

describe('resolvePage', () => {
  it('merges theme labels: defaults, then config, then page', () => {
    const { themeLabels } = resolvePage(
      { labels: { theme: { light: 'Light', dark: 'Dark' } } },
      { title: 'x', labels: { theme: { dark: '暗' } } },
    )
    expect(themeLabels).toEqual({ system: '跟隨系統', light: 'Light', dark: '暗' })
  })

  it('drops a back link that is missing its href or label', () => {
    expect(resolvePage({}, { title: 'x', back: { label: '返回' } }).back).toBeUndefined()
  })

  it('lets the title and description tags be replaced by the page meta', () => {
    const { meta } = resolvePage(
      { meta: { 'og:title': 'global' } },
      { title: 'T', description: 'D', meta: { 'og:title': 'custom' } },
    )
    expect(meta).toEqual([
      ['og:title', 'custom'],
      ['description', 'D'],
      ['og:description', 'D'],
    ])
  })
})

describe('meta lists', () => {
  it('repeats a property tag and joins a name tag', () => {
    const { meta } = resolvePage(
      {},
      { title: 'T', meta: { 'og:image': ['a.png', 'b.png'], keywords: ['a', 'b'] } },
    )
    expect(meta).toContainEqual(['og:image', 'a.png'])
    expect(meta).toContainEqual(['og:image', 'b.png'])
    expect(meta).toContainEqual(['keywords', 'a, b'])
  })
})

describe('metaAttribute', () => {
  it('uses property for Open Graph style names and name for the rest', () => {
    expect(metaAttribute('og:image')).toBe('property')
    expect(metaAttribute('article:author')).toBe('property')
    expect(metaAttribute('twitter:card')).toBe('name')
    expect(metaAttribute('description')).toBe('name')
  })
})
