import { describe, expect, it } from 'vitest'
import { themeStorageKey } from '../src/config'
import { pageHtml, themeStorageKey as preloadKey } from '../src/vite'

describe('theme preload', () => {
  it('reads the same key the page writes', () => {
    expect(preloadKey).toBe(themeStorageKey)
  })
})

describe('pageHtml', () => {
  it('is a bare page with a root for the list and no scripts of its own', () => {
    expect(pageHtml).toContain('<div id="root"></div>')
    expect(pageHtml).not.toContain('<script')
  })
})
