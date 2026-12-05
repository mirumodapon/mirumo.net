import type { MarkdownIt } from 'markdown-it'

export const sourceLineAttribute = 'data-source-line'

export function sourceLines(md: MarkdownIt) {
  md.core.ruler.push('source_lines', (state) => {
    for (const token of state.tokens) {
      if (token.map && token.block && token.nesting !== -1 && token.type !== 'inline') {
        token.attrSet(sourceLineAttribute, String(token.map[0]))
      }
    }
  })
  const fence = md.renderer.rules.fence!
  md.renderer.rules.fence = (tokens, index, options, env, self) => {
    const html = fence(tokens, index, options, env, self)
    const line = tokens[index]!.attrGet(sourceLineAttribute)
    if (line === null || /^<pre\b[^>]*\sdata-source-line=/.test(html)) return html
    return html.replace(/^<pre\b/, `<pre ${sourceLineAttribute}="${line}"`)
  }
}
