import { EditorSelection, EditorState, type StateCommand } from '@codemirror/state'
import { describe, expect, it } from 'vitest'
import { insertBlock, insertLink, toggleWrap } from '../../src/lib/format'

function run(command: StateCommand, doc: string, anchor: number, head = anchor) {
  let state = EditorState.create({ doc, selection: EditorSelection.single(anchor, head) })
  command({ state, dispatch: (tr) => (state = tr.state) })
  const { from, to } = state.selection.main
  return { doc: state.doc.toString(), selected: state.sliceDoc(from, to), from, to }
}

describe('toggleWrap', () => {
  const bold = toggleWrap('**')
  it('wraps the selection and keeps it selected', () => {
    expect(run(bold, 'a word', 2, 6)).toMatchObject({ doc: 'a **word**', selected: 'word' })
  })
  it('puts the cursor between new markers when nothing is selected', () => {
    expect(run(bold, 'ab', 1)).toMatchObject({ doc: 'a****b', from: 3, to: 3 })
  })
  it('unwraps when the markers are around the selection', () => {
    expect(run(bold, 'a **word**', 4, 8)).toMatchObject({ doc: 'a word', selected: 'word' })
  })
  it('unwraps when the markers are inside the selection', () => {
    expect(run(bold, 'a **word**', 2, 10)).toMatchObject({ doc: 'a word', selected: 'word' })
  })
  it('adds italic inside bold instead of taking bold apart', () => {
    expect(run(toggleWrap('*'), '**word**', 2, 6).doc).toBe('***word***')
  })
  it('removes italic from plain italic text', () => {
    expect(run(toggleWrap('*'), '*word*', 1, 5).doc).toBe('word')
  })
})

describe('insertLink', () => {
  it('uses the selection as text and selects the url', () => {
    expect(run(insertLink, 'see docs', 4, 8)).toMatchObject({
      doc: 'see [docs](https://)',
      selected: 'https://',
    })
  })
  it('selects placeholder text when nothing is selected', () => {
    expect(run(insertLink, '', 0)).toMatchObject({
      doc: '[連結文字](https://)',
      selected: '連結文字',
    })
  })
})

describe('insertBlock', () => {
  const box = insertBlock((body) => ['::: info\n', body, '\n:::'], '內容')
  it('inserts into an empty document and selects the placeholder', () => {
    expect(run(box, '', 0)).toMatchObject({ doc: '::: info\n內容\n:::', selected: '內容' })
  })
  it('keeps a blank line around the block', () => {
    expect(run(box, 'before\n\nafter', 7).doc).toBe('before\n\n::: info\n內容\n:::\n\nafter')
    expect(run(box, 'before\nafter', 7).doc).toBe('before\n\n::: info\n內容\n:::\n\nafter')
  })
  it('splits a line when inserted in the middle', () => {
    expect(run(box, 'ab', 1).doc).toBe('a\n\n::: info\n內容\n:::\n\nb')
  })
  it('wraps the selected text', () => {
    expect(run(box, 'one\ntwo', 0, 7)).toMatchObject({
      doc: '::: info\none\ntwo\n:::',
      selected: 'one\ntwo',
    })
  })
})
