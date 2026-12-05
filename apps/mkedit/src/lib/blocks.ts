import type { BlockTemplate } from './format'

export type BlockItem = {
  id: string
  label: string
  syntax: string
  template: BlockTemplate
}

export type BlockGroup = { label: string; items: BlockItem[] }

const quoteRest = (text: string) =>
  text
    .split('\n')
    .map((line, index) => (index === 0 ? line : line ? `\n> ${line}` : '\n>'))
    .join('')

function alert(id: string, label: string): BlockItem {
  const head = `> [!${id.toUpperCase()}]\n> `
  return {
    id: `alert-${id}`,
    label,
    syntax: `[!${id.toUpperCase()}]`,
    template: (body) => [head, quoteRest(body), ''],
  }
}

function container(id: string, label: string, title = ''): BlockItem {
  const head = `::: ${id}${title ? ` ${title}` : ''}\n`
  return {
    id: `container-${id}`,
    label,
    syntax: `::: ${id}`,
    template: (body) => [head, body, '\n:::'],
  }
}

export const blockPlaceholder = '內容'

export const blockGroups: BlockGroup[] = [
  {
    label: '提示框',
    items: [
      alert('note', '筆記'),
      alert('tip', '提示'),
      alert('important', '重要'),
      alert('warning', '警告'),
      alert('caution', '注意'),
    ],
  },
  {
    label: '容器',
    items: [
      container('success', '成功'),
      container('info', '資訊'),
      container('warning', '警告'),
      container('danger', '危險'),
      container('spoiler', '摺疊', '標題'),
    ],
  },
]

export const blockItems = blockGroups.flatMap((group) => group.items)
