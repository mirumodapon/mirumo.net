import { describe, expect, it } from 'vitest'
import { fitText, measuredText, measureSize } from '../src/lib/fit'

describe('fitText', () => {
  it('scales the text until its width fills a wide box', () => {
    expect(fitText({ width: 100, height: 50 }, { width: 1000, height: 1000 })).toEqual({
      fontSize: 300,
      padding: 250,
    })
  })
  it('scales the text until its height fills a tall box', () => {
    expect(fitText({ width: 100, height: 100 }, { width: 1000, height: 500 })).toEqual({
      fontSize: 150,
      padding: 0,
    })
  })
  it('keeps the measuring size before anything is measured', () => {
    expect(fitText({ width: 0, height: 0 }, { width: 1000, height: 500 })).toEqual({
      fontSize: measureSize,
      padding: 0,
    })
  })
})

describe('measuredText', () => {
  it('counts a trailing newline as a line', () => {
    expect(measuredText('a\n')).toBe('a\n.')
  })
  it('leaves other text as is', () => {
    expect(measuredText('a\nb')).toBe('a\nb')
  })
})
