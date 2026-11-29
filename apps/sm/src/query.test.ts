import { describe, expect, it } from 'vitest'
import { readMessage, writeMessage } from './query'

describe('readMessage', () => {
  it('reads the text, color and background', () => {
    expect(readMessage('?t=HI&c=red&b=%23000')).toEqual({
      text: 'HI',
      color: 'red',
      background: '#000',
    })
  })
  it('reads the custom css and the date and time switch', () => {
    expect(readMessage('?s=font-weight%3A+bold&d=1')).toMatchObject({
      style: 'font-weight: bold',
      tokens: true,
    })
    expect(readMessage('?d=0').tokens).toBeUndefined()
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
  it('writes the custom css and the switch only when on', () => {
    expect(writeMessage('', { text: '', style: 'color: red', tokens: true })).toBe(
      '?s=color%3A+red&d=1',
    )
    expect(writeMessage('?d=1', { text: '', tokens: false })).toBe('')
  })
  it('keeps params it does not own', () => {
    expect(writeMessage('?x=1', { text: 'HI' })).toBe('?x=1&t=HI')
  })
})
