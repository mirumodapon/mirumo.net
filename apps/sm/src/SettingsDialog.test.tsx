import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { labels } from './i18n'
import { SettingsDialog } from './SettingsDialog'

const render = (color?: string, background?: string) =>
  renderToStaticMarkup(
    <SettingsDialog
      open={false}
      onClose={() => {}}
      message={{ text: '', color, background }}
      onChange={() => {}}
      lang="zh-Hant"
      labels={labels['zh-Hant']}
      onLangChange={() => {}}
    />,
  )

describe('SettingsDialog', () => {
  it('is a native dialog closed by its form', () => {
    expect(render()).toMatch(/<dialog[^>]*><form[^>]*method="dialog"/)
  })
  it('shows the colors from the message', () => {
    const html = render('#ff0000', '#00ff00')
    expect(html).toContain('value="#ff0000"')
    expect(html).toContain('value="#00ff00"')
  })
  it('falls back to black on white for colors a picker cannot show', () => {
    const html = render('red')
    expect(html).toContain('value="#000000"')
    expect(html).toContain('value="#ffffff"')
  })
  it('offers both interface languages', () => {
    const html = render()
    expect(html).toContain('繁體中文')
    expect(html).toContain('English')
  })
})
