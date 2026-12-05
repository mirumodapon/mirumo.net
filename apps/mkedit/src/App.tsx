import type { EditorView } from '@codemirror/view'
import { useEffect, useState } from 'react'
import { Editor } from './components/Editor'
import { HelpDialog } from './components/HelpDialog'
import { Preview } from './components/Preview'
import { Toolbar } from './components/Toolbar'
import { useDraft } from './hooks/useDraft'
import { useMediaQuery } from './hooks/useMediaQuery'
import { usePreview } from './hooks/usePreview'
import { useScrollSync } from './hooks/useScrollSync'
import { blockPlaceholder, type BlockItem } from './lib/blocks'
import { downloadMarkdown, readMarkdownFile } from './lib/file'
import { insertBlock } from './lib/format'
import { labels } from './lib/labels'
import { layout } from './lib/layout'
import { availableViews, effectiveView, readView, viewKey, type View } from './lib/views'

export const appTitle = 'MKEDIT · MIRUMO.NET'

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
  const [editor, setEditor] = useState<EditorView | null>(null)
  const [help, setHelp] = useState(false)
  const [previewPane, setPreviewPane] = useState<HTMLElement | null>(null)

  useScrollSync({
    view: editor,
    preview: previewPane,
    lineOffset: preview.preview?.lineOffset ?? 0,
    enabled: shown === 'split',
    html: preview.preview?.html,
  })

  const documentTitle = preview.preview?.documentTitle
  useEffect(() => {
    document.title = documentTitle ? `${documentTitle} · MKEDIT` : appTitle
  }, [documentTitle])

  useEffect(() => {
    try {
      localStorage.setItem(viewKey, view)
    } catch {
      return
    }
  }, [view])

  const save = () => downloadMarkdown(draft)
  const open = async (file: File) => setDraft(await readMarkdownFile(file))
  const insert = (item: BlockItem) => {
    if (!editor) return
    insertBlock(item.template, blockPlaceholder)(editor)
    editor.focus()
  }

  return (
    <div className={layout.shell}>
      <Toolbar
        name={draft.name}
        onNameChange={(name) => setDraft((last) => ({ ...last, name }))}
        onOpen={open}
        onDownload={save}
        onInsert={insert}
        onHelp={() => setHelp(true)}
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
            onView={setEditor}
            label={labels.editor}
            className="ctp:h-full"
          />
        </section>
        {shown === 'split' && <div className={layout.divider} />}
        <section
          ref={setPreviewPane}
          aria-label={labels.preview}
          hidden={shown === 'edit'}
          className={layout.preview}
        >
          <div className={layout.previewBody}>
            <Preview {...preview} />
          </div>
        </section>
      </main>
      <HelpDialog open={help} onClose={() => setHelp(false)} />
    </div>
  )
}
