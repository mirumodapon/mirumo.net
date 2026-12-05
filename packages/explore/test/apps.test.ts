import { describe, expect, it } from 'vitest'
import {
  countTags,
  filterApps,
  groupByCatalog,
  limitTags,
  matchesQuery,
  resolveBadge,
  sortApps,
  type AppEntry,
} from '../src/lib/apps'
import { readFilter, writeFilter } from '../src/lib/urlState'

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

describe('limitTags', () => {
  const tags = Array.from({ length: 12 }, (_, index) => ({ tag: `t${index}`, count: 1 }))

  it('keeps the first ten tags by default', () => {
    expect(limitTags(tags, []).map((entry) => entry.tag)).toEqual(
      tags.slice(0, 10).map((entry) => entry.tag),
    )
  })

  it('still shows a selected tag past the limit so it can be cleared', () => {
    expect(limitTags(tags, ['t11'], 2).map((entry) => entry.tag)).toEqual(['t0', 't1', 't11'])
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
  it('sorts by name by default, comparing numbers by value and ignoring case', () => {
    const names = ['b', 'App 10', 'a', 'App 2', 'B 1']
    const apps = names.map((name) => ({ name, url: '#' }))
    expect(sortApps(apps).map((app) => app.name)).toEqual(['a', 'App 2', 'App 10', 'b', 'B 1'])
  })

  const app = (name: string, order?: number) => ({ name, url: '#', order })
  const mixed = [
    app('d-none'),
    app('z-last', -1),
    app('y-second', 2),
    app('c-zero', 0),
    app('w-before-last', -2),
    app('x-first', 1),
    app('a-none'),
    app('b-second', 2),
  ]

  it('puts positive order first, then unordered apps, then negative order, then sorts ties by name', () => {
    expect(sortApps(mixed).map((item) => item.name)).toEqual([
      'x-first',
      'b-second',
      'y-second',
      'a-none',
      'c-zero',
      'd-none',
      'w-before-last',
      'z-last',
    ])
  })

  it('keeps ties in their written order with source', () => {
    expect(sortApps(mixed, 'source').map((item) => item.name)).toEqual([
      'x-first',
      'y-second',
      'b-second',
      'd-none',
      'c-zero',
      'a-none',
      'w-before-last',
      'z-last',
    ])
  })

  it('breaks ties with a custom compare function, still after order', () => {
    const byNameDescending = (x: { name: string }, y: { name: string }) =>
      y.name.localeCompare(x.name)
    expect(sortApps(mixed, byNameDescending).map((item) => item.name)).toEqual([
      'x-first',
      'y-second',
      'b-second',
      'd-none',
      'c-zero',
      'a-none',
      'w-before-last',
      'z-last',
    ])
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
