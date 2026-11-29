import { describe, expect, it } from 'vitest'
import { fillTokens, hasTokens } from './tokens'

const now = new Date(2026, 0, 5, 9, 3, 7)

describe('fillTokens', () => {
  it('replaces %D with the date and %T with the time', () => {
    expect(fillTokens('%D %T', now)).toBe('2026/01/05 09:03:07')
  })
  it('replaces every occurrence', () => {
    expect(fillTokens('%T|%T', now)).toBe('09:03:07|09:03:07')
  })
  it('leaves other percent signs alone', () => {
    expect(fillTokens('100% %d', now)).toBe('100% %d')
  })
})

describe('hasTokens', () => {
  it('finds %D or %T', () => {
    expect(hasTokens('at %T')).toBe(true)
    expect(hasTokens('50%')).toBe(false)
  })
})
