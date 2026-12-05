import { describe, expect, it } from 'vitest'
import { blockItems } from '../../src/lib/blocks'

const item = (id: string) => blockItems.find((block) => block.id === id)!

describe('blocks', () => {
  it('leaves only the body text selectable in an alert', () => {
    expect(item('alert-note').template('內容')).toEqual(['> [!NOTE]\n> ', '內容', ''])
  })
  it('quotes every line of an alert', () => {
    expect(item('alert-tip').template('a\n\nb').join('')).toBe('> [!TIP]\n> a\n>\n> b')
  })
  it('fences containers and titles the spoiler', () => {
    expect(item('container-info').template('x').join('')).toBe('::: info\nx\n:::')
    expect(item('container-spoiler').template('x').join('')).toBe('::: spoiler 標題\nx\n:::')
  })
  it('has unique ids', () => {
    expect(new Set(blockItems.map((block) => block.id)).size).toBe(blockItems.length)
  })
})
