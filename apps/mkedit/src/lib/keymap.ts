import type { KeyBinding } from '@codemirror/view'
import { insertLink, toggleWrap } from './format'

export const formatShortcuts = [
  { key: 'Mod-b', label: '粗體', run: toggleWrap('**') },
  { key: 'Mod-i', label: '斜體', run: toggleWrap('*') },
  { key: 'Mod-e', label: '行內程式碼', run: toggleWrap('`') },
  { key: 'Mod-Shift-x', label: '刪除線', run: toggleWrap('~~') },
  { key: 'Mod-Shift-h', label: '螢光筆', run: toggleWrap('==') },
  { key: 'Mod-k', label: '連結', run: insertLink },
] as const

export const formatKeymap: KeyBinding[] = formatShortcuts.map(({ key, run }) => ({
  key,
  run: (view) => run(view),
  preventDefault: true,
}))
