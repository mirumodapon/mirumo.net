import { describe, expect, it } from 'vitest'
import { assetPlaceholder } from '../src/lib/assets'
import { htmlModule, staticHtml } from '../src/lib/module'

const rendered = {
  html: `<p><img src="${assetPlaceholder(0)}"> <img src="${assetPlaceholder(1)}"></p>`,
  assets: ['./a.png', '../shared/b.png'],
}

describe('htmlModule', () => {
  it('imports each asset and joins the html around the imported urls', () => {
    const { imports, expression } = htmlModule(rendered, '/site/content/page.md', 'img')
    expect(imports).toEqual([
      'import img_0 from "/site/content/a.png"',
      'import img_1 from "/site/shared/b.png"',
    ])
    expect(expression).toBe('"<p><img src=\\"" + img_0 + "\\"> <img src=\\"" + img_1 + "\\"></p>"')
  })

  it('is a plain string without assets', () => {
    expect(htmlModule({ html: '<p>hi</p>', assets: [] }, '/x.md')).toEqual({
      imports: [],
      expression: '"<p>hi</p>"',
    })
  })
})

describe('staticHtml', () => {
  it('points each asset at its path from the root', () => {
    expect(staticHtml(rendered, '/site/content/page.md', '/site')).toBe(
      '<p><img src="./content/a.png"> <img src="./shared/b.png"></p>',
    )
  })
})
