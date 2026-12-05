import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { HelpDialog } from '../../src/components/HelpDialog'

const render = (props: Partial<Parameters<typeof HelpDialog>[0]> = {}) =>
  renderToStaticMarkup(<HelpDialog open onClose={() => {}} {...props} />)

describe('HelpDialog', () => {
  it('starts on the basic syntax with source and result side by side', () => {
    const html = render()
    expect(html).toMatch(/<dialog[^>]*aria-labelledby="[^"]+"/)
    expect(html).toMatch(/aria-pressed="true"[^>]*>基本語法/)
    expect(html).toContain('<h3 class="ctp:font-bold ctp:text-text">標題</h3>')
    expect(html).toContain('<code># 標題 1\n## 標題 2')
    expect(html).toContain('預覽載入中')
  })
  it('turns backticks in notes into code', () => {
    expect(render()).toMatch(/<code class="[^"]*">:<\/code> 決定對齊方向/)
  })
  it('shows source only for examples that are not rendered', () => {
    const html = render({ initialTab: 'extended' })
    expect(html).toMatch(/<h3[^>]*>Frontmatter<\/h3>.*?<div class="ctp:grid ctp:gap-2"><pre/s)
  })
  it('shows shortcuts for the platform', () => {
    const mac = render({ initialTab: 'shortcuts', apple: true })
    expect(mac).toMatch(/<kbd[^>]*>⌘<\/kbd><kbd[^>]*>B<\/kbd><\/dt><dd>粗體<\/dd>/)
    expect(mac).toMatch(/<kbd[^>]*>⌘<\/kbd><kbd[^>]*>⇧<\/kbd><kbd[^>]*>Z<\/kbd><\/dt><dd>重做/)
    const other = render({ initialTab: 'shortcuts', apple: false })
    expect(other).toMatch(/<kbd[^>]*>Ctrl<\/kbd><kbd[^>]*>Y<\/kbd><\/dt><dd>重做/)
  })
})
