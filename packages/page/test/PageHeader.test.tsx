import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PageHeader } from '../src/components/PageHeader'

describe('PageHeader', () => {
  it('shows only the title when nothing else is given', () => {
    const html = renderToStaticMarkup(<PageHeader title="關於" />)
    expect(html).toMatch(/<h1[^>]*>關於<\/h1>/)
    expect(html).not.toContain('<p')
    expect(html).not.toContain('<a')
  })
  it('adds the description and back link', () => {
    const html = renderToStaticMarkup(
      <PageHeader title="關於" description="嗨" back={{ href: '../', label: '首頁' }} />,
    )
    expect(html).toMatch(/<p[^>]*>嗨<\/p>/)
    expect(html).toMatch(
      /<a href="\.\.\/"[^>]*><i class="ti ti-arrow-left[^"]*"[^>]*><\/i>首頁<\/a>/,
    )
  })
})
