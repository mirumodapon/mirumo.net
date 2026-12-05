import { readdir } from 'node:fs/promises'
import path from 'node:path'

export type PageFile = { slug: string; file: string }

const toPosix = (file: string) => file.split(path.sep).join('/')

export function slugOf(relative: string): string {
  const slug = toPosix(relative).replace(/\.md$/, '')
  if (slug === 'index') return ''
  return slug.endsWith('/index') ? slug.slice(0, -'/index'.length) : slug
}

export async function listPages(dir: string): Promise<PageFile[]> {
  let entries
  try {
    entries = await readdir(dir, { recursive: true, withFileTypes: true })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw error
  }
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => {
      const file = toPosix(path.join(entry.parentPath, entry.name))
      return { slug: slugOf(path.relative(dir, file)), file }
    })
    .sort((a, b) => a.slug.localeCompare(b.slug))
}

export const htmlFile = (root: string, slug: string) =>
  `${root}/${slug ? `${slug}/` : ''}index.html`

export function slugFromUrl(pathname: string): string | undefined {
  const match = /^\/(.*?)\/?(?:index\.html)?$/.exec(decodeURIComponent(pathname))
  return match ? match[1]! : undefined
}
