import { describe, expect, it } from 'vitest'
import {
  countTags,
  filterApps,
  groupByCatalog,
  matchesQuery,
  resolveBadge,
  sortApps,
  type AppEntry,
} from './apps'
import { readFilter, writeFilter } from './urlState'

const blog: AppEntry = {
  name: 'Blog',
  url: 'https://blog.mirumo.net',
  description: '技術筆記',
  tags: ['寫作'],
}
const billing: AppEntry = {
  name: 'Travel Billing',
  url: 'https://billing.mirumo.net',
  tags: ['工具', '旅行'],
  badges: ['BETA'],
}
const avalon: AppEntry = {
  name: 'Avalon',
  url: 'https://avalon.mirumo.net',
  tags: ['工具', '遊戲'],
  badges: [{ label: 'HOT', color: 'pink' }],
}
const apps = [blog, billing, avalon]

describe('matchesQuery', () => {
  it('matches every app when the query is blank', () => {
    expect(apps.every((app) => matchesQuery(app, '   '))).toBe(true)
  })

  it('matches name, description, tags and badges case-insensitively', () => {
    expect(matchesQuery(billing, 'travel')).toBe(true)
    expect(matchesQuery(blog, '筆記')).toBe(true)
    expect(matchesQuery(avalon, '遊戲')).toBe(true)
    expect(matchesQuery(billing, 'beta')).toBe(true)
  })

  it('needs every space-separated term to match', () => {
    expect(matchesQuery(billing, 'travel 工具')).toBe(true)
    expect(matchesQuery(billing, 'travel 遊戲')).toBe(false)
  })
})

describe('filterApps', () => {
  it('keeps apps that carry all selected tags', () => {
    expect(filterApps(apps, { query: '', tags: ['工具'] })).toEqual([billing, avalon])
    expect(filterApps(apps, { query: '', tags: ['工具', '遊戲'] })).toEqual([avalon])
  })

  it('combines the query and the tags', () => {
    expect(filterApps(apps, { query: 'travel', tags: ['遊戲'] })).toEqual([])
  })
})

describe('countTags', () => {
  it('lists every tag in first-seen order with its count among visible apps', () => {
    expect(countTags(apps, [billing])).toEqual([
      { tag: '寫作', count: 0 },
      { tag: '工具', count: 1 },
      { tag: '旅行', count: 1 },
      { tag: '遊戲', count: 0 },
    ])
  })
})

describe('resolveBadge', () => {
  it('colors known labels and falls back to mauve', () => {
    expect(resolveBadge('new')).toEqual({ label: 'new', color: 'green' })
    expect(resolveBadge('BETA')).toEqual({ label: 'BETA', color: 'peach' })
    expect(resolveBadge('v2')).toEqual({ label: 'v2', color: 'mauve' })
    expect(resolveBadge({ label: 'HOT', color: 'pink' })).toEqual({ label: 'HOT', color: 'pink' })
  })
})

describe('url state', () => {
  it('round-trips the query and tags', () => {
    const search = writeFilter({ query: 'a b', tags: ['工具', '遊戲'] })
    expect(readFilter(search)).toEqual({ query: 'a b', tags: ['工具', '遊戲'] })
  })

  it('round-trips the open item', () => {
    const search = writeFilter({ query: '', tags: ['a'], item: 'guide' })
    expect(search).toBe('?tag=a&item=guide')
    expect(readFilter(search)).toEqual({ query: '', tags: ['a'], item: 'guide' })
  })

  it('writes nothing for an empty filter', () => {
    expect(writeFilter({ query: '', tags: [] })).toBe('')
  })
})

describe('sortApps', () => {
  it('puts lower order first and keeps unordered apps after them in their own order', () => {
    const a = { name: 'a', url: '#' }
    const b = { name: 'b', url: '#', order: 2 }
    const c = { name: 'c', url: '#' }
    const d = { name: 'd', url: '#', order: -1 }
    const e = { name: 'e', url: '#', order: 2 }
    expect(sortApps([a, b, c, d, e]).map((app) => app.name)).toEqual(['d', 'b', 'e', 'a', 'c'])
  })
})

describe('groupByCatalog', () => {
  it('puts items without a catalog first, then one section per catalog in the order they first appear', () => {
    const a = { name: 'a', url: '#', catalog: '工具' }
    const b = { name: 'b', url: '#' }
    const c = { name: 'c', url: '#', catalog: '遊戲' }
    const d = { name: 'd', url: '#', catalog: '工具' }
    const e = { name: 'e', url: '#', catalog: '' }
    expect(groupByCatalog([a, b, c, d, e])).toEqual([
      { items: [b, e] },
      { catalog: '工具', items: [a, d] },
      { catalog: '遊戲', items: [c] },
    ])
  })

  it('finds an item by its catalog', () => {
    expect(matchesQuery({ name: 'x', url: '#', catalog: 'Games' }, 'games')).toBe(true)
  })
})
