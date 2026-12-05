import { describe, expect, it } from 'vitest'
import { readMessage, writeMessage } from '../src/query'

describe('readMessage', () => {
  it('reads the text, color and background', () => {
    expect(readMessage('?t=HI&c=red&b=%23000')).toEqual({
      text: 'HI',
      color: 'red',
      background: '#000',
    })
  })
  it('starts empty without a query', () => {
    expect(readMessage('')).toEqual({ text: '' })
  })
})

describe('writeMessage', () => {
  it('writes the text and colors', () => {
    expect(writeMessage('', { text: 'HI', color: '#ff0000', background: '#000000' })).toBe(
      '?t=HI&c=%23ff0000&b=%23000000',
    )
  })
  it('drops the params that are empty', () => {
    expect(writeMessage('?t=HI&c=red', { text: '', color: 'red' })).toBe('?c=red')
    expect(writeMessage('?t=HI', { text: '' })).toBe('')
  })
  it('keeps params it does not own', () => {
    expect(writeMessage('?x=1', { text: 'HI' })).toBe('?x=1&t=HI')
  })
})
