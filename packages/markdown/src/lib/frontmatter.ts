import { parse } from 'yaml'

export type Frontmatter<T = Record<string, unknown>> = { data: T; content: string }

const fence = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/

export function splitFrontmatter(source: string): { yaml?: string; content: string } {
  const match = fence.exec(source)
  if (!match) return { content: source }
  return { yaml: match[1] ?? '', content: source.slice(match[0].length) }
}

export function parseFrontmatter<T = Record<string, unknown>>(source: string): Frontmatter<T> {
  const { yaml, content } = splitFrontmatter(source)
  if (yaml === undefined) return { data: {} as T, content }
  const data: unknown = parse(yaml) ?? {}
  if (typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Frontmatter must be a YAML mapping')
  }
  return { data: data as T, content }
}
