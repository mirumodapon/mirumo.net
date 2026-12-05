import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { EditorView } from '@codemirror/view'
import { tags } from '@lezer/highlight'

const color = (name: string) => `var(--ctp-color-${name})`

const theme = EditorView.theme({
  '&': { color: color('text'), backgroundColor: color('base'), fontSize: '0.9375rem' },
  '&.cm-focused': { outline: 'none' },
  '.cm-content': { caretColor: color('rosewater'), padding: '1rem 0' },
  '.cm-line': { padding: '0 1rem' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: color('rosewater') },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
    { backgroundColor: `color-mix(in srgb, ${color('overlay2')} 30%, transparent)` },
  '.cm-activeLine': {
    backgroundColor: `color-mix(in srgb, ${color('surface0')} 40%, transparent)`,
  },
  '.cm-gutters': { backgroundColor: color('base'), color: color('overlay0'), border: 'none' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent', color: color('lavender') },
  '.cm-foldPlaceholder': {
    backgroundColor: color('surface0'),
    border: 'none',
    color: color('overlay2'),
  },
  '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': {
    backgroundColor: color('surface1'),
    outline: 'none',
  },
  '.cm-searchMatch': { backgroundColor: `color-mix(in srgb, ${color('yellow')} 30%, transparent)` },
  '.cm-panels': { backgroundColor: color('mantle'), color: color('text') },
  '.cm-tooltip': {
    backgroundColor: color('mantle'),
    border: `1px solid ${color('surface1')}`,
    color: color('text'),
  },
})

const highlight = HighlightStyle.define([
  { tag: tags.heading, color: color('mauve'), fontWeight: '700' },
  { tag: tags.strong, fontWeight: '700', color: color('peach') },
  { tag: tags.emphasis, fontStyle: 'italic', color: color('pink') },
  { tag: tags.strikethrough, textDecoration: 'line-through' },
  { tag: [tags.link, tags.url], color: color('blue') },
  { tag: tags.monospace, color: color('green') },
  { tag: tags.quote, color: color('subtext0'), fontStyle: 'italic' },
  { tag: [tags.processingInstruction, tags.contentSeparator], color: color('overlay1') },
  { tag: tags.list, color: color('teal') },
  { tag: tags.meta, color: color('overlay1') },
  { tag: [tags.keyword, tags.modifier], color: color('mauve') },
  { tag: [tags.string, tags.special(tags.string)], color: color('green') },
  { tag: [tags.number, tags.bool, tags.null], color: color('peach') },
  { tag: tags.comment, color: color('overlay1'), fontStyle: 'italic' },
  {
    tag: [tags.function(tags.variableName), tags.function(tags.propertyName)],
    color: color('blue'),
  },
  { tag: [tags.typeName, tags.className], color: color('yellow') },
  { tag: tags.propertyName, color: color('lavender') },
  { tag: tags.operator, color: color('sky') },
  { tag: tags.invalid, color: color('red') },
])

export const editorTheme = [theme, syntaxHighlighting(highlight)]
