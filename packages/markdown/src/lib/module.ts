import path from 'node:path'
import type { RenderedMarkdown } from '../createMarkdown'
import { assetPattern } from './assets'

export type HtmlModule = {
  imports: string[]
  expression: string
}

const toPosix = (file: string) => file.split(path.sep).join('/')

function assetPath(file: string, asset: string): string {
  return toPosix(path.resolve(path.dirname(file), asset))
}

export function htmlModule(
  { html, assets }: RenderedMarkdown,
  file: string,
  prefix = 'asset',
): HtmlModule {
  const names = assets.map((_, index) => `${prefix}_${index}`)
  const imports = assets.map(
    (asset, index) => `import ${names[index]} from ${JSON.stringify(assetPath(file, asset))}`,
  )
  const expression = html
    .split(assetPattern)
    .map((part, index) => (index % 2 === 0 ? JSON.stringify(part) : names[Number(part)]!))
    .join(' + ')
  return { imports, expression }
}

export function staticHtml({ html, assets }: RenderedMarkdown, file: string, root: string): string {
  return html.replace(assetPattern, (_, index: string) => {
    const relative = toPosix(path.relative(root, assetPath(file, assets[Number(index)]!)))
    return relative.startsWith('.') ? relative : `./${relative}`
  })
}
