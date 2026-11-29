import type { AppFilter } from './apps'

export function readFilter(search: string): AppFilter {
  const params = new URLSearchParams(search)
  return { query: params.get('q') ?? '', tags: params.getAll('tag') }
}

export function writeFilter({ query, tags }: AppFilter): string {
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  for (const tag of tags) params.append('tag', tag)
  const search = params.toString()
  return search ? `?${search}` : ''
}
