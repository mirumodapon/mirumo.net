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
  catalog?: string
}

export type ExploreItem = Omit<AppEntry, 'url'> & {
  url?: string
  slug?: string
  html?: string
}

export type ContentEntry = ExploreItem & { slug: string }

export type ContentItem = ContentEntry & { html: string }

export function hasContent(item: ExploreItem): item is ContentItem {
  return item.slug !== undefined && item.html !== undefined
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

function haystack(app: ExploreItem): string {
  return [
    app.name,
    app.description ?? '',
    app.url ?? '',
    app.catalog ?? '',
    ...(app.tags ?? []),
    ...(app.badges ?? []).map((badge) => resolveBadge(badge).label),
  ]
    .map(normalize)
    .join('\n')
}

export function matchesQuery(app: ExploreItem, query: string): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return true
  const text = haystack(app)
  return terms.every((term) => text.includes(term))
}

export function hasTags(app: ExploreItem, tags: readonly string[]): boolean {
  return tags.every((tag) => app.tags?.includes(tag))
}

export type AppFilter = { query: string; tags: readonly string[] }

export function filterApps<T extends ExploreItem>(
  apps: readonly T[],
  { query, tags }: AppFilter,
): T[] {
  return apps.filter((app) => matchesQuery(app, query) && hasTags(app, tags))
}

export type TagCount = { tag: string; count: number }

export function countTags(
  all: readonly ExploreItem[],
  visible: readonly ExploreItem[],
): TagCount[] {
  const counts = new Map<string, number>()
  for (const app of all) for (const tag of app.tags ?? []) counts.set(tag, 0)
  for (const app of visible) for (const tag of app.tags ?? []) counts.set(tag, counts.get(tag)! + 1)
  return [...counts].map(([tag, count]) => ({ tag, count }))
}

export const defaultTagLimit = 10

export function limitTags(
  tags: readonly TagCount[],
  selected: readonly string[],
  limit = defaultTagLimit,
): TagCount[] {
  return tags.filter((entry, index) => index < limit || selected.includes(entry.tag))
}

export type ExploreCompare<T extends ExploreItem = ExploreItem> = (a: T, b: T) => number

export type ExploreSort<T extends ExploreItem = ExploreItem> = 'name' | 'source' | ExploreCompare<T>

const nameCollator = new Intl.Collator('zh-Hant', { numeric: true, sensitivity: 'base' })

export const compareByName: ExploreCompare = (a, b) => nameCollator.compare(a.name, b.name)

function orderRank(order: number | undefined): number {
  if (!order) return 1
  return order > 0 ? 0 : 2
}

export const compareByOrder: ExploreCompare = (a, b) =>
  orderRank(a.order) - orderRank(b.order) || (a.order ?? 0) - (b.order ?? 0)

export function sortApps<T extends ExploreItem>(
  apps: readonly T[],
  sort: ExploreSort<T> = 'name',
): T[] {
  const tieBreak: ExploreCompare<T> =
    sort === 'name' ? compareByName : sort === 'source' ? () => 0 : sort
  return [...apps].sort((a, b) => compareByOrder(a, b) || tieBreak(a, b))
}

export type CatalogSection<T extends ExploreItem> = { catalog?: string; items: T[] }

export function groupByCatalog<T extends ExploreItem>(items: readonly T[]): CatalogSection<T>[] {
  const sections = new Map<string | undefined, T[]>()
  for (const item of items) {
    const key = item.catalog || undefined
    const section = sections.get(key)
    if (section) section.push(item)
    else sections.set(key, [item])
  }
  const uncatalogued = sections.get(undefined)
  sections.delete(undefined)
  return [
    ...(uncatalogued ? [{ items: uncatalogued }] : []),
    ...[...sections].map(([catalog, sectionItems]) => ({ catalog, items: sectionItems })),
  ]
}
