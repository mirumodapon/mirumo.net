import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Preview } from '../../src/components/Preview'

const base = { html: '<p>hi</p>', lineOffset: 0 }

describe('Preview', () => {
  it('waits for the first render', () => {
    expect(renderToStaticMarkup(<Preview />)).toContain('預覽載入中')
  })
  it('uses the page header for the title, description and back link', () => {
    const html = renderToStaticMarkup(
      <Preview
        preview={{
          ...base,
          header: { title: 'T', description: 'D', back: { href: '../', label: '首頁' } },
        }}
      />,
    )
    expect(html).toMatch(
      /<header[^>]*><div[^>]*><h1[^>]*>T<\/h1><p[^>]*>D<\/p><\/div><a href="\.\.\/"/,
    )
    expect(html).toContain('<div class="page-markdown"><p>hi</p></div>')
  })
  it('shows only the content without frontmatter', () => {
    const html = renderToStaticMarkup(<Preview preview={base} />)
    expect(html).not.toContain('<header')
    expect(html).not.toContain('role="alert"')
  })
  it('names the kind of frontmatter problem', () => {
    const yaml = renderToStaticMarkup(
      <Preview preview={{ ...base, problem: { kind: 'yaml', message: 'bad' } }} />,
    )
    expect(yaml).toMatch(/role="alert".*frontmatter 格式錯誤：bad/)
    const field = renderToStaticMarkup(
      <Preview preview={{ ...base, problem: { kind: 'field', message: '`title` is required' } }} />,
    )
    expect(field).toContain('frontmatter 欄位錯誤：`title` is required')
  })
  it('keeps the last preview when rendering fails', () => {
    const html = renderToStaticMarkup(<Preview preview={base} failure="boom" />)
    expect(html).toContain('預覽失敗：boom')
    expect(html).toContain('<p>hi</p>')
  })
})
