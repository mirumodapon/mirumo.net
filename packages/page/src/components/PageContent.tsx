import { MarkdownContent, type MarkdownComponents } from '@mirumo/markdown/react'
import { defaultComponents } from '../lib/defaultComponents'
import { layout } from '../lib/layout'

export type PageContentProps = {
  html: string
  components?: MarkdownComponents
  className?: string
}

export function PageContent({ html, components, className }: PageContentProps) {
  return (
    <MarkdownContent
      html={html}
      components={{ ...defaultComponents, ...components }}
      className={className ? `${layout.content} ${className}` : layout.content}
    />
  )
}
