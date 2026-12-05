import {
  assetPattern,
  createMarkdown,
  parseFrontmatter,
  splitFrontmatter,
  type MarkdownRenderer,
} from '@mirumo/markdown/render'
import { resolveBack, toPageMeta, type PageLink } from '@mirumo/page'

export type PreviewHeader = { title: string; description?: string; back?: PageLink }

export type PreviewProblem = { kind: 'yaml' | 'field'; message: string }

export type Preview = {
  html: string
  lineOffset: number
  header?: PreviewHeader
  documentTitle?: string
  problem?: PreviewProblem
}

let renderer: Promise<MarkdownRenderer> | undefined

export function getRenderer(): Promise<MarkdownRenderer> {
  renderer ??= createMarkdown({ sourceLines: true })
  return renderer
}

const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

export function restoreAssets(html: string, assets: string[]): string {
  return html.replace(assetPattern, (placeholder, index: string) => {
    const asset = assets[Number(index)]
    return asset === undefined ? placeholder : escapeAttribute(encodeURI(asset))
  })
}

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error))

const firstLine = (message: string) => message.split('\n')[0]!.trim()

const fieldMessage = (message: string) => message.replace(/^\[page\] [^:]*: /, '')

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value : undefined)

function completeBack(back: Partial<PageLink> | undefined): PageLink | undefined {
  return back?.href && back.label ? { href: back.href, label: back.label } : undefined
}

type Frontmatter = Omit<Preview, 'html' | 'lineOffset'>

function frontmatter(source: string): Frontmatter {
  let data: Record<string, unknown>
  try {
    data = parseFrontmatter(source).data
  } catch (error) {
    return { problem: { kind: 'yaml', message: firstLine(messageOf(error)) } }
  }
  try {
    const meta = toPageMeta('frontmatter', data)
    return {
      header: {
        title: meta.title,
        description: meta.description,
        back: completeBack(resolveBack(undefined, meta.back)),
      },
      documentTitle: meta.documentTitle ?? meta.title,
    }
  } catch (error) {
    const title = text(data.title)
    return {
      header: title ? { title, description: text(data.description) } : undefined,
      documentTitle: title,
      problem: { kind: 'field', message: fieldMessage(messageOf(error)) },
    }
  }
}

export async function renderPreview(markdown: MarkdownRenderer, source: string): Promise<Preview> {
  const { yaml, content } = splitFrontmatter(source)
  const meta = yaml === undefined ? {} : frontmatter(source)
  const lineOffset = source.slice(0, source.length - content.length).split('\n').length - 1
  const { html, assets } = await markdown.render(content)
  return { ...meta, lineOffset, html: restoreAssets(html, assets) }
}
