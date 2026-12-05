import { describe, expect, it } from 'vitest'
import { basicSyntax, extendedSyntax, renderedExamples, shortcutGroups } from '../../src/lib/help'
import { formatShortcuts } from '../../src/lib/keymap'
import { getRenderer } from '../../src/lib/preview'

const all = [...basicSyntax, ...extendedSyntax]

describe('help content', () => {
  it('has unique example ids', () => {
    expect(new Set(all.map((example) => example.id)).size).toBe(all.length)
  })
  it('lists every format shortcut the editor binds', () => {
    const listed = shortcutGroups.flatMap((group) => group.items.map((item) => item.key))
    for (const { key } of formatShortcuts) expect(listed).toContain(key)
  })
  it('renders each extended example with the site syntax it describes', async () => {
    const renderer = await getRenderer()
    const html = async (id: string) =>
      (await renderer.render(renderedExamples.find((example) => example.id === id)!.syntax)).html
    expect(await html('subsup')).toContain('<sub>2</sub>')
    expect(await html('insmark')).toContain('<mark>')
    expect(await html('alert')).toContain('markdown-alert-tip')
    expect(await html('container')).toContain('markdown-container-info')
    expect(await html('spoiler')).toContain('<details')
    expect(await html('autolink')).toContain('<a href="https://mirumo.net"')
    expect(await html('component')).toContain('<CtpBadge')
    expect(await html('fence')).toContain('class="shiki')
  })
})
