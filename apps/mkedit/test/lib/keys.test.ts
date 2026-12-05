import { describe, expect, it } from 'vitest'
import { isApple, keyLabel, keyParts } from '../../src/lib/keys'

describe('keys', () => {
  it('detects Apple platforms', () => {
    expect(isApple('MacIntel')).toBe(true)
    expect(isApple('macOS')).toBe(true)
    expect(isApple('iPad')).toBe(true)
    expect(isApple('Win32')).toBe(false)
    expect(isApple(undefined)).toBe(false)
  })
  it('uses symbols on Apple platforms', () => {
    expect(keyLabel({ key: 'Mod-Shift-x' }, true)).toBe('⌘⇧X')
    expect(keyParts({ key: 'Shift-Alt-ArrowDown' }, true)).toEqual(['⇧', '⌥', '↓'])
  })
  it('spells out modifiers elsewhere', () => {
    expect(keyLabel({ key: 'Mod-Shift-x' }, false)).toBe('Ctrl+Shift+X')
    expect(keyLabel({ key: 'Mod-/' }, false)).toBe('Ctrl+/')
  })
  it('prefers the Apple binding when there is one', () => {
    const redo = { key: 'Mod-y', mac: 'Mod-Shift-z' }
    expect(keyLabel(redo, true)).toBe('⌘⇧Z')
    expect(keyLabel(redo, false)).toBe('Ctrl+Y')
  })
})
