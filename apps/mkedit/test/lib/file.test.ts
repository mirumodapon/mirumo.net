import { describe, expect, it } from 'vitest'
import { markdownName, readMarkdownFile } from '../../src/lib/file'

describe('markdownName', () => {
  it('keeps markdown extensions', () => {
    expect(markdownName('note.md')).toBe('note.md')
    expect(markdownName('note.MARKDOWN')).toBe('note.MARKDOWN')
  })
  it('adds .md when missing', () => {
    expect(markdownName('筆記')).toBe('筆記.md')
  })
  it('drops characters that are not allowed in file names', () => {
    expect(markdownName(' a/b:c? ')).toBe('abc.md')
  })
  it('falls back to untitled', () => {
    expect(markdownName('  ')).toBe('untitled.md')
  })
})

describe('readMarkdownFile', () => {
  it('reads the name and text', async () => {
    const file = new File(['# 嗨'], 'hi.md')
    expect(await readMarkdownFile(file)).toEqual({ name: 'hi.md', content: '# 嗨' })
  })
})
