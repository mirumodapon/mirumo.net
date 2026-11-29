import { container } from '@mdit/plugin-container'
import type { MarkdownIt } from 'markdown-it'

export const hackmdAlerts = ['success', 'info', 'warning', 'danger'] as const

const openState = /^\{\s*state\s*=\s*"?open"?\s*\}\s*/

export function hackmd(md: MarkdownIt) {
  for (const name of hackmdAlerts) {
    md.use(container, {
      name,
      openRenderer: (tokens, index) => {
        const title = tokens[index]!.info.trim().slice(name.length).trim()
        const heading = title
          ? `<p class="hackmd-alert-title">${md.utils.escapeHtml(title)}</p>\n`
          : ''
        return `<div class="hackmd-alert hackmd-alert-${name}">\n${heading}`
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
      return `<details class="hackmd-spoiler"${open ? ' open' : ''}><summary>${md.utils.escapeHtml(title || 'spoiler')}</summary>\n`
    },
    closeRenderer: () => '</details>\n',
  })
}
