import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Preview } from '../../src/components/Preview'

describe('Preview', () => {
  it('waits for the first render', () => {
    expect(renderToStaticMarkup(<Preview />)).toContain('預覽載入中')
  })
  it('shows the title, description and content', () => {
    const html = renderToStaticMarkup(
      <Preview preview={{ html: '<p>hi</p>', title: 'T', description: 'D' }} />,
    )
    expect(html).toContain('<h1 class="')
    expect(html).toMatch(/>T<\/h1>/)
    expect(html).toMatch(/>D<\/p>/)
    expect(html).toContain('<div class="page-markdown"><p>hi</p></div>')
  })
  it('shows frontmatter problems above the content', () => {
    const html = renderToStaticMarkup(<Preview preview={{ html: '', error: 'bad' }} />)
    expect(html).toMatch(/role="alert".*frontmatter 格式錯誤：bad/)
  })
  it('keeps the last preview when rendering fails', () => {
    const html = renderToStaticMarkup(<Preview preview={{ html: '<p>old</p>' }} failure="boom" />)
    expect(html).toContain('預覽失敗：boom')
    expect(html).toContain('<p>old</p>')
  })
})
