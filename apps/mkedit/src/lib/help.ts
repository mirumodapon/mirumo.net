import { formatShortcuts } from './keymap'
import type { KeySpec } from './keys'

export type HelpExample = {
  id: string
  title: string
  syntax: string
  note?: string
  render?: boolean
}

export type HelpShortcut = KeySpec & { label: string }

export type HelpShortcutGroup = { label: string; items: HelpShortcut[] }

export const helpTabs = [
  { id: 'basic', label: '基本語法', icon: 'markdown' },
  { id: 'extended', label: '本站延伸', icon: 'sparkles' },
  { id: 'shortcuts', label: '快捷鍵', icon: 'keyboard' },
] as const

export type HelpTab = (typeof helpTabs)[number]['id']

export const basicSyntax: HelpExample[] = [
  {
    id: 'heading',
    title: '標題',
    syntax: '# 標題 1\n## 標題 2\n### 標題 3',
    note: '`#` 越多層級越小，最多六層。',
  },
  {
    id: 'paragraph',
    title: '段落與換行',
    syntax: '第一段的文字\n接在同一段。\n\n空一行是新的一段。',
    note: '只換一行不會分段，中間要空一行。',
  },
  { id: 'emphasis', title: '強調', syntax: '**粗體**、*斜體*、~~刪除線~~' },
  { id: 'link', title: '連結', syntax: '[mirumo.net](https://mirumo.net)' },
  {
    id: 'image',
    title: '圖片',
    syntax: '![替代文字](https://example.com/a.png)',
    note: '跟連結一樣，前面多一個 `!`。',
    render: false,
  },
  {
    id: 'list',
    title: '清單',
    syntax: '- 項目\n  - 縮排兩格是巢狀\n- 項目\n\n1. 第一步\n2. 第二步',
  },
  { id: 'quote', title: '引用', syntax: '> 引用的文字\n> 可以寫很多行' },
  { id: 'code', title: '行內程式碼', syntax: '執行 `pnpm install`' },
  {
    id: 'fence',
    title: '程式碼區塊',
    syntax: '```ts\nconst site = "mirumo.net"\n```',
    note: '三個反引號包起來，後面寫語言名稱就會上色。',
  },
  {
    id: 'table',
    title: '表格',
    syntax: '| 名稱 | 說明 |\n| ---- | ---: |\n| a    | 靠右 |',
    note: '分隔列的 `:` 決定對齊方向。',
  },
  { id: 'rule', title: '分隔線', syntax: '上面\n\n---\n\n下面' },
  { id: 'escape', title: '跳脫', syntax: '\\*不是斜體\\*', note: '符號前加 `\\` 就照原樣顯示。' },
]

export const extendedSyntax: HelpExample[] = [
  {
    id: 'frontmatter',
    title: 'Frontmatter',
    syntax:
      '---\ntitle: 關於\ndescription: 嗨，我是咪路\ndocumentTitle: ABOUT · MIRUMO.NET\nback:\n  href: ../\n  label: 首頁\nmeta:\n  author: 咪路\n---',
    note: '寫在檔案最前面。`title` 必填，會變成頁面標題；`documentTitle` 是分頁標題；`back` 是右上角的返回連結；`meta` 會寫成 `<meta>` 標籤。',
    render: false,
  },
  { id: 'autolink', title: '自動連結', syntax: '直接貼網址 https://mirumo.net' },
  { id: 'subsup', title: '下標、上標', syntax: 'H~2~O、x^2^' },
  { id: 'insmark', title: '底線、螢光筆', syntax: '++底線++、==螢光筆==' },
  {
    id: 'alert',
    title: 'GitHub 提示框',
    syntax: '> [!TIP]\n> 記得存檔。',
    note: '有 `NOTE`、`TIP`、`IMPORTANT`、`WARNING`、`CAUTION` 五種。',
  },
  {
    id: 'container',
    title: 'Container 提示框',
    syntax: '::: info 標題\n內容\n:::',
    note: '有 `success`、`info`、`warning`、`danger` 四種，標題可以省略。',
  },
  {
    id: 'spoiler',
    title: '摺疊',
    syntax: '::: spoiler 點開看看\n藏起來的內容\n:::',
    note: '寫成 `::: spoiler {state="open"} 標題` 預設展開。',
  },
  {
    id: 'image-size',
    title: '圖片尺寸',
    syntax: '![](./photo.png =300x200)',
    note: '網址後面空一格寫 `=寬x高`，可以只寫寬 `=300x`。相對路徑的圖片在頁面 build 時會一起打包。',
    render: false,
  },
  {
    id: 'component',
    title: '元件',
    syntax: '<CtpBadge color="green">NEW</CtpBadge> <CtpTag>標籤</CtpTag>',
    note: '可以用 `CtpBadge`、`CtpButton`、`CtpCard`、`CtpEmptyState`、`CtpIcon`、`CtpTag`。',
  },
  { id: 'html', title: 'HTML', syntax: '按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 存檔' },
]

export const shortcutGroups: HelpShortcutGroup[] = [
  { label: '格式', items: formatShortcuts.map(({ key, label }) => ({ key, label })) },
  {
    label: '檔案',
    items: [{ key: 'Mod-s', label: '下載 .md' }],
  },
  {
    label: '編輯',
    items: [
      { key: 'Mod-z', label: '復原' },
      { key: 'Mod-y', mac: 'Mod-Shift-z', label: '重做' },
      { key: 'Mod-f', label: '搜尋與取代' },
      { key: 'Mod-d', label: '選取下一個相同的文字' },
      { key: 'Alt-ArrowUp', label: '把這行往上移' },
      { key: 'Alt-ArrowDown', label: '把這行往下移' },
      { key: 'Shift-Alt-ArrowDown', label: '複製這行' },
      { key: 'Shift-Mod-k', label: '刪除這行' },
      { key: 'Mod-]', label: '增加縮排' },
      { key: 'Mod-[', label: '減少縮排' },
      { key: 'Mod-/', label: '註解（<!-- -->）' },
    ],
  },
]

export const renderedExamples = [...basicSyntax, ...extendedSyntax].filter(
  (example) => example.render !== false,
)
