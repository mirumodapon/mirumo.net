import type { AppFilter } from './apps'

export type ExploreLocation = AppFilter & { item?: string }

export function readFilter(search: string): ExploreLocation {
  const params = new URLSearchParams(search)
  const item = params.get('item') || undefined
  return { query: params.get('q') ?? '', tags: params.getAll('tag'), ...(item ? { item } : {}) }
}

export function writeFilter({ query, tags, item }: ExploreLocation): string {
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  for (const tag of tags) params.append('tag', tag)
  if (item) params.set('item', item)
  const search = params.toString()
  return search ? `?${search}` : ''
}
