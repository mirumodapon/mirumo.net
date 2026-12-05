import { describe, expect, it } from 'vitest'
import { msUntilNextSecond } from '../src/useNow'

describe('msUntilNextSecond', () => {
  it('waits for the rest of the current second', () => {
    expect(msUntilNextSecond(1_700_000_000_250)).toBe(750)
  })
  it('waits a full second on the boundary', () => {
    expect(msUntilNextSecond(1_700_000_000_000)).toBe(1000)
  })
})
