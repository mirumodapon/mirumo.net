import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SettingsDialog } from '../src/SettingsDialog'

const render = (color?: string, background?: string) =>
  renderToStaticMarkup(
    <SettingsDialog
      open={false}
      onClose={() => {}}
      message={{ text: '', color, background }}
      onChange={() => {}}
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
  it('labels every setting in Chinese and English', () => {
    const html = render()
    for (const text of ['設定', 'Settings', '文字顏色', 'Text color', '背景顏色', 'Background'])
      expect(html).toContain(`>${text}<`)
  })
  it('offers only the two colors', () => {
    const html = render()
    expect(html.match(/<input/g)).toHaveLength(2)
    expect(html).not.toContain('<select')
    expect(html).not.toContain('<textarea')
  })
})
