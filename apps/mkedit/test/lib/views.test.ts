import { describe, expect, it } from 'vitest'
import { availableViews, effectiveView, readView } from '../../src/lib/views'

describe('views', () => {
  it('hides the split view on narrow screens', () => {
    expect(availableViews(true)).toEqual(['edit', 'split', 'preview'])
    expect(availableViews(false)).toEqual(['edit', 'preview'])
  })
  it('shows the editor instead of a split on narrow screens', () => {
    expect(effectiveView('split', false)).toBe('edit')
    expect(effectiveView('preview', false)).toBe('preview')
    expect(effectiveView('split', true)).toBe('split')
  })
  it('reads stored views and defaults to split', () => {
    expect(readView('preview')).toBe('preview')
    expect(readView('nope')).toBe('split')
    expect(readView(null)).toBe('split')
  })
})
