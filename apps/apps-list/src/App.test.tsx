import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import apps from '../apps.config'
import { App } from './App'

describe('App', () => {
  it('lists every configured app with its badges and tags', () => {
    const html = renderToStaticMarkup(<App apps={apps} />)
    for (const app of apps) expect(html).toContain(app.name)
    expect(html).toContain('BETA')
    expect(html).toContain('#工具')
    expect(html).toContain(`${apps.length} / ${apps.length}`)
  })

  it('starts from the initial filter', () => {
    const html = renderToStaticMarkup(
      <App apps={apps} initialFilter={{ query: 'avalon', tags: [] }} />,
    )
    expect(html).toContain('Avalon')
    expect(html).not.toContain('Travel Billing')
    expect(html).toContain(`1 / ${apps.length}`)
  })

  it('says so when nothing matches', () => {
    const html = renderToStaticMarkup(
      <App apps={apps} initialFilter={{ query: 'zzz', tags: [] }} />,
    )
    expect(html).toContain('找不到符合的 app')
  })
})
