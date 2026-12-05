import { beforeAll, describe, expect, it } from 'vitest'
import { createMarkdown, type MarkdownRenderer } from '../src/createMarkdown'

let plain: MarkdownRenderer
let lined: MarkdownRenderer

beforeAll(async () => {
  plain = await createMarkdown()
  lined = await createMarkdown({ sourceLines: true })
})

describe('sourceLines', () => {
  it('is off by default', async () => {
    expect((await plain.render('# a\n\nb\n')).html).not.toContain('data-source-line')
  })
  it('marks block elements with their first source line', async () => {
    const { html } = await lined.render('# a\n\nb\n\n- c\n- d\n\n---\n')
    expect(html).toContain('<h1 data-source-line="0">a</h1>')
    expect(html).toContain('<p data-source-line="2">b</p>')
    expect(html).toContain('<ul data-source-line="4">')
    expect(html).toContain('<li data-source-line="5">')
    expect(html).toContain('<hr data-source-line="7">')
  })
  it('marks highlighted code blocks once', async () => {
    const { html } = await lined.render('text\n\n```ts\nconst a = 1\n```\n')
    expect(html).toMatch(/^<pre data-source-line="2" class="shiki/m)
    expect(html.match(/data-source-line="2"/g)).toHaveLength(1)
  })
})
