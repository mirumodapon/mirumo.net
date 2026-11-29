import { parse } from 'yaml'

export type Frontmatter<T = Record<string, unknown>> = { data: T; content: string }

const fence = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/

export function parseFrontmatter<T = Record<string, unknown>>(source: string): Frontmatter<T> {
  const match = fence.exec(source)
  if (!match) return { data: {} as T, content: source }
  const data: unknown = parse(match[1] ?? '') ?? {}
  if (typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Frontmatter must be a YAML mapping')
  }
  return { data: data as T, content: source.slice(match[0].length) }
}
