import type { CtpAccent } from '@mirumo/catppuccin-ui'

export type Accent = CtpAccent

export type AppBadge = string | { label: string; color: Accent }

export type AppEntry = {
  name: string
  url: string
  description?: string
  icon?: string
  tags?: string[]
  badges?: AppBadge[]
  order?: number
}

export type ResolvedBadge = { label: string; color: Accent }

const presetBadgeColors: Record<string, Accent> = {
  NEW: 'green',
  BETA: 'peach',
  WIP: 'yellow',
  HOT: 'red',
  DEPRECATED: 'maroon',
}

export function resolveBadge(badge: AppBadge): ResolvedBadge {
  if (typeof badge !== 'string') return badge
  return { label: badge, color: presetBadgeColors[badge.toUpperCase()] ?? 'mauve' }
}

const normalize = (text: string) => text.normalize('NFKC').toLocaleLowerCase()

function haystack(app: AppEntry): string {
  return [
    app.name,
    app.description ?? '',
    app.url,
    ...(app.tags ?? []),
    ...(app.badges ?? []).map((badge) => resolveBadge(badge).label),
  ]
    .map(normalize)
    .join('\n')
}

export function matchesQuery(app: AppEntry, query: string): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true
  const text = haystack(app)
  return terms.every((term) => text.includes(term))
}

export function hasTags(app: AppEntry, tags: readonly string[]): boolean {
  return tags.every((tag) => app.tags?.includes(tag))
}

export type AppFilter = { query: string; tags: readonly string[] }

export function filterApps(apps: readonly AppEntry[], { query, tags }: AppFilter): AppEntry[] {
  return apps.filter((app) => matchesQuery(app, query) && hasTags(app, tags))
}

export type TagCount = { tag: string; count: number }

export function countTags(all: readonly AppEntry[], visible: readonly AppEntry[]): TagCount[] {
  const counts = new Map<string, number>()
  for (const app of all) for (const tag of app.tags ?? []) counts.set(tag, 0)
  for (const app of visible) for (const tag of app.tags ?? []) counts.set(tag, counts.get(tag)! + 1)
  return [...counts].map(([tag, count]) => ({ tag, count }))
}

export function sortApps<T extends AppEntry>(apps: readonly T[]): T[] {
  return [...apps].sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
}
