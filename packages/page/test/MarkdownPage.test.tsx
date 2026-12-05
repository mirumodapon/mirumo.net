import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MarkdownPage } from '../src/components/MarkdownPage'
import { PageContent } from '../src/components/PageContent'
import { themeStorageKey } from '../src/config'
import { themeStorageKey as preloadKey } from '../src/vite'

const document = {
  title: '關於',
  description: '自我介紹',
  html: '<p>Hi <CtpBadge>NEW</CtpBadge></p>',
}

describe('MarkdownPage', () => {
  it('shows the title, description, theme toggle and content', () => {
    const html = renderToStaticMarkup(<MarkdownPage document={document} />)
    expect(html).toMatch(/<h1[^>]*>關於<\/h1>/)
    expect(html).toContain('自我介紹')
    expect(html).toContain('跟隨系統')
    expect(html).toContain('<div class="page-markdown"><p>Hi <span')
  })

  it('keeps the theme toggle in a fixed corner after the content', () => {
    const html = renderToStaticMarkup(<MarkdownPage document={document} />)
    expect(html).toMatch(
      /<\/main><div class="ctp:fixed ctp:right-4 ctp:bottom-4[^"]*"><span[^>]*><button[^>]*aria-label="跟隨系統"[^>]*><i class="ti ti-device-desktop/,
    )
  })

  it('links back when configured', () => {
    const html = renderToStaticMarkup(
      <MarkdownPage document={document} config={{ back: { href: '../', label: '首頁' } }} />,
    )
    expect(html).toMatch(/<a href="\.\.\/"[^>]*>.*首頁<\/a>/)
  })
})

describe('PageContent', () => {
  it('replaces the Catppuccin components and keeps extra classes', () => {
    const html = renderToStaticMarkup(<PageContent html={document.html} className="wide" />)
    expect(html).toContain('<div class="page-markdown wide">')
    expect(html).not.toContain('<ctpbadge')
  })
})

describe('theme preload', () => {
  it('reads the same key the page writes', () => {
    expect(preloadKey).toBe(themeStorageKey)
  })
})
