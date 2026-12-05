import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Dialog } from '../src/components/Dialog'

describe('Dialog', () => {
  it('renders a native dialog that opens only through showModal', () => {
    const html = renderToStaticMarkup(
      <Dialog open aria-label="SETTINGS" className="box">
        BODY
      </Dialog>,
    )
    expect(html).toBe('<dialog aria-label="SETTINGS" class="box">BODY</dialog>')
  })
})
