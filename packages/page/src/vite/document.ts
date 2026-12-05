import { readFile } from 'node:fs/promises'
import { htmlModule, parseFrontmatter, staticHtml, type MarkdownRenderer } from '@mirumo/markdown'
import type { PageConfig } from '../config'
import type { PageMeta } from '../lib/document'
import { layout } from '../lib/layout'
import { fail, toPageMeta } from '../lib/meta'
import { metaAttribute, resolvePage, type ResolvedPage } from '../lib/resolve'

export { toPageMeta }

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
