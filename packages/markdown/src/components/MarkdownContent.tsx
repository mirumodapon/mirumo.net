import parse, {
  attributesToProps,
  domToReact,
  Element,
  type DOMNode,
  type HTMLReactParserOptions,
} from 'html-react-parser'
import { createElement, useMemo, type ComponentType } from 'react'

export type MarkdownComponents = Record<string, ComponentType<any>>

export type MarkdownContentProps = {
  html: string
  components?: MarkdownComponents
  className?: string
}

function byTagName(components: MarkdownComponents) {
  return new Map(
    Object.entries(components).map(([name, component]) => [name.toLowerCase(), component]),
  )
}

export function MarkdownContent({ html, components = {}, className }: MarkdownContentProps) {
  const content = useMemo(() => {
    const registry = byTagName(components)
    const options: HTMLReactParserOptions = {
      replace(node) {
        if (!(node instanceof Element)) return undefined
        const component = registry.get(node.name)
        if (!component) return undefined
        return createElement(
          component,
          attributesToProps(node.attribs, node.name),
          domToReact(node.children as DOMNode[], options),
        )
      },
    }
    return parse(html, options)
  }, [html, components])
  return <div className={className}>{content}</div>
}
