import { describe, expect, it } from 'vitest'
import { draftKey, readDraft, sampleDraft, writeDraft } from '../../src/lib/draft'

function memory(initial: Record<string, string> = {}) {
  const values = new Map(Object.entries(initial))
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    values,
  }
}

describe('draft', () => {
  it('starts from the sample when nothing is stored', () => {
    expect(readDraft(memory())).toBe(sampleDraft)
  })
  it('round-trips a draft through storage', () => {
    const storage = memory()
    writeDraft({ name: 'a.md', content: '# A' }, storage)
    expect(readDraft(storage)).toEqual({ name: 'a.md', content: '# A' })
  })
  it('falls back to the sample for broken data', () => {
    expect(readDraft(memory({ [draftKey]: '{' }))).toBe(sampleDraft)
    expect(readDraft(memory({ [draftKey]: '{"name":1}' }))).toBe(sampleDraft)
  })
  it('ignores storage that throws', () => {
    const broken = {
      getItem: () => {
        throw new Error('denied')
      },
      setItem: () => {
        throw new Error('denied')
      },
    }
    expect(readDraft(broken)).toBe(sampleDraft)
    expect(() => writeDraft(sampleDraft, broken)).not.toThrow()
  })
})
