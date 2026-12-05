import { describe, expect, it } from 'vitest'
import { metaAttribute, resolvePage } from '../src/lib/resolve'

describe('resolvePage', () => {
  it('merges theme labels: defaults, then config, then page', () => {
    const { themeLabels } = resolvePage(
      { labels: { theme: { light: 'Light', dark: 'Dark' } } },
      { title: 'x', labels: { theme: { dark: '暗' } } },
    )
    expect(themeLabels).toEqual({ system: '跟隨系統', light: 'Light', dark: '暗' })
  })

  it('takes the back link from the config only', () => {
    expect(resolvePage({}, { title: 'x' }).back).toBeUndefined()
    const back = { href: '../', label: '首頁' }
    expect(resolvePage({ back }, { title: 'x' }).back).toBe(back)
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
