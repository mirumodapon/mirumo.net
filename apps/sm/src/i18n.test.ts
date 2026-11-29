import { describe, expect, it } from 'vitest'
import { labels, pickLang } from './i18n'

describe('pickLang', () => {
  it('keeps a stored language', () => {
    expect(pickLang('en', 'zh-TW')).toBe('en')
  })
  it('follows the browser when nothing valid is stored', () => {
    expect(pickLang(null, 'zh-TW')).toBe('zh-Hant')
    expect(pickLang('fr', 'en-US')).toBe('en')
    expect(pickLang(null, undefined)).toBe('en')
  })
})

describe('labels', () => {
  it('has the same keys in every language', () => {
    expect(Object.keys(labels.en).sort()).toEqual(Object.keys(labels['zh-Hant']).sort())
  })
})
