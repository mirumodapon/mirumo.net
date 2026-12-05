import { CtpButton } from '@mirumo/catppuccin-ui'
import { useEffect, useId, useRef, useState } from 'react'
import { blockGroups, type BlockItem } from '../lib/blocks'
import { labels } from '../lib/labels'
import { layout } from '../lib/layout'

export type InsertMenuProps = {
  onInsert: (item: BlockItem) => void
}

export function InsertMenu({ onInsert }: InsertMenuProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const panel = useId()

  useEffect(() => {
    if (!open) return
    const close = (event: Event) => {
      if (
        event instanceof KeyboardEvent
          ? event.key === 'Escape'
          : !root.current?.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div ref={root} className={layout.menu}>
      <CtpButton
        prefix="square-plus"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen(!open)}
      >
        {labels.insert}
      </CtpButton>
      <div id={panel} hidden={!open} className={layout.menuPanel}>
        {blockGroups.map((group) => (
          <div key={group.label} role="group" aria-label={group.label}>
            <p className={layout.menuGroup}>{group.label}</p>
            {group.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={layout.menuItem}
                onClick={() => {
                  setOpen(false)
                  onInsert(item)
                }}
              >
                {item.label}
                <code className={layout.menuSyntax}>{item.syntax}</code>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
