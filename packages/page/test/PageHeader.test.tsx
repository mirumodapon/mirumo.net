import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { PageHeader } from '../src/components/PageHeader'

describe('PageHeader', () => {
  it('shows only the title when there is no description', () => {
    const html = renderToStaticMarkup(<PageHeader title="關於" />)
    expect(html).toMatch(/<h1[^>]*>關於<\/h1>/)
    expect(html).not.toContain('<p')
  })
  it('adds the description under the title', () => {
    const html = renderToStaticMarkup(<PageHeader title="關於" description="嗨" />)
    expect(html).toMatch(/<h1[^>]*>關於<\/h1><p[^>]*>嗨<\/p>/)
  })
})
