import { describe, expect, it } from 'vitest'
import { getRenderer, renderPreview, restoreAssets } from '../../src/lib/preview'

const preview = async (source: string) => renderPreview(await getRenderer(), source)

describe('restoreAssets', () => {
  it('puts the original image paths back', () => {
    expect(restoreAssets('<img src="__MIRUMO_MD_ASSET_0__">', ['./圖 1.png'])).toBe(
      '<img src="./%E5%9C%96%201.png">',
    )
  })
})

describe('renderPreview', () => {
  it('builds the page header from the frontmatter', async () => {
    const result = await preview(
      '---\ntitle: 標題\ndescription: 說明\ndocumentTitle: TAB\n---\n# Hi\n',
    )
    expect(result.header).toEqual({ title: '標題', description: '說明' })
    expect(result.documentTitle).toBe('TAB')
    expect(result.problem).toBeUndefined()
    expect(result.html).not.toContain('title:')
  })
  it('reports a back link because only the page config sets it', async () => {
    const result = await preview('---\ntitle: T\nback:\n  label: 返回\n---\n')
    expect(result.problem).toEqual({
      kind: 'field',
      message: '`back` is set for every page in page.config.ts',
    })
    expect(result.header).toEqual({ title: 'T', description: undefined })
  })
  it('has no header or problem without frontmatter', async () => {
    const result = await preview('# Hi\n')
    expect(result.header).toBeUndefined()
    expect(result.problem).toBeUndefined()
    expect(result.lineOffset).toBe(0)
  })
  it('reports broken yaml on one line and still renders the body', async () => {
    const result = await preview('---\ntitle: [\n---\nbody\n')
    expect(result.problem?.kind).toBe('yaml')
    expect(result.problem?.message).toMatch(/^Flow sequence/)
    expect(result.problem?.message).not.toContain('\n')
    expect(result.header).toBeUndefined()
    expect(result.html).toBe('<p data-source-line="0">body</p>\n')
  })
  it('reports fields the page build would reject and keeps what it can', async () => {
    const result = await preview('---\ntitle: T\ndescription: 3\n---\n')
    expect(result.problem).toEqual({ kind: 'field', message: '`description` must be a string' })
    expect(result.header).toEqual({ title: 'T', description: undefined })
    const missing = await preview('---\ndescription: D\n---\n')
    expect(missing.problem?.message).toBe('`title` is required')
    expect(missing.header).toBeUndefined()
  })
  it('counts the frontmatter lines so preview lines map to the editor', async () => {
    const result = await preview('---\ntitle: T\n---\n# Hi\n')
    expect(result.lineOffset).toBe(3)
    expect(result.html).toContain('<h1 data-source-line="0">Hi</h1>')
  })
  it('keeps relative images visible', async () => {
    expect((await preview('![a](./a.png)')).html).toContain('src="./a.png"')
  })
  it('renders the site markdown extensions', async () => {
    expect((await preview('::: info 注意\nhi\n:::\n')).html).toContain('markdown-container-info')
  })
})
