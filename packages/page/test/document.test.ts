import { describe, expect, it } from 'vitest'
import type { PageConfig } from '../src/config'
import { resolvePage } from '../src/lib/resolve'
import { pageHtml, toPageMeta } from '../src/vite/document'

describe('toPageMeta', () => {
  it('reads the title and the optional fields', () => {
    expect(
      toPageMeta('about.md', {
        title: '關於',
        description: 'desc',
        documentTitle: 'ABOUT',
        lang: 'en',
        other: 1,
      }),
    ).toEqual({ title: '關於', description: 'desc', documentTitle: 'ABOUT', lang: 'en' })
  })

  it('reads meta tags, turning numbers into text and keeping null and lists', () => {
    expect(
      toPageMeta('about.md', {
        title: 'x',
        meta: { author: 'Mirumo', 'og:image:width': 1200, keywords: ['a', 'b'], robots: null },
      }).meta,
    ).toEqual({ author: 'Mirumo', 'og:image:width': '1200', keywords: ['a', 'b'], robots: null })
  })

  it('reads the overrides for the back link and labels', () => {
    expect(toPageMeta('a.md', { title: 'x', back: false }).back).toBe(false)
    expect(toPageMeta('a.md', { title: 'x', back: { label: '返回' } }).back).toEqual({
      label: '返回',
    })
    expect(toPageMeta('a.md', { title: 'x', labels: { theme: { dark: '暗' } } }).labels).toEqual({
      theme: { dark: '暗' },
    })
  })

  it('needs a title', () => {
    expect(() => toPageMeta('about.md', {})).toThrow('[page] about.md: `title` is required')
  })

  it('names the field that is wrong', () => {
    const bad = (data: Record<string, unknown>) => () => toPageMeta('a.md', { title: 'x', ...data })
    expect(bad({ description: 1 })).toThrow('`description` must be a string')
    expect(bad({ meta: ['a'] })).toThrow('`meta` must be a map')
    expect(bad({ meta: { a: { b: 1 } } })).toThrow('`meta.a` must be text')
    expect(bad({ back: { url: '/' } })).toThrow('`back.url` is not a known field')
    expect(bad({ labels: { theme: { dim: 'x' } } })).toThrow(
      '`labels.theme.dim` is not a known field',
    )
    expect(bad({ labels: { other: {} } })).toThrow('`labels.other` is not a known field')
  })
})

describe('pageHtml', () => {
  const config: PageConfig = {
    meta: { author: 'Mirumo', 'og:site_name': 'MIRUMO.NET' },
    back: { href: '../', label: '首頁' },
  }
  const render = (page: Parameters<typeof toPageMeta>[1], content = '<p>body</p>') => {
    const meta = toPageMeta('a.md', page)
    return pageHtml(meta, resolvePage(config, meta), content)
  }

  it('puts the document title and the merged meta tags in the head, escaped', () => {
    const html = render({ title: 'A & B', description: '"quoted"', documentTitle: 'ABOUT' })
    expect(html).toContain('<title>ABOUT</title>')
    expect(html).toContain('<meta name="author" content="Mirumo" />')
    expect(html).toContain('<meta property="og:site_name" content="MIRUMO.NET" />')
    expect(html).toContain('<meta property="og:title" content="ABOUT" />')
    expect(html).toContain('<meta name="description" content="&quot;quoted&quot;" />')
  })

  it('lets the frontmatter replace or drop a global tag and repeat one with a list', () => {
    const html = render({
      title: 'x',
      meta: { author: 'Someone', 'og:site_name': null, 'og:image': ['./a.png', './b.png'] },
    })
    expect(html).toContain('<meta name="author" content="Someone" />')
    expect(html).not.toContain('og:site_name')
    expect(html).toContain('<meta property="og:image" content="./a.png" />')
    expect(html).toContain('<meta property="og:image" content="./b.png" />')
  })

  it('prerenders the title, back link and content inside the root, without scripts', () => {
    const html = render({ title: 'A & B' })
    expect(html).toMatch(/<div id="root">.*<h1[^>]*>A &amp; B<\/h1>/)
    expect(html).toMatch(
      /<a href="\.\.\/"[^>]*><i class="ti ti-arrow-left[^"]*"[^>]*><\/i>首頁<\/a>/,
    )
    expect(html).toContain('<div class="page-markdown"><p>body</p></div>')
    expect(html).not.toContain('<script')
  })

  it('drops the back link when the frontmatter turns it off', () => {
    expect(render({ title: 'x', back: false })).not.toContain('<a href')
  })

  it('falls back to zh-Hant and lets the config or page change the language', () => {
    const plain = toPageMeta('a.md', { title: 'About' })
    expect(pageHtml(plain, resolvePage({}, plain), '')).toContain('<html lang="zh-Hant">')
    expect(pageHtml(plain, resolvePage({ lang: 'en' }, plain), '')).toContain('<html lang="en">')
    const ja = toPageMeta('a.md', { title: 'About', lang: 'ja' })
    expect(pageHtml(ja, resolvePage({ lang: 'en' }, ja), '')).toContain('<html lang="ja">')
  })
})
