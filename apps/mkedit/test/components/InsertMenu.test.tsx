import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { InsertMenu } from '../../src/components/InsertMenu'

describe('InsertMenu', () => {
  const html = renderToStaticMarkup(<InsertMenu onInsert={() => {}} />)
  it('starts closed', () => {
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*>.*插入<\/button>/)
    expect(html).toMatch(/<div id="[^"]+" hidden=""/)
  })
  it('lists alerts and containers with their syntax', () => {
    expect(html).toContain('aria-label="提示框"')
    expect(html).toContain('aria-label="容器"')
    expect(html).toMatch(/提示<code[^>]*>\[!TIP\]<\/code>/)
    expect(html).toMatch(/摺疊<code[^>]*>::: spoiler<\/code>/)
  })
})
