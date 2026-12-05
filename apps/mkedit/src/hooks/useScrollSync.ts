import type { EditorView } from '@codemirror/view'
import { sourceLineAttribute } from '@mirumo/markdown/render'
import { useEffect } from 'react'
import { interpolate, monotonic, type SyncPoint } from '../lib/scrollSync'

function syncPoints(view: EditorView, preview: HTMLElement, lineOffset: number): SyncPoint[] {
  const scroller = view.scrollDOM
  const documentStart = view.documentTop - scroller.getBoundingClientRect().top + scroller.scrollTop
  const previewTop = preview.getBoundingClientRect().top - preview.scrollTop
  const points: SyncPoint[] = [[0, 0]]
  for (const element of preview.querySelectorAll<HTMLElement>(`[${sourceLineAttribute}]`)) {
    const line = Number(element.getAttribute(sourceLineAttribute)) + lineOffset + 1
    if (line > view.state.doc.lines) continue
    const block = view.lineBlockAt(view.state.doc.line(line).from)
    points.push([documentStart + block.top, element.getBoundingClientRect().top - previewTop])
  }
  points.push([
    Math.max(scroller.scrollHeight - scroller.clientHeight, 1),
    Math.max(preview.scrollHeight - preview.clientHeight, 1),
  ])
  return monotonic(points)
}

const syncKey = {}

export type ScrollSyncOptions = {
  view: EditorView | null
  preview: HTMLElement | null
  lineOffset: number
  enabled: boolean
  html: string | undefined
}

export function useScrollSync({ view, preview, lineOffset, enabled, html }: ScrollSyncOptions) {
  useEffect(() => {
    if (!enabled || !view || !preview) return
    const editor = view.scrollDOM
    let skip: HTMLElement | undefined
    let frame = 0

    const move = (target: HTMLElement, top: number) => {
      if (Math.abs(target.scrollTop - top) < 1) return
      skip = target
      target.scrollTop = top
    }
    const follow = (source: HTMLElement) => {
      if (skip === source) {
        skip = undefined
        return
      }
      if (source === editor) {
        view.requestMeasure({
          key: syncKey,
          read: () => interpolate(syncPoints(view, preview, lineOffset), editor.scrollTop, 0),
          write: (top) => move(preview, top),
        })
        return
      }
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        move(editor, interpolate(syncPoints(view, preview, lineOffset), preview.scrollTop, 1))
      })
    }
    const fromEditor = () => follow(editor)
    const fromPreview = () => follow(preview)

    editor.addEventListener('scroll', fromEditor, { passive: true })
    preview.addEventListener('scroll', fromPreview, { passive: true })
    fromEditor()
    return () => {
      cancelAnimationFrame(frame)
      editor.removeEventListener('scroll', fromEditor)
      preview.removeEventListener('scroll', fromPreview)
    }
  }, [view, preview, lineOffset, enabled, html])
}
