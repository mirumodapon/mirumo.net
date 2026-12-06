import { describe, expect, it } from 'vitest'
import { injectComment } from '../src'

describe('injectComment', () => {
  const comment = '<!--\n  hi\n-->'
  const html = '<!doctype html>\n<html lang="zh-Hant">\n  <head></head>\n</html>\n'
  it('goes right after the doctype so the page stays in standards mode', () => {
    expect(injectComment(html, comment, 'top')).toBe(
      '<!doctype html>\n<!--\n  hi\n-->\n<html lang="zh-Hant">\n  <head></head>\n</html>\n',
    )
  })
  it('handles a doctype on the same line as the html tag', () => {
    expect(injectComment('<!DOCTYPE html><html></html>', comment, 'top')).toBe(
      '<!DOCTYPE html>\n<!--\n  hi\n-->\n<html></html>',
    )
  })
  it('goes first when there is no doctype', () => {
    expect(injectComment('<html></html>', comment, 'top')).toBe(`${comment}\n<html></html>`)
  })
  it('can go after the closing html tag instead', () => {
    expect(injectComment(html, comment, 'bottom')).toBe(
      '<!doctype html>\n<html lang="zh-Hant">\n  <head></head>\n</html>\n<!--\n  hi\n-->\n',
    )
  })
})
