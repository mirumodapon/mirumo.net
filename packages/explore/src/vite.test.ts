import { describe, expect, it } from 'vitest'
import { themeStorageKey } from './config'
import { themeStorageKey as preloadKey } from './vite'

describe('theme preload', () => {
  it('reads the same key the page writes', () => {
    expect(preloadKey).toBe(themeStorageKey)
  })
})
