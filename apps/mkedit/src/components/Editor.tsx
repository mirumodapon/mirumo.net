import { markdown, markdownLanguage } from '@codemirror/lang-markdown'
import { yamlFrontmatter } from '@codemirror/lang-yaml'
import { languages } from '@codemirror/language-data'
import { EditorView, keymap } from '@codemirror/view'
import { basicSetup } from 'codemirror'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { editorTheme } from '../lib/editorTheme'
import { formatKeymap } from '../lib/keymap'

export type EditorProps = {
  value: string
  onChange: (value: string) => void
  onSave?: () => void
  onView?: (view: EditorView | null) => void
  label?: string
  className?: string
}

export function Editor({ value, onChange, onSave, onView, label, className }: EditorProps) {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView>(null)
  const latest = useRef({ value, onChange, onSave, onView })
  useLayoutEffect(() => {
    latest.current = { value, onChange, onSave, onView }
  })

  useEffect(() => {
    const editor = new EditorView({
      parent: host.current!,
      doc: latest.current.value,
      extensions: [
        keymap.of([
          {
            key: 'Mod-s',
            preventDefault: true,
            run: () => {
              latest.current.onSave?.()
              return true
            },
          },
          ...formatKeymap,
        ]),
        basicSetup,
        yamlFrontmatter({
          content: markdown({ base: markdownLanguage, codeLanguages: languages }),
        }),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of(label ? { 'aria-label': label } : {}),
        editorTheme,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) latest.current.onChange(update.state.doc.toString())
        }),
      ],
    })
    view.current = editor
    latest.current.onView?.(editor)
    return () => {
      latest.current.onView?.(null)
      editor.destroy()
      view.current = null
    }
  }, [label])

  useEffect(() => {
    const editor = view.current
    if (!editor || editor.state.doc.toString() === value) return
    editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } })
  }, [value])

  return <div ref={host} className={className} />
}
