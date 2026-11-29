import { CtpButton, CtpTag } from '@mirumo/catppuccin-ui'
import type { TagCount } from './apps'

export type TagFilterProps = {
  tags: TagCount[]
  selected: readonly string[]
  onToggle: (tag: string) => void
  onClear: () => void
}

export function TagFilter({ tags, selected, onToggle, onClear }: TagFilterProps) {
  if (tags.length === 0) return null
  return (
    <div
      className="ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-2"
      role="group"
      aria-label="標籤"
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
          清除標籤
        </CtpButton>
      )}
    </div>
  )
}
