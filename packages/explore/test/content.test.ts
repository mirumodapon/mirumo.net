import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createMarkdown, type MarkdownRenderer } from '@mirumo/markdown'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { contentModule, listContent, toContentMeta } from '../src/vite/content'

let dir: string
let renderer: MarkdownRenderer

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), 'explore-content-'))
  await mkdir(path.join(dir, 'content'))
  await writeFile(
    path.join(dir, 'content', 'guide.md'),
    '---\nname: Guide\ntags: [文件]\norder: 1\n---\n# Hello\n\n![cover](./img/cover.png)\n',
  )
  await writeFile(path.join(dir, 'content', 'notes.md'), 'Just text\n')
  await writeFile(
    path.join(dir, 'content', 'link.md'),
    '---\nname: Link\nurl: https://link.test\n---\n\n  \n',
  )
  await writeFile(path.join(dir, 'content', 'skip.txt'), 'not markdown')
  renderer = await createMarkdown()
})

afterAll(() => rm(dir, { recursive: true, force: true }))

describe('listContent', () => {
  it('lists the markdown files by name', async () => {
    const files = await listContent(path.join(dir, 'content'))
    expect(files.map((file) => path.basename(file))).toEqual(['guide.md', 'link.md', 'notes.md'])
  })
  it('is empty when the folder does not exist', async () => {
    expect(await listContent(path.join(dir, 'missing'))).toEqual([])
  })
})

describe('toContentMeta', () => {
  it('names the item after its file when the frontmatter has no name', () => {
    expect(toContentMeta('/x/notes.md', {})).toEqual({ slug: 'notes', name: 'notes' })
  })
  it('keeps the known fields', () => {
    const data = {
      name: 'Guide',
      description: 'd',
      icon: 'book',
      url: 'https://a.test',
      tags: ['a'],
      badges: ['NEW', { label: 'v2', color: 'sky' }],
      order: 3,
      catalog: '文件',
      extra: true,
    }
    expect(toContentMeta('/x/guide.md', data)).toEqual({
      slug: 'guide',
      name: 'Guide',
      description: 'd',
      icon: 'book',
      url: 'https://a.test',
      tags: ['a'],
      badges: ['NEW', { label: 'v2', color: 'sky' }],
      order: 3,
      catalog: '文件',
    })
  })
  it('names the file and field when a value has the wrong type', () => {
    expect(() => toContentMeta('/x/bad.md', { tags: 'a' })).toThrow('/x/bad.md: `tags`')
    expect(() => toContentMeta('/x/bad.md', { order: '1' })).toThrow('`order` must be a number')
  })
})

describe('contentModule', () => {
  it('exports one item per file and imports relative images', async () => {
    const { code, files } = await contentModule(path.join(dir, 'content'), renderer)
    expect(files).toHaveLength(3)
    const cover = path.join(dir, 'content', 'img', 'cover.png').split(path.sep).join('/')
    expect(code).toContain(`import asset0_0 from ${JSON.stringify(cover)}`)
    expect(code).toContain('"slug":"guide","name":"Guide","tags":["文件"],"order":1')
    expect(code).toMatch(/<img src=\\"" \+ asset0_0 \+ "\\" alt=\\"cover\\"/)
    expect(code).toContain('"slug":"notes","name":"notes"')
  })

  it('leaves out the html of a file with an empty body so the item links to its url', async () => {
    const { code } = await contentModule(path.join(dir, 'content'), renderer)
    expect(code).toContain('  {"slug":"link","name":"Link","url":"https://link.test"},')
  })
})
