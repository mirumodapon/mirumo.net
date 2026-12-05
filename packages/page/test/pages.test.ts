import { mkdir, mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { htmlFile, listPages, slugFromUrl, slugOf } from '../src/vite/pages'

describe('slugOf', () => {
  it('drops .md and turns index files into their folder', () => {
    expect(slugOf('about.md')).toBe('about')
    expect(slugOf('index.md')).toBe('')
    expect(slugOf('notes/index.md')).toBe('notes')
    expect(slugOf('notes/first.md')).toBe('notes/first')
  })
})

describe('listPages', () => {
  it('finds markdown in nested folders, sorted by slug', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'page-'))
    await mkdir(path.join(dir, 'notes'))
    await writeFile(path.join(dir, 'about.md'), '')
    await writeFile(path.join(dir, 'notes', 'first.md'), '')
    await writeFile(path.join(dir, 'cover.png'), '')
    expect((await listPages(dir)).map((page) => page.slug)).toEqual(['about', 'notes/first'])
  })

  it('is empty when the folder is missing', async () => {
    expect(await listPages('/no/such/folder')).toEqual([])
  })
})

describe('page urls', () => {
  it('puts each page in its own folder', () => {
    expect(htmlFile('/site', 'about')).toBe('/site/about/index.html')
    expect(htmlFile('/site', '')).toBe('/site/index.html')
  })

  it('reads the slug back from a request path', () => {
    expect(slugFromUrl('/about/')).toBe('about')
    expect(slugFromUrl('/about')).toBe('about')
    expect(slugFromUrl('/notes/first/index.html')).toBe('notes/first')
    expect(slugFromUrl('/')).toBe('')
  })
})
