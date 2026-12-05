import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from '../src/App'

describe('App', () => {
  const html = renderToStaticMarkup(<App />)
  it('shows the toolbar with the sample file name', () => {
    expect(html).toContain('MKEDIT')
    expect(html).toMatch(/<input aria-label="檔名" [^>]*value="untitled.md"/)
  })
  it('offers all three views and starts split', () => {
    expect(html).toMatch(/aria-pressed="true"[^>]*>.*?分割/)
    expect(html).toContain('編輯')
    expect(html).toContain('預覽')
  })
  it('shows the editor and the preview side by side', () => {
    expect(html).toMatch(/<section aria-label="Markdown 原始碼" class="mkedit-editor/)
    expect(html).toContain('預覽載入中')
  })
  it('has a help button next to the theme toggle', () => {
    expect(html).toMatch(/<button type="button" aria-label="說明"[^>]*><i class="ti ti-help/)
  })
})
