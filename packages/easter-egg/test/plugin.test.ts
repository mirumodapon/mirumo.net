import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { build } from 'vite'
import { describe, expect, it } from 'vitest'
import { easterEgg } from '../src'

async function buildWith(plugin: ReturnType<typeof easterEgg>) {
  const root = await mkdtemp(path.join(tmpdir(), 'easter-egg-'))
  try {
    await writeFile(
      path.join(root, 'index.html'),
      '<!doctype html>\n<html>\n  <head><title>t</title></head>\n  <body></body>\n</html>\n',
    )
    await build({ root, configFile: false, logLevel: 'silent', plugins: [plugin] })
    return await readFile(path.join(root, 'dist/index.html'), 'utf8')
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}

describe('easterEgg', () => {
  it('injects the chosen egg after the doctype of the built page', async () => {
    const html = await buildWith(easterEgg('mirumo'))
    expect(html).toMatch(/^<!doctype html>\n<!--\n {4}__ {2}_{11}/)
    expect(html).toContain('嗨，被你發現了！')
    expect(html.indexOf('-->')).toBeLessThan(html.indexOf('<html'))
  })
  it('takes eggs from another folder and can go at the bottom', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'eggs-'))
    try {
      await writeFile(path.join(dir, 'mine.txt'), 'only mine')
      const html = await buildWith(easterEgg({ egg: 'mine', dir, position: 'bottom' }))
      expect(html.trimEnd()).toMatch(/<\/html>\n<!--\nonly mine\n-->$/)
    } finally {
      await rm(dir, { recursive: true, force: true })
    }
  })
  it('fails as soon as an unknown egg is chosen', () => {
    expect(() => easterEgg('nope')).toThrow('there is no egg named "nope"')
  })
})
