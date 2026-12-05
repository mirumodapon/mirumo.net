import { EditorSelection, type EditorState, type StateCommand } from '@codemirror/state'

function insideDoubled(state: EditorState, from: number, to: number, marker: string) {
  return (
    marker.length === 1 &&
    state.sliceDoc(from - 2, from - 1) === marker &&
    state.sliceDoc(to + 1, to + 2) === marker
  )
}

export function toggleWrap(marker: string): StateCommand {
  const size = marker.length
  return ({ state, dispatch }) => {
    dispatch(
      state.update(
        state.changeByRange(({ from, to }) => {
          const around =
            state.sliceDoc(from - size, from) === marker &&
            state.sliceDoc(to, to + size) === marker &&
            !insideDoubled(state, from - size + 1, to + size - 1, marker)
          if (around) {
            return {
              changes: [
                { from: from - size, to: from },
                { from: to, to: to + size },
              ],
              range: EditorSelection.range(from - size, to - size),
            }
          }
          const text = state.sliceDoc(from, to)
          if (text.length >= size * 2 && text.startsWith(marker) && text.endsWith(marker)) {
            return {
              changes: [
                { from, to: from + size },
                { from: to - size, to },
              ],
              range: EditorSelection.range(from, to - size * 2),
            }
          }
          return {
            changes: [
              { from, insert: marker },
              { from: to, insert: marker },
            ],
            range: EditorSelection.range(from + size, to + size),
          }
        }),
        { scrollIntoView: true, userEvent: 'input' },
      ),
    )
    return true
  }
}

export const linkPlaceholder = { text: '連結文字', url: 'https://' }

export const insertLink: StateCommand = ({ state, dispatch }) => {
  dispatch(
    state.update(
      state.changeByRange(({ from, to }) => {
        const text = state.sliceDoc(from, to)
        if (text) {
          const start = from + text.length + 3
          return {
            changes: { from, to, insert: `[${text}](${linkPlaceholder.url})` },
            range: EditorSelection.range(start, start + linkPlaceholder.url.length),
          }
        }
        return {
          changes: { from, insert: `[${linkPlaceholder.text}](${linkPlaceholder.url})` },
          range: EditorSelection.range(from + 1, from + 1 + linkPlaceholder.text.length),
        }
      }),
      { scrollIntoView: true, userEvent: 'input' },
    ),
  )
  return true
}

export type BlockTemplate = (body: string) => [head: string, body: string, tail: string]

function blankLineBefore(state: EditorState, from: number) {
  const line = state.doc.lineAt(from)
  if (from > line.from) return '\n\n'
  if (line.number === 1) return ''
  return state.doc.line(line.number - 1).text.trim() ? '\n' : ''
}

function blankLineAfter(state: EditorState, to: number) {
  const line = state.doc.lineAt(to)
  if (to < line.to) return '\n\n'
  if (line.number === state.doc.lines) return ''
  return state.doc.line(line.number + 1).text.trim() ? '\n' : ''
}

export function insertBlock(template: BlockTemplate, placeholder: string): StateCommand {
  return ({ state, dispatch }) => {
    const { from, to } = state.selection.main
    const [head, body, tail] = template(state.sliceDoc(from, to) || placeholder)
    const lead = blankLineBefore(state, from)
    const start = from + lead.length + head.length
    dispatch(
      state.update({
        changes: { from, to, insert: lead + head + body + tail + blankLineAfter(state, to) },
        selection: EditorSelection.range(start, start + body.length),
        scrollIntoView: true,
        userEvent: 'input',
      }),
    )
    return true
  }
}
