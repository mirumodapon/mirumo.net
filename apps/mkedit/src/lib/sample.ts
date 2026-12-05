export const sample = `---
title: 歡迎使用 MKEDIT
description: 左邊寫 Markdown，右邊即時預覽
---

這裡的預覽跟 mirumo.net 的頁面用同一套渲染器，所以看到的就是放上網站後的樣子。內容會自動存在瀏覽器裡，也可以開啟或下載 \`.md\` 檔。

## 文字

**粗體**、*斜體*、~~刪除線~~、==螢光筆==、++底線++、H~2~O、x^2^，以及 [連結](https://mirumo.net)。

## 清單

- 項目
  - 巢狀項目

1. 第一步
2. 第二步

## 程式碼

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}!\`
}
\`\`\`

## 提示框

> [!TIP]
> 開頭的 frontmatter 會變成標題和說明。

::: spoiler 點開看看
容器語法也能用。
:::

## 表格

| 語法 | 效果   |
| ---- | ------ |
| \`**\` | 粗體   |
| \`==\` | 螢光筆 |
`
