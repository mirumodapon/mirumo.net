import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ExplorePage } from '../src/components/ExplorePage'
import { defineExplore } from '../src/config'
import type { ContentItem } from '../src/lib/apps'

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

  const guide: ContentItem = {
    slug: 'guide',
    name: 'Guide',
    description: '使用說明',
    tags: ['文件'],
    order: 1,
    url: 'https://guide.test',
    html: '<h2>Start</h2><p><CtpBadge color="green">NEW</CtpBadge></p>',
  }

  it('sorts by name unless the config picks another order', () => {
    const byName = renderToStaticMarkup(<ExplorePage config={config} />)
    expect(byName.indexOf('Avalon')).toBeLessThan(byName.indexOf('Blog'))
    expect(byName.indexOf('Blog')).toBeLessThan(byName.indexOf('Travel Billing'))
    const asWritten = renderToStaticMarkup(<ExplorePage config={{ ...config, sort: 'source' }} />)
    expect(asWritten.indexOf('Blog')).toBeLessThan(asWritten.indexOf('Avalon'))
  })

  it('lets order win over the sort option', () => {
    const apps = config.apps.map((item) =>
      item.name === 'Travel Billing' ? { ...item, order: 1 } : item,
    )
    const html = renderToStaticMarkup(<ExplorePage config={{ ...config, apps }} />)
    expect(html.indexOf('Travel Billing')).toBeLessThan(html.indexOf('Avalon'))
  })

  it('lists markdown items in order and links them to their page', () => {
    const html = renderToStaticMarkup(<ExplorePage config={config} content={[guide]} />)
    expect(html.indexOf('Guide')).toBeLessThan(html.indexOf('Blog'))
    expect(html).toContain('href="?item=guide"')
    expect(html).toContain(`${total + 1} / ${total + 1}`)
  })

  it('shows the rendered markdown when an item is open', () => {
    const html = renderToStaticMarkup(
      <ExplorePage
        config={config}
        content={[guide]}
        initialFilter={{ query: '', tags: [], item: 'guide' }}
      />,
    )
    expect(html).toContain('返回列表')
    expect(html).toContain('<div class="explore-markdown"><h2>Start</h2>')
    expect(html).toMatch(/<span class="[^"]*ctp:rounded-md[^"]*"[^>]*>NEW<\/span>/)
    expect(html).toContain('href="https://guide.test"')
    expect(html).not.toContain('Travel Billing')
  })

  it('falls back to the list for an unknown item', () => {
    const html = renderToStaticMarkup(
      <ExplorePage config={config} initialFilter={{ query: '', tags: [], item: 'nope' }} />,
    )
    expect(html).toContain('Travel Billing')
  })

  it('puts items of the same catalog in one titled section', () => {
    const html = renderToStaticMarkup(
      <ExplorePage
        config={{
          ...config,
          apps: [
            { name: 'A', url: '#a', catalog: '工具' },
            { name: 'B', url: '#b' },
            { name: 'C', url: '#c', catalog: '工具' },
          ],
        }}
      />,
    )
    expect(html.match(/<section/g)).toHaveLength(2)
    expect(html).toMatch(/<h2[^>]*>工具<span[^>]*>2<\/span><\/h2>/)
    expect(html.indexOf('>B<')).toBeLessThan(html.indexOf('>工具<'))
    expect(html.indexOf('>A<')).toBeLessThan(html.indexOf('>C<'))
  })

  it('hides sections left empty by the filter', () => {
    const html = renderToStaticMarkup(
      <ExplorePage
        config={{
          ...config,
          apps: [
            { name: 'Alpha', url: '#a', catalog: '工具' },
            { name: 'Beta', url: '#b', catalog: '遊戲' },
          ],
        }}
        initialFilter={{ query: 'alpha', tags: [] }}
      />,
    )
    expect(html).toContain('工具')
    expect(html).not.toContain('遊戲')
  })

  it('links a markdown item without a body straight to its url', () => {
    const link = { slug: 'link', name: 'Link', url: 'https://link.test' }
    const html = renderToStaticMarkup(<ExplorePage config={config} content={[link]} />)
    expect(html).toContain('href="https://link.test"')
    expect(html).not.toContain('?item=link')
  })

  it('shows a markdown item without a body or url as a card without a link', () => {
    const plain = { slug: 'plain', name: 'Plain' }
    const html = renderToStaticMarkup(<ExplorePage config={config} content={[plain]} />)
    expect(html).toMatch(/<span [^>]*class="[^"]*ctp:font-bold[^"]*">Plain<\/span>/)
    expect(html).not.toMatch(/<a [^>]*>Plain<\/a>/)
  })
})
