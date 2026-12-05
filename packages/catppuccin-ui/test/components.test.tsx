import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CtpBadge, CtpCard, CtpIconButton, CtpTag, CtpThemeToggle } from '../src'

describe('CtpBadge', () => {
  it('reads its accent from the palette variable', () => {
    expect(renderToStaticMarkup(<CtpBadge color="green">NEW</CtpBadge>)).toContain(
      '--accent:var(--ctp-color-green)',
    )
  })
})

describe('CtpTag', () => {
  it('shows a hash, its pressed state and the count', () => {
    const html = renderToStaticMarkup(<CtpTag label="工具" selected count={2} />)
    expect(html).toContain('aria-pressed="true"')
    expect(html).toMatch(/#工具<span[^>]*>2<\/span>/)
  })
})

describe('CtpCard', () => {
  it('links the title and stretches the link over the card', () => {
    const html = renderToStaticMarkup(<CtpCard title="Blog" href="https://a.test/" icon="home" />)
    expect(html).toMatch(/<a [^>]*href="https:\/\/a.test\/"[^>]*ctp:after:inset-0[^>]*>Blog<\/a>/)
    expect(html).toContain('ti-home')
  })
  it('keeps the title on one line and shows it in full on hover', () => {
    const html = renderToStaticMarkup(<CtpCard title="A very long name" href="#" />)
    expect(html).toMatch(/<a title="A very long name" href="#" class="[^"]*ctp:truncate/)
    expect(renderToStaticMarkup(<CtpCard title="Plain" />)).toMatch(
      /<span title="Plain" class="[^"]*ctp:truncate[^"]*">Plain<\/span>/,
    )
  })
  it('passes link props to the title link', () => {
    const html = renderToStaticMarkup(
      <CtpCard title="Blog" href="?item=blog" linkProps={{ target: '_blank', rel: 'noopener' }} />,
    )
    expect(html).toMatch(/<a [^>]*target="_blank" rel="noopener" href="\?item=blog"/)
  })
  it('renders a plain title without a link', () => {
    const html = renderToStaticMarkup(<CtpCard title="Blog" />)
    expect(html).not.toContain('<a ')
    expect(html).not.toContain('ti-arrow-up-right')
  })
})

describe('CtpThemeToggle', () => {
  it('labels the current mode', () => {
    const html = renderToStaticMarkup(<CtpThemeToggle mode="dark" onChange={() => {}} />)
    expect(html).toContain('ti-moon')
    expect(html).toContain('Mocha')
  })

  it('shows only the icon with the label as a tooltip', () => {
    const html = renderToStaticMarkup(
      <CtpThemeToggle mode="light" onChange={() => {}} iconOnly tooltipSide="bottom" />,
    )
    expect(html).toMatch(/<button[^>]*aria-label="Latte"[^>]*><i class="ti ti-sun/)
    expect(html).toMatch(/<span aria-hidden="true" class="[^"]*ctp:top-full[^"]*">Latte<\/span>/)
  })
})

describe('CtpIconButton', () => {
  it('labels the icon and repeats the label as a tooltip', () => {
    const html = renderToStaticMarkup(<CtpIconButton icon="help" label="說明" disabled />)
    expect(html).toMatch(
      /<button type="button" aria-label="說明" class="[^"]*ctp:size-9[^"]*" disabled=""><i class="ti ti-help/,
    )
    expect(html).toMatch(/<span aria-hidden="true" class="[^"]*ctp:bottom-full[^"]*">說明<\/span>/)
  })
})
