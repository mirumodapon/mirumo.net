import { CtpBadge, CtpButton, CtpIcon, CtpTag } from '@mirumo/catppuccin-ui'
import { MarkdownContent, type MarkdownComponents } from '@mirumo/markdown/react'
import type { ExploreLabels } from '../config'
import { resolveBadge, type ContentItem } from '../lib/apps'

export type ItemPageProps = {
  item: ContentItem
  labels: ExploreLabels
  components: MarkdownComponents
  onBack: () => void
  onTag: (tag: string) => void
}

export function ItemPage({ item, labels, components, onBack, onTag }: ItemPageProps) {
  const badges = (item.badges ?? []).map(resolveBadge)
  return (
    <article className="ctp:flex ctp:flex-col ctp:gap-6">
      <CtpButton
        variant="ghost"
        prefix="arrow-left"
        onClick={onBack}
        className="ctp:-ml-2 ctp:self-start"
      >
        {labels.back}
      </CtpButton>
      <header className="ctp:flex ctp:flex-wrap ctp:items-start ctp:gap-4 ctp:border-b ctp:border-surface0 ctp:pb-6">
        <span className="ctp:grid ctp:size-12 ctp:shrink-0 ctp:place-items-center ctp:rounded-xl ctp:bg-surface0 ctp:text-2xl ctp:text-mauve">
          <CtpIcon name={item.icon || 'file-text'} />
        </span>
        <div className="ctp:flex ctp:min-w-0 ctp:flex-1 ctp:flex-col ctp:gap-2">
          <div className="ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-2">
            <h2 className="ctp:text-2xl ctp:font-bold ctp:text-text">{item.name}</h2>
            {badges.map((badge) => (
              <CtpBadge key={badge.label} color={badge.color}>
                {badge.label}
              </CtpBadge>
            ))}
          </div>
          {item.description && <p className="ctp:text-subtext0">{item.description}</p>}
          {item.tags && item.tags.length > 0 && (
            <ul className="ctp:flex ctp:flex-wrap ctp:gap-1.5">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <CtpTag size="sm" label={tag} onClick={() => onTag(tag)} />
                </li>
              ))}
            </ul>
          )}
        </div>
        {item.url && (
          <a
            href={item.url}
            className="ctp:flex ctp:items-center ctp:gap-1.5 ctp:rounded-lg ctp:border ctp:border-surface1 ctp:px-3 ctp:py-1.5 ctp:text-sm ctp:text-subtext1 ctp:transition ctp:hover:border-mauve ctp:hover:text-text"
          >
            {labels.openLink}
            <CtpIcon name="arrow-up-right" className="ctp:text-[1rem]" />
          </a>
        )}
      </header>
      <MarkdownContent html={item.html} components={components} className="explore-markdown" />
    </article>
  )
}
