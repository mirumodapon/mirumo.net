import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { FitText } from '../src/components/FitText'

describe('FitText', () => {
  it('renders the value in a textarea inside the sized box', () => {
    const html = renderToStaticMarkup(
      <FitText value="HI" onChange={() => {}} className="box" aria-label="MESSAGE" />,
    )
    expect(html).toMatch(/<div class="box"[^>]*><textarea aria-label="MESSAGE"[^>]*>HI<\/textarea>/)
  })
  it('is read-only without an onChange', () => {
    expect(renderToStaticMarkup(<FitText value="HI" />)).toMatch(/<textarea[^>]*readOnly=""/)
  })
  it('measures a trailing newline as a line', () => {
    expect(renderToStaticMarkup(<FitText value={'A\n'} />)).toContain('>A\n.</span>')
  })
})
