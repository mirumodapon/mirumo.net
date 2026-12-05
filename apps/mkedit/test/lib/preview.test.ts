import { describe, expect, it } from 'vitest'
import { getRenderer, renderPreview, restoreAssets } from '../../src/lib/preview'

describe('restoreAssets', () => {
  it('puts the original image paths back', () => {
    expect(restoreAssets('<img src="__MIRUMO_MD_ASSET_0__">', ['./圖 1.png'])).toBe(
      '<img src="./%E5%9C%96%201.png">',
    )
  })
})

describe('renderPreview', () => {
  it('turns the frontmatter into a title and description', async () => {
    const preview = await renderPreview(
      await getRenderer(),
      '---\ntitle: 標題\ndescription: 說明\n---\n# Hi\n',
    )
    expect(preview).toMatchObject({ title: '標題', description: '說明' })
    expect(preview.html).toContain('<h1>Hi</h1>')
    expect(preview.html).not.toContain('title:')
  })
  it('reports broken frontmatter and still renders the body', async () => {
    const preview = await renderPreview(await getRenderer(), '---\ntitle: [\n---\nbody\n')
    expect(preview.error).toMatch(/^Flow sequence/)
    expect(preview.error).not.toContain('\n')
    expect(preview.title).toBeUndefined()
    expect(preview.html).toBe('<p>body</p>\n')
  })
  it('keeps relative images visible', async () => {
    const preview = await renderPreview(await getRenderer(), '![a](./a.png)')
    expect(preview.html).toContain('src="./a.png"')
  })
  it('renders the site markdown extensions', async () => {
    const preview = await renderPreview(await getRenderer(), '::: info 注意\nhi\n:::\n')
    expect(preview.html).toContain('markdown-container-info')
  })
})
