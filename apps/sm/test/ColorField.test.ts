import { describe, expect, it } from 'vitest'
import { pickerValue } from '../src/ColorField'

describe('pickerValue', () => {
  it('keeps a full hex color', () => {
    expect(pickerValue('#FF0000', '#000000')).toBe('#ff0000')
  })
  it('expands a short hex color', () => {
    expect(pickerValue('#1a2', '#000000')).toBe('#11aa22')
  })
  it('falls back for colors a picker cannot show', () => {
    expect(pickerValue('red', '#000000')).toBe('#000000')
    expect(pickerValue(undefined, '#ffffff')).toBe('#ffffff')
  })
})
