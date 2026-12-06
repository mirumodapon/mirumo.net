import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { assertCommentSafe, eggComment, eggsDir, listEggs, loadEgg } from '../src'

let dir: string

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), 'eggs-'))
  await writeFile(path.join(dir, 'cat.txt'), '\n\n /\\_/\\  \r\n( o.o )\n\n\n')
  await writeFile(path.join(dir, 'bad.txt'), 'oops -->')
  await writeFile(path.join(dir, 'notes.md'), 'not an egg')
})

afterAll(() => rm(dir, { recursive: true, force: true }))

describe('eggComment', () => {
  it('keeps the drawing as written, without blank edges or trailing spaces', () => {
    expect(eggComment('\n\n /\\_/\\  \r\n( o.o )\n\n')).toBe('<!--\n /\\_/\\\n( o.o )\n-->')
  })
  it('keeps blank lines inside the drawing', () => {
    expect(eggComment('a\n\nb')).toBe('<!--\na\n\nb\n-->')
  })
  it('refuses text that would end the comment early', () => {
    expect(() => eggComment('oops -->')).toThrow('cannot contain "-->"')
    expect(() => eggComment('<!-- nested')).toThrow('cannot contain "<!--"')
    expect(() => assertCommentSafe('ends <!-')).toThrow('cannot end with')
  })
  it('allows dashes that do not close the comment', () => {
    expect(() => eggComment('--- 分隔 ---')).not.toThrow()
  })
})

describe('eggs on disk', () => {
  it('lists only the txt files by name', () => {
    expect(listEggs(dir)).toEqual(['bad', 'cat'])
  })
  it('loads an egg by name', () => {
    expect(loadEgg('cat', dir)).toBe('<!--\n /\\_/\\\n( o.o )\n-->')
  })
  it('names the eggs that exist when the name is wrong', () => {
    expect(() => loadEgg('dog', dir)).toThrow('there is no egg named "dog"; pick one of: bad, cat')
  })
  it('refuses names that could leave the folder', () => {
    expect(() => loadEgg('../cat', dir)).toThrow('is not a valid egg name')
  })
  it('checks the file contents', () => {
    expect(() => loadEgg('bad', dir)).toThrow('cannot contain "-->"')
  })
  it('ships eggs that are all safe to inject', () => {
    expect(listEggs()).toContain('defaults')
    for (const name of listEggs(eggsDir)) expect(() => loadEgg(name)).not.toThrow()
  })
})
