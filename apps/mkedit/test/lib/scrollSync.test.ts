import { describe, expect, it } from 'vitest'
import { interpolate, monotonic, type SyncPoint } from '../../src/lib/scrollSync'

describe('monotonic', () => {
  it('sorts by editor position and drops points that go backwards in the preview', () => {
    expect(
      monotonic([
        [100, 300],
        [0, 0],
        [50, 400],
        [200, 350],
        [200, 500],
      ]),
    ).toEqual([
      [0, 0],
      [50, 400],
      [200, 500],
    ])
  })
})

describe('interpolate', () => {
  const points: SyncPoint[] = [
    [0, 0],
    [100, 400],
    [200, 500],
  ]
  it('maps editor positions to the preview', () => {
    expect(interpolate(points, 50)).toBe(200)
    expect(interpolate(points, 150)).toBe(450)
  })
  it('maps preview positions back to the editor', () => {
    expect(interpolate(points, 200, 1)).toBe(50)
    expect(interpolate(points, 450, 1)).toBe(150)
  })
  it('clamps outside the known range', () => {
    expect(interpolate(points, -10)).toBe(0)
    expect(interpolate(points, 999)).toBe(500)
    expect(interpolate([], 10)).toBe(0)
  })
})
