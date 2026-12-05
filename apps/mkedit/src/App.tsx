import { useEffect, useState } from 'react'
import { Editor } from './components/Editor'
import { Preview } from './components/Preview'
import { Toolbar } from './components/Toolbar'
import { useDraft } from './hooks/useDraft'
import { useMediaQuery } from './hooks/useMediaQuery'
import { usePreview } from './hooks/usePreview'
import { downloadMarkdown, readMarkdownFile } from './lib/file'
import { labels } from './lib/labels'
import { layout } from './lib/layout'
import { availableViews, effectiveView, readView, viewKey, type View } from './lib/views'

function storedView(): View {
  try {
    return readView(typeof localStorage === 'undefined' ? null : localStorage.getItem(viewKey))
  } catch {
    return 'split'
  }
}

export function App() {
  const [draft, setDraft] = useDraft()
  const [view, setView] = useState(storedView)
  const wide = useMediaQuery('(min-width: 768px)')
  const shown = effectiveView(view, wide)
  const preview = usePreview(draft.content)

  useEffect(() => {
    try {
      localStorage.setItem(viewKey, view)
    } catch {
      return
    }
  }, [view])

  const save = () => downloadMarkdown(draft)
  const open = async (file: File) => setDraft(await readMarkdownFile(file))

  return (
    <div className={layout.shell}>
      <Toolbar
        name={draft.name}
        onNameChange={(name) => setDraft((last) => ({ ...last, name }))}
        onOpen={open}
        onDownload={save}
        view={shown}
        views={availableViews(wide)}
        onViewChange={setView}
      />
      <main className={layout.panes}>
        <section aria-label={labels.editor} hidden={shown === 'preview'} className={layout.editor}>
          <Editor
            value={draft.content}
            onChange={(content) => setDraft((last) => ({ ...last, content }))}
            onSave={save}
            label={labels.editor}
            className="ctp:h-full"
          />
        </section>
        {shown === 'split' && <div className={layout.divider} />}
        <section aria-label={labels.preview} hidden={shown === 'edit'} className={layout.preview}>
          <div className={layout.previewBody}>
            <Preview {...preview} />
          </div>
        </section>
      </main>
    </div>
  )
}
