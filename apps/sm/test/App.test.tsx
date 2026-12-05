import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from '../src/App'

describe('App', () => {
  it('shows the text from the url', () => {
    expect(renderToStaticMarkup(<App search="?t=HELLO" />)).toMatch(
      /<textarea[^>]*>HELLO<\/textarea>/,
    )
  })
  it('applies the color and background from the url', () => {
    const html = renderToStaticMarkup(<App search="?c=red&b=blue" />)
    expect(html).toContain('color:red')
    expect(html).toContain('background-color:blue')
  })
  it('opens the settings from a gear labelled in both languages', () => {
    const html = renderToStaticMarkup(<App search="" />)
    expect(html).toMatch(/<button[^>]*aria-label="設定 Settings"[^>]*><i class="ti ti-settings"/)
  })
  it('ignores the removed custom css and date options', () => {
    const html = renderToStaticMarkup(<App search="?t=%25D&d=1&s=color%3Ared" />)
    expect(html).toContain('>%D</textarea>')
    expect(html).not.toContain('<style>')
  })
})
