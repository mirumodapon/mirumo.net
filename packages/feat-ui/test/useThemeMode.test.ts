import { describe, expect, it } from 'vitest'
import { nextThemeMode, readThemeMode } from '../src/hooks/useThemeMode'

const storageWith = (value: string | null) => ({
  getItem: () => value,
  setItem: () => {},
  removeItem: () => {},
})

describe('readThemeMode', () => {
  it('reads a stored light or dark mode', () => {
    expect(readThemeMode('k', storageWith('dark'))).toBe('dark')
    expect(readThemeMode('k', storageWith('light'))).toBe('light')
  })
  it('follows the system otherwise', () => {
    expect(readThemeMode('k', storageWith('purple'))).toBe('system')
    expect(readThemeMode('k', storageWith(null))).toBe('system')
    expect(readThemeMode('k', undefined)).toBe('system')
  })
})

describe('nextThemeMode', () => {
  it('cycles system, light and dark', () => {
    expect(nextThemeMode.system).toBe('light')
    expect(nextThemeMode.light).toBe('dark')
    expect(nextThemeMode.dark).toBe('system')
  })
})
