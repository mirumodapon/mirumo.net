import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('shows the text from the url', () => {
    expect(renderToStaticMarkup(<App lang="zh-Hant" search="?t=HELLO" />)).toMatch(
      /<textarea[^>]*>HELLO<\/textarea>/,
    )
  })
  it('applies the color and background from the url', () => {
    const html = renderToStaticMarkup(<App lang="zh-Hant" search="?c=red&b=blue" />)
    expect(html).toContain('color:red')
    expect(html).toContain('background-color:blue')
  })
  it('opens the settings from a gear in the corner', () => {
    const html = renderToStaticMarkup(<App lang="zh-Hant" search="" />)
    expect(html).toMatch(/<button[^>]*aria-label="設定"[^>]*><i class="ti ti-settings"/)
    expect(html).not.toContain('brand-github')
  })
  it('shows %D and %T as live date and time when the switch is on', () => {
    const html = renderToStaticMarkup(<App lang="en" search="?t=%25D&d=1" />)
    expect(html).toMatch(/<textarea[^>]*>\d{4}\/\d{2}\/\d{2}<\/textarea>/)
  })
  it('keeps %D as typed when the switch is off', () => {
    expect(renderToStaticMarkup(<App lang="en" search="?t=%25D" />)).toContain('>%D</textarea>')
  })
  it('applies the custom css to the message text', () => {
    const html = renderToStaticMarkup(<App lang="en" search="?s=font-weight%3Abold" />)
    expect(html).toContain('<style>.sm-text { font-weight:bold }</style>')
  })
  it('labels the gear in the chosen language', () => {
    expect(renderToStaticMarkup(<App lang="en" search="" />)).toContain('aria-label="Settings"')
  })
})
