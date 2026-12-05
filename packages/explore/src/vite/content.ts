import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { assetPattern, parseFrontmatter, type MarkdownRenderer } from '@mirumo/markdown'
import type { AppBadge, ExploreItem } from '../lib/apps'

export type ContentMeta = Omit<ExploreItem, 'html'> & { slug: string }

const toPosix = (file: string) => file.split(path.sep).join('/')

export async function listContent(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true })
    return entries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
      .map((entry) => toPosix(path.join(dir, entry.name)))
      .sort()
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw error
  }
}

function fail(file: string, message: string): never {
  throw new Error(`[explore] ${file}: ${message}`)
}

function optionalString(file: string, data: Record<string, unknown>, key: string) {
  const value = data[key]
  if (value === undefined || value === null) return undefined
  if (typeof value !== 'string') fail(file, `\`${key}\` must be a string`)
  return value
}

function isBadge(value: unknown): value is AppBadge {
  if (typeof value === 'string') return true
  if (typeof value !== 'object' || value === null) return false
  const badge = value as Record<string, unknown>
  return typeof badge.label === 'string' && typeof badge.color === 'string'
}

export function toContentMeta(file: string, data: Record<string, unknown>): ContentMeta {
  const slug = path.basename(file, '.md')
  const { tags, badges, order } = data
  if (
    tags !== undefined &&
    !(Array.isArray(tags) && tags.every((tag) => typeof tag === 'string'))
  ) {
    fail(file, '`tags` must be a list of strings')
  }
  if (badges !== undefined && !(Array.isArray(badges) && badges.every(isBadge))) {
    fail(file, '`badges` must be a list of strings or { label, color }')
  }
  if (order !== undefined && typeof order !== 'number') fail(file, '`order` must be a number')
  const meta: ContentMeta = { slug, name: optionalString(file, data, 'name') ?? slug }
  const description = optionalString(file, data, 'description')
  const catalog = optionalString(file, data, 'catalog')
  const icon = optionalString(file, data, 'icon')
  const url = optionalString(file, data, 'url')
  if (description !== undefined) meta.description = description
  if (icon !== undefined) meta.icon = icon
  if (url !== undefined) meta.url = url
  if (tags !== undefined) meta.tags = tags as string[]
  if (badges !== undefined) meta.badges = badges as AppBadge[]
  if (order !== undefined) meta.order = order as number
  if (catalog !== undefined) meta.catalog = catalog
  return meta
}

export async function contentModule(
  dir: string,
  renderer: MarkdownRenderer,
): Promise<{ code: string; files: string[] }> {
  const files = await listContent(dir)
  const imports: string[] = []
  const items: string[] = []
  for (const [index, file] of files.entries()) {
    const { data, content } = parseFrontmatter(await readFile(file, 'utf8'))
    const meta = toContentMeta(file, data)
    if (!content.trim()) {
      items.push(`  ${JSON.stringify(meta)}`)
      continue
    }
    const { html, assets } = await renderer.render(content)
    const names = assets.map((asset, assetIndex) => {
      const name = `asset${index}_${assetIndex}`
      const target = toPosix(path.resolve(path.dirname(file), asset))
      imports.push(`import ${name} from ${JSON.stringify(target)}`)
      return name
    })
    const parts = html
      .split(assetPattern)
      .map((part, i) => (i % 2 === 0 ? JSON.stringify(part) : names[Number(part)]!))
    items.push(`  { ...${JSON.stringify(meta)}, html: ${parts.join(' + ')} }`)
  }
  const code = [...imports, `export default [\n${items.join(',\n')}\n]`, ''].join('\n')
  return { code, files }
}
