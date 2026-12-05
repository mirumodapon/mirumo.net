import type { Draft } from './draft'

export const markdownAccept = '.md,.markdown,.mdx,.txt,text/markdown,text/plain'

export function markdownName(name: string): string {
  const base = name.replace(/[/\\:*?"<>|]/g, '').trim() || 'untitled'
  return /\.(md|markdown|mdx)$/i.test(base) ? base : `${base}.md`
}

export async function readMarkdownFile(file: Blob & { name: string }): Promise<Draft> {
  return { name: file.name, content: await file.text() }
}

export function downloadMarkdown({ name, content }: Draft): void {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = markdownName(name)
  link.click()
  URL.revokeObjectURL(url)
}
