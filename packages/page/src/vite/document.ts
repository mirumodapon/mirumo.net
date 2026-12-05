import { readFile } from 'node:fs/promises'
import { htmlModule, parseFrontmatter, staticHtml, type MarkdownRenderer } from '@mirumo/markdown'
import type { PageConfig, PageMetaTags } from '../config'
import type { PageMeta } from '../lib/document'
import { layout } from '../lib/layout'
import { metaAttribute, resolvePage, type ResolvedPage } from '../lib/resolve'

function fail(file: string, message: string): never {
  throw new Error(`[page] ${file}: ${message}`)
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isScalar = (value: unknown) =>
  typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'

function textMap(file: string, key: string, value: unknown, fields: readonly string[]) {
  if (!isRecord(value)) fail(file, `\`${key}\` must be a map`)
  for (const [name, item] of Object.entries(value)) {
    if (!fields.includes(name)) fail(file, `\`${key}.${name}\` is not a known field`)
    if (typeof item !== 'string') fail(file, `\`${key}.${name}\` must be a string`)
  }
  return value as Record<string, string>
}

function metaTags(file: string, value: unknown): PageMetaTags {
  if (!isRecord(value)) fail(file, '`meta` must be a map')
  const tags: PageMetaTags = {}
  for (const [name, item] of Object.entries(value)) {
    if (item === null) tags[name] = null
    else if (isScalar(item)) tags[name] = String(item)
    else if (Array.isArray(item) && item.every(isScalar)) tags[name] = item.map(String)
    else fail(file, `\`meta.${name}\` must be text, a list of text, or null`)
  }
  return tags
}

export function toPageMeta(file: string, data: Record<string, unknown>): PageMeta {
  const text = (key: string) => {
    const value = data[key]
    if (value === undefined || value === null) return undefined
    if (typeof value !== 'string') fail(file, `\`${key}\` must be a string`)
    return value
  }
  const title = text('title')
  if (!title) fail(file, '`title` is required')
  const meta: PageMeta = { title }
  for (const key of ['description', 'documentTitle', 'lang'] as const) {
    const value = text(key)
    if (value !== undefined) meta[key] = value
  }
  if (data.meta != null) meta.meta = metaTags(file, data.meta)
  if (data.back === false) meta.back = false
  else if (data.back != null) meta.back = textMap(file, 'back', data.back, ['href', 'label'])
  if (data.labels != null) {
    if (!isRecord(data.labels)) fail(file, '`labels` must be a map')
    const { theme, ...rest } = data.labels
    const unknown = Object.keys(rest)[0]
    if (unknown) fail(file, `\`labels.${unknown}\` is not a known field`)
    meta.labels =
      theme == null
        ? {}
        : { theme: textMap(file, 'labels.theme', theme, ['system', 'light', 'dark']) }
  }
  return meta
}

export type LoadedPage = {
  meta: PageMeta
  module: string
  html: string
}

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  )

export async function loadPage(
  file: string,
  htmlDir: string,
  renderer: MarkdownRenderer,
  config: PageConfig = {},
): Promise<LoadedPage> {
  const { data, content } = parseFrontmatter(await readFile(file, 'utf8'))
  const meta = toPageMeta(file, data)
  const resolved = resolvePage(config, meta)
  if (meta.back && !resolved.back) {
    fail(file, '`back` needs both `href` and `label`, here or in the page config')
  }
  const rendered = await renderer.render(content)
  const { imports, expression } = htmlModule(rendered, file)
  const module = [
    ...imports,
    `export default { ...${JSON.stringify(meta)}, html: ${expression} }`,
    '',
  ].join('\n')
  return { meta, module, html: pageHtml(meta, resolved, staticHtml(rendered, file, htmlDir)) }
}

export function pageHtml(page: PageMeta, resolved: ResolvedPage, content: string): string {
  const head = [
    `<title>${escapeHtml(resolved.documentTitle)}</title>`,
    ...resolved.meta.map(
      ([name, value]) =>
        `<meta ${metaAttribute(name)}="${escapeHtml(name)}" content="${escapeHtml(value)}" />`,
    ),
  ]
  const description = page.description
    ? `<p class="${layout.description}">${escapeHtml(page.description)}</p>`
    : ''
  const back = resolved.back
    ? `<a href="${escapeHtml(resolved.back.href)}" class="${layout.back}"><i class="ti ti-arrow-left ${layout.backIcon}" aria-hidden="true"></i>${escapeHtml(resolved.back.label)}</a>`
    : ''
  return `<!doctype html>
<html lang="${escapeHtml(resolved.lang)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    ${head.join('\n    ')}
  </head>
  <body>
    <div id="root"><div class="${layout.shell}"><main class="${layout.main}"><header class="${layout.header}"><div class="${layout.heading}"><h1 class="${layout.title}">${escapeHtml(page.title)}</h1>${description}</div>${back}</header><div class="${layout.content}">${content}</div></main></div></div>
  </body>
</html>
`
}
