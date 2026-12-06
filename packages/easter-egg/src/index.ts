import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

export type EasterEggPosition = 'top' | 'bottom'

export const eggsDir = fileURLToPath(new URL('../eggs/', import.meta.url))

const eggName = /^[\w-]+$/

export function listEggs(dir = eggsDir): string[] {
  return readdirSync(dir)
    .filter((file) => file.endsWith('.txt'))
    .map((file) => file.slice(0, -'.txt'.length))
    .sort()
}

function eggFile(name: string, dir: string): string {
  if (!eggName.test(name)) {
    throw new Error(`[easter-egg] "${name}" is not a valid egg name (letters, digits, - and _)`)
  }
  const file = path.join(dir, `${name}.txt`)
  if (!existsSync(file)) {
    const known = listEggs(dir)
    throw new Error(
      `[easter-egg] there is no egg named "${name}"; pick one of: ${known.join(', ') || '(none yet)'}`,
    )
  }
  return file
}

const forbidden = ['<!--', '-->', '--!>']

export function assertCommentSafe(text: string): void {
  const found = forbidden.find((token) => text.includes(token))
  if (found) throw new Error(`[easter-egg] the comment cannot contain "${found}"`)
  if (text.endsWith('<!-')) throw new Error('[easter-egg] the comment cannot end with "<!-"')
}

export function eggComment(text: string): string {
  const lines = text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
  while (lines.length && !lines[0]) lines.shift()
  while (lines.length && !lines.at(-1)) lines.pop()
  const body = lines.join('\n')
  assertCommentSafe(body)
  return `<!--\n${body}\n-->`
}

export function loadEgg(name: string, dir = eggsDir): string {
  return eggComment(readFileSync(eggFile(name, dir), 'utf8'))
}

const doctype = /^\s*<!doctype[^>]*>[ \t]*\r?\n?/i

export function injectComment(html: string, comment: string, position: EasterEggPosition): string {
  if (position === 'bottom') return `${html.replace(/\s*$/, '')}\n${comment}\n`
  const match = doctype.exec(html)
  if (!match) return `${comment}\n${html}`
  const head = match[0].endsWith('\n') ? match[0] : `${match[0]}\n`
  return `${head}${comment}\n${html.slice(match[0].length)}`
}

export type EasterEggOptions = {
  egg: string
  position?: EasterEggPosition
  dir?: string
}

export function easterEgg(options: EasterEggOptions | string): Plugin {
  const {
    egg,
    position = 'top',
    dir = eggsDir,
  } = typeof options === 'string' ? { egg: options } : options
  const file = path.resolve(eggFile(egg, dir))
  loadEgg(egg, dir)
  return {
    name: 'mirumo:easter-egg',
    configureServer(server) {
      server.watcher.add(file)
      server.watcher.on('change', (changed) => {
        if (path.resolve(changed) === file) server.ws.send({ type: 'full-reload' })
      })
    },
    transformIndexHtml: {
      order: 'post',
      handler: (html) => injectComment(html, loadEgg(egg, dir), position),
    },
  }
}
