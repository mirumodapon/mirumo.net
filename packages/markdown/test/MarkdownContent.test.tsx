import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MarkdownContent } from '../src/components/MarkdownContent'

function Badge({ color, children }: { color?: string; children?: ReactNode }) {
  return <strong data-color={color}>{children}</strong>
}

describe('MarkdownContent', () => {
  it('renders the html inside the wrapper', () => {
    expect(
      renderToStaticMarkup(<MarkdownContent html="<p>Hi <em>there</em></p>" className="md" />),
    ).toBe('<div class="md"><p>Hi <em>there</em></p></div>')
  })
  it('swaps registered component tags for the components, whatever their case', () => {
    const html = renderToStaticMarkup(
      <MarkdownContent
        html='<p><CtpBadge color="green">NEW <em>!</em></CtpBadge></p>'
        components={{ CtpBadge: Badge }}
      />,
    )
    expect(html).toBe('<div><p><strong data-color="green">NEW <em>!</em></strong></p></div>')
  })
  it('keeps unknown tags as plain elements', () => {
    expect(renderToStaticMarkup(<MarkdownContent html="<x-thing>a</x-thing>" />)).toContain(
      '<x-thing>a</x-thing>',
    )
  })
})
