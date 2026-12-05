import {
  assetPattern,
  createMarkdown,
  parseFrontmatter,
  splitFrontmatter,
  type MarkdownRenderer,
} from '@mirumo/markdown/render'

export type Preview = {
  html: string
  title?: string
  description?: string
  error?: string
}

let renderer: Promise<MarkdownRenderer> | undefined

export function getRenderer(): Promise<MarkdownRenderer> {
  renderer ??= createMarkdown()
  return renderer
}

const escapeAttribute = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

export function restoreAssets(html: string, assets: string[]): string {
  return html.replace(assetPattern, (placeholder, index: string) => {
    const asset = assets[Number(index)]
    return asset === undefined ? placeholder : escapeAttribute(encodeURI(asset))
  })
}

const firstLine = (message: string) => message.split('\n')[0]!.trim()

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value : undefined)

function frontmatter(source: string): Omit<Preview, 'html'> & { content: string } {
  try {
    const { data, content } = parseFrontmatter(source)
    return { content, title: text(data.title), description: text(data.description) }
  } catch (error) {
    return {
      content: splitFrontmatter(source).content,
      error: firstLine(error instanceof Error ? error.message : String(error)),
    }
  }
}

export async function renderPreview(markdown: MarkdownRenderer, source: string): Promise<Preview> {
  const { content, ...meta } = frontmatter(source)
  const { html, assets } = await markdown.render(content)
  return { ...meta, html: restoreAssets(html, assets) }
}
