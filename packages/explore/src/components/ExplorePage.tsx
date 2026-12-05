import { CtpEmptyState, CtpSearchField, CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import { useEffect, useMemo, useState } from 'react'
import { resolveLabels, themeStorageKey, type ExploreConfig } from '../config'
import {
  countTags,
  limitTags,
  filterApps,
  groupByCatalog,
  hasContent,
  sortApps,
  type ContentEntry,
  type ExploreItem,
} from '../lib/apps'
import { defaultComponents } from '../lib/defaultComponents'
import { readFilter, writeFilter, type ExploreLocation } from '../lib/urlState'
import { AppCard } from './AppCard'
import { ItemPage } from './ItemPage'
import { TagFilter } from './TagFilter'

export type ExplorePageProps = {
  config: ExploreConfig
  content?: readonly ContentEntry[]
  initialFilter?: ExploreLocation
}

const historyKey = 'explore'

export function ExplorePage({
  config,
  content = [],
  initialFilter = { query: '', tags: [] },
}: ExplorePageProps) {
  const { title, subtitle } = config
  const labels = resolveLabels(config.labels)
  const components = useMemo(
    () => ({ ...defaultComponents, ...config.components }),
    [config.components],
  )
  const items = useMemo(
    () => sortApps<ExploreItem>([...config.apps, ...content], config.sort),
    [config.apps, content, config.sort],
  )
  const [query, setQuery] = useState(initialFilter.query)
  const [tags, setTags] = useState<readonly string[]>(initialFilter.tags)
  const [slug, setSlug] = useState(initialFilter.item)
  const [theme, setTheme] = useThemeMode(themeStorageKey)

  const selected = useMemo(
    () => items.filter(hasContent).find((item) => item.slug === slug),
    [items, slug],
  )
  const visible = useMemo(() => filterApps(items, { query, tags }), [items, query, tags])
  const tagCounts = useMemo(
    () => limitTags(countTags(items, visible), tags, config.tagLimit),
    [items, visible, tags, config.tagLimit],
  )
  const sections = useMemo(() => groupByCatalog(visible), [visible])

  useEffect(() => {
    const search = writeFilter({ query, tags, item: selected?.slug })
    const url = `${window.location.pathname}${search}${window.location.hash}`
    window.history.replaceState(window.history.state, '', url)
  }, [query, tags, selected])

  useEffect(() => {
    const base = config.documentTitle ?? title
    document.title = selected ? `${selected.name} · ${base}` : base
  }, [config.documentTitle, title, selected])

  useEffect(() => {
    const onPopState = () => {
      const location = readFilter(window.location.search)
      setQuery(location.query)
      setTags(location.tags)
      setSlug(location.item)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const go = (next: ExploreLocation) => {
    const url = `${window.location.pathname}${writeFilter(next)}`
    window.history.pushState({ [historyKey]: true }, '', url)
    setQuery(next.query)
    setTags(next.tags)
    setSlug(next.item)
    window.scrollTo(0, 0)
  }

  const back = () => {
    if (window.history.state?.[historyKey]) window.history.back()
    else go({ query, tags })
  }

  const toggleTag = (tag: string) =>
    setTags((current) =>
      current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag],
    )

  return (
    <div className="ctp:min-h-dvh ctp:bg-base ctp:font-sans ctp:text-text ctp:antialiased ctp:selection:bg-mauve/30">
      <main className="ctp:mx-auto ctp:flex ctp:max-w-5xl ctp:flex-col ctp:gap-6 ctp:px-4 ctp:py-10 ctp:sm:px-6">
        <header className="ctp:flex ctp:items-center ctp:justify-between ctp:gap-4">
          <div>
            <h1 className="ctp:text-2xl ctp:font-bold ctp:text-text">{title}</h1>
            {subtitle && <p className="ctp:text-sm ctp:text-subtext0">{subtitle}</p>}
          </div>
          <CtpThemeToggle mode={theme} onChange={setTheme} labels={labels.theme} />
        </header>

        {selected ? (
          <ItemPage
            item={selected}
            labels={labels}
            components={components}
            onBack={back}
            onTag={(tag) => go({ query: '', tags: [tag] })}
          />
        ) : (
          <>
            <CtpSearchField
              value={query}
              onChange={setQuery}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchLabel}
              suffix={`${visible.length} / ${items.length}`}
            />

            <TagFilter
              tags={tagCounts}
              selected={tags}
              onToggle={toggleTag}
              onClear={() => setTags([])}
              label={labels.tags}
              clearLabel={labels.clearTags}
            />

            {visible.length > 0 ? (
              <div className="ctp:flex ctp:flex-col ctp:gap-10">
                {sections.map((section) => (
                  <section key={section.catalog ?? ''} className="ctp:flex ctp:flex-col ctp:gap-4">
                    {section.catalog && (
                      <h2 className="ctp:flex ctp:items-baseline ctp:gap-2 ctp:text-lg ctp:font-bold ctp:text-text">
                        {section.catalog}
                        <span className="ctp:text-sm ctp:font-normal ctp:text-overlay1">
                          {section.items.length}
                        </span>
                      </h2>
                    )}
                    <ul className="ctp:grid ctp:grid-cols-1 ctp:gap-4 ctp:sm:grid-cols-2 ctp:lg:grid-cols-3">
                      {section.items.map((app) => (
                        <AppCard
                          key={app.slug ?? `${app.name}-${app.url}`}
                          app={app}
                          itemHref={(item) => writeFilter({ query, tags, item })}
                          selectedTags={tags}
                          onToggleTag={toggleTag}
                          onOpen={(item) => go({ query, tags, item })}
                        />
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <CtpEmptyState>{labels.empty}</CtpEmptyState>
            )}
          </>
        )}
      </main>
    </div>
  )
}
