import { CtpButton, CtpTag } from '@mirumo/catppuccin-ui'
import type { TagCount } from '../lib/apps'

export type TagFilterProps = {
  tags: TagCount[]
  selected: readonly string[]
  onToggle: (tag: string) => void
  onClear: () => void
  label: string
  clearLabel: string
}

export function TagFilter({
  tags,
  selected,
  onToggle,
  onClear,
  label,
  clearLabel,
}: TagFilterProps) {
  if (tags.length === 0) return null
  return (
    <div
      className="ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-2"
      role="group"
      aria-label={label}
    >
      {tags.map(({ tag, count }) => {
        const active = selected.includes(tag)
        return (
          <CtpTag
            key={tag}
            label={tag}
            count={count}
            selected={active}
            disabled={!active && count === 0}
            onClick={() => onToggle(tag)}
          />
        )
      })}
      {selected.length > 0 && (
        <CtpButton variant="danger" prefix="x" onClick={onClear}>
          {clearLabel}
        </CtpButton>
      )}
    </div>
  )
}
