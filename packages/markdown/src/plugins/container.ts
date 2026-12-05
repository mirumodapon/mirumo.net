import { container } from '@mdit/plugin-container'
import type { MarkdownIt } from 'markdown-it'

export const containerAlerts = ['success', 'info', 'warning', 'danger'] as const

const openState = /^\{\s*state\s*=\s*"?open"?\s*\}\s*/

export function containers(md: MarkdownIt) {
  for (const name of containerAlerts) {
    md.use(container, {
      name,
      openRenderer: (tokens, index) => {
        const title = tokens[index]!.info.trim().slice(name.length).trim()
        const heading = title
          ? `<p class="markdown-container-title">${md.utils.escapeHtml(title)}</p>\n`
          : ''
        return `<div class="markdown-container markdown-container-${name}">\n${heading}`
      },
      closeRenderer: () => '</div>\n',
    })
  }
  md.use(container, {
    name: 'spoiler',
    openRenderer: (tokens, index) => {
      let title = tokens[index]!.info.trim().slice('spoiler'.length).trim()
      const open = openState.test(title)
      title = title.replace(openState, '')
      return `<details class="markdown-container-spoiler"${open ? ' open' : ''}><summary>${md.utils.escapeHtml(title || 'spoiler')}</summary>\n`
    },
    closeRenderer: () => '</details>\n',
  })
}
