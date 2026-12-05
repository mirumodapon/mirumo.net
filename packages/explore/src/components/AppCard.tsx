import { CtpBadge, CtpCard, CtpTag } from '@mirumo/catppuccin-ui'
import type { MouseEvent } from 'react'
import { hasContent, resolveBadge, type ExploreItem } from '../lib/apps'

export type AppCardProps = {
  app: ExploreItem
  itemHref: (slug: string) => string
  selectedTags: readonly string[]
  onToggleTag: (tag: string) => void
  onOpen: (slug: string) => void
}

function isPlainClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function AppCard({ app, itemHref, selectedTags, onToggleTag, onOpen }: AppCardProps) {
  const badges = (app.badges ?? []).map(resolveBadge)
  const content = hasContent(app)
  const href = content ? itemHref(app.slug) : app.url
  return (
    <li>
      <CtpCard
        title={app.name}
        href={href}
        linkProps={
          content
            ? {
                onClick: (event) => {
                  if (!isPlainClick(event)) return
                  event.preventDefault()
                  onOpen(app.slug)
                },
              }
            : undefined
        }
        icon={app.icon || (content ? 'file-text' : 'app-window')}
        description={app.description}
        className="ctp:h-full"
        badges={badges.map((badge) => (
          <CtpBadge key={badge.label} color={badge.color}>
            {badge.label}
          </CtpBadge>
        ))}
      >
        {app.tags && app.tags.length > 0 && (
          <ul className="ctp:flex ctp:flex-wrap ctp:gap-1.5">
            {app.tags.map((tag) => (
              <li key={tag}>
                <CtpTag
                  size="sm"
                  label={tag}
                  selected={selectedTags.includes(tag)}
                  onClick={() => onToggleTag(tag)}
                />
              </li>
            ))}
          </ul>
        )}
      </CtpCard>
    </li>
  )
}
