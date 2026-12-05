import { CtpButton, CtpIcon, CtpIconButton, CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { useThemeMode } from '@mirumo/feat-ui'
import { clsx } from 'clsx'
import { useRef, type ChangeEvent } from 'react'
import type { BlockItem } from '../lib/blocks'
import { markdownAccept } from '../lib/file'
import { labels } from '../lib/labels'
import { layout } from '../lib/layout'
import { viewIcons, type View } from '../lib/views'
import { InsertMenu } from './InsertMenu'

export type ToolbarProps = {
  name: string
  onNameChange: (name: string) => void
  onOpen: (file: File) => void
  onDownload: () => void
  onInsert: (item: BlockItem) => void
  onHelp: () => void
  view: View
  views: readonly View[]
  onViewChange: (view: View) => void
}

export function Toolbar({
  name,
  onNameChange,
  onOpen,
  onDownload,
  onInsert,
  onHelp,
  view,
  views,
  onViewChange,
}: ToolbarProps) {
  const [theme, setTheme] = useThemeMode('mkedit:theme')
  const input = useRef<HTMLInputElement>(null)
  const open = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onOpen(file)
    event.target.value = ''
  }
  return (
    <header className={layout.toolbar}>
      <span className={layout.brand}>
        <CtpIcon name="markdown" className="ctp:text-[1.25rem]" />
        MKEDIT
      </span>
      <input
        aria-label={labels.name}
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        spellCheck={false}
        className={layout.name}
      />
      <CtpButton prefix="folder-open" onClick={() => input.current?.click()}>
        {labels.open}
      </CtpButton>
      <input ref={input} type="file" accept={markdownAccept} hidden onChange={open} />
      <CtpButton prefix="download" onClick={onDownload}>
        {labels.download}
      </CtpButton>
      <InsertMenu onInsert={onInsert} />
      <span className={layout.spacer} />
      <div role="group" aria-label={labels.view} className={layout.views}>
        {views.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === view}
            onClick={() => onViewChange(option)}
            className={clsx(layout.view, option === view && layout.viewActive)}
          >
            <CtpIcon name={viewIcons[option]} className="ctp:text-[1rem]" />
            {labels.views[option]}
          </button>
        ))}
      </div>
      <CtpIconButton icon="help" label={labels.helpButton} tooltipSide="bottom" onClick={onHelp} />
      <CtpThemeToggle
        mode={theme}
        onChange={setTheme}
        labels={labels.theme}
        iconOnly
        tooltipSide="bottom"
      />
    </header>
  )
}
