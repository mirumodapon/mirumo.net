import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { defineExplore } from './config'
import { ExplorePage } from './ExplorePage'

const config = defineExplore({
  title: 'Apps',
  subtitle: 'Mirumo 的應用',
  apps: [
    { name: 'Blog', url: 'https://blog.test', tags: ['寫作'] },
    { name: 'Travel Billing', url: 'https://billing.test', tags: ['工具'], badges: ['BETA'] },
    { name: 'Avalon', url: 'https://avalon.test', tags: ['工具', '遊戲'] },
  ],
})
const total = config.apps.length

describe('ExplorePage', () => {
  it('shows the title and lists every app with its badges and tags', () => {
    const html = renderToStaticMarkup(<ExplorePage config={config} />)
    expect(html).toContain('>Apps</h1>')
    expect(html).toContain('Mirumo 的應用')
    for (const app of config.apps) expect(html).toContain(app.name)
    expect(html).toContain('BETA')
    expect(html).toContain('#工具')
    expect(html).toContain(`${total} / ${total}`)
  })

  it('starts from the initial filter', () => {
    const html = renderToStaticMarkup(
      <ExplorePage config={config} initialFilter={{ query: 'avalon', tags: [] }} />,
    )
    expect(html).toContain('Avalon')
    expect(html).not.toContain('Travel Billing')
    expect(html).toContain(`1 / ${total}`)
  })

  it('says so when nothing matches', () => {
    const html = renderToStaticMarkup(
      <ExplorePage config={config} initialFilter={{ query: 'zzz', tags: [] }} />,
    )
    expect(html).toContain('找不到符合的項目')
  })

  it('uses the labels from the config', () => {
    const html = renderToStaticMarkup(
      <ExplorePage
        config={{ ...config, labels: { empty: 'Nothing here', theme: { system: 'System' } } }}
        initialFilter={{ query: 'zzz', tags: [] }}
      />,
    )
    expect(html).toContain('Nothing here')
    expect(html).toContain('System')
  })
})
