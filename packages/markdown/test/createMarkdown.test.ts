import { beforeAll, describe, expect, it } from 'vitest'
import { createMarkdown, type MarkdownRenderer } from '../src/createMarkdown'
import { assetPlaceholder, isRelativeAsset } from '../src/lib/assets'

let md: MarkdownRenderer
const html = async (source: string) => (await md.render(source)).html

beforeAll(async () => {
  md = await createMarkdown()
})

describe('createMarkdown', () => {
  it('keeps raw html and component tags', async () => {
    const out = await html('<CtpBadge color="green">NEW</CtpBadge> <b>x</b>')
    expect(out).toContain('<CtpBadge color="green">NEW</CtpBadge> <b>x</b>')
  })
  it('turns bare urls into links', async () => {
    expect(await html('see https://a.test')).toContain(
      '<a href="https://a.test">https://a.test</a>',
    )
  })
  it('renders sub, sup, inserted and marked text', async () => {
    const out = await html('H~2~O x^2^ ++in++ ==mark==')
    expect(out).toContain('H<sub>2</sub>O')
    expect(out).toContain('x<sup>2</sup>')
    expect(out).toContain('<ins>in</ins>')
    expect(out).toContain('<mark>mark</mark>')
  })
  it('highlights code with both catppuccin themes and falls back to text', async () => {
    const out = await html('```ts\nconst a = 1\n```\n\n```nope\nx\n```')
    expect(out).toContain('class="language-ts"')
    expect(out).toMatch(/--shiki-light:#[0-9A-F]{6};--shiki-dark:#[0-9A-F]{6}/i)
    expect(out).toContain('class="language-text"')
  })
  it('renders github alerts', async () => {
    const out = await html('> [!WARNING]\n> careful')
    expect(out).toContain('<div class="markdown-alert markdown-alert-warning">')
  })
  it('renders container boxes with an optional title', async () => {
    const out = await html(':::info Heads up\nbody\n:::')
    expect(out).toContain('<div class="markdown-container markdown-container-info">')
    expect(out).toContain('<p class="markdown-container-title">Heads up</p>')
    expect(await html(':::danger\nbody\n:::')).not.toContain('markdown-container-title')
  })
  it('renders spoiler containers, open on request', async () => {
    expect(await html(':::spoiler More\nx\n:::')).toContain(
      '<details class="markdown-container-spoiler"><summary>More</summary>',
    )
    expect(await html(':::spoiler {state="open"} More\nx\n:::')).toContain(
      '<details class="markdown-container-spoiler" open><summary>More</summary>',
    )
  })
  it('sizes images, lazy loads them and collects relative ones as assets', async () => {
    const out = await md.render('![a](./img/a%20b.png =300x200)\n![b](https://a.test/b.png)')
    expect(out.assets).toEqual(['./img/a b.png'])
    expect(out.html).toContain(
      `<img src="${assetPlaceholder(0)}" alt="a" width="300" height="200" loading="lazy">`,
    )
    expect(out.html).toContain('<img src="https://a.test/b.png" alt="b" loading="lazy">')
  })
})

describe('isRelativeAsset', () => {
  it('is true only for paths next to the markdown file', () => {
    expect(isRelativeAsset('./a.png')).toBe(true)
    expect(isRelativeAsset('img/a.png')).toBe(true)
    expect(isRelativeAsset('../a.png')).toBe(true)
    for (const src of [
      '/a.png',
      'https://a.test/a.png',
      '//a.test/a.png',
      'data:image/png;base64,',
      '#x',
    ]) {
      expect(isRelativeAsset(src)).toBe(false)
    }
  })
})
