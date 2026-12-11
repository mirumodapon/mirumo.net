# mirumo.net

一個街機風格的個人首頁，以及它使用的 UI 元件庫。

- **首頁**：GitHub Pages 網站根目錄 `/`
- **Apps 清單**：`/apps/`
- **專案清單**：`/projects/`
- **喜愛清單**：`/likes/`
- **大字訊息**：`/sm/`
- **Markdown 編輯器**：`/mkedit/`
- **Storybook**：`/storybook/`

## 專案結構

這是一個 pnpm workspace：

| 路徑                     | 套件                    | 內容                                    |
| ------------------------ | ----------------------- | --------------------------------------- |
| `apps/home`              | `@mirumo/home`          | 首頁（Vite + React）                    |
| `apps/apps-list`         | `@mirumo/apps-list`     | Apps 清單（Vite + React）               |
| `apps/projects-list`     | `@mirumo/projects-list` | 專案清單（Vite + React）                |
| `apps/likes-list`        | `@mirumo/likes-list`    | 喜愛的工具與事物清單（Vite + React）    |
| `apps/sm`                | `@mirumo/sm`            | 全螢幕大字訊息（Vite + React）          |
| `apps/mkedit`            | `@mirumo/mkedit`        | Markdown 編輯器與即時預覽               |
| `apps/content`           | `@mirumo/content`       | 根目錄的 markdown 頁面（如關於頁）      |
| `apps/storybook`         | `@mirumo/storybook`     | 元件展示與文件                          |
| `packages/arcade-ui`     | `@mirumo/arcade-ui`     | 街機風格的 React 元件與樣式             |
| `packages/catppuccin-ui` | `@mirumo/catppuccin-ui` | Catppuccin 主題的 React 元件與樣式      |
| `packages/explore`       | `@mirumo/explore`       | 可重複使用的 Apps 清單頁面              |
| `packages/page`          | `@mirumo/page`          | 可重複使用的單頁 markdown 頁面          |
| `packages/markdown`      | `@mirumo/markdown`      | markdown-it 設定與 React 顯示元件       |
| `packages/feat-ui`       | `@mirumo/feat-ui`       | 不帶樣式的功能元件與 UI hooks           |
| `packages/react-hooks`   | `@mirumo/react-hooks`   | 與 UI 無關的 React hooks                |
| `packages/easter-egg`    | `@mirumo/easter-egg`    | 在 HTML 註解裡藏 ASCII 彩蛋的 Vite 外掛 |

每個 package 的資料夾依用途分開，入口檔（`index.ts`、`index.css` 等）直接放在 `src/`：

| 資料夾            | 內容                                                         |
| ----------------- | ------------------------------------------------------------ |
| `src/components/` | React 元件                                                   |
| `src/hooks/`      | React hooks（`@mirumo/react-hooks` 整個都是，直接放 `src/`） |
| `src/lib/`        | 不依賴 React 的邏輯與常數                                    |
| `src/plugins/`    | markdown-it 外掛（`@mirumo/markdown`）                       |
| `src/vite/`       | build 時在 Node 執行的 Vite 外掛（`@mirumo/explore/vite`）   |
| `test/`           | 測試（`*.test.ts(x)`），從 `../src/...` 引入                 |

`apps/home`、`apps/sm`、`apps/mkedit` 的測試也放在各自的 `test/`，資料夾結構跟 `src/` 一樣，例如 `src/weather/api.ts` 的測試是 `test/weather/api.test.ts`。

## 開始

需要 Node.js 24 以上與 pnpm 12。以下指令都在 repo 根目錄執行。dev server 都不指定 port：Vite 從 5173 開始找空的 port，Storybook 從 6006 開始，實際網址以終端機顯示的為準。

```sh
pnpm install

pnpm --filter @mirumo/home dev           # 首頁
pnpm --filter @mirumo/apps-list dev      # Apps 清單
pnpm --filter @mirumo/projects-list dev  # 專案清單
pnpm --filter @mirumo/likes-list dev     # 喜愛清單
pnpm --filter @mirumo/sm dev             # 大字訊息
pnpm --filter @mirumo/mkedit dev         # Markdown 編輯器
pnpm --filter @mirumo/content dev        # Markdown 頁面（首頁列出所有頁面）
pnpm --filter @mirumo/storybook dev      # Storybook
```

### 常用指令

```sh
pnpm format          # 格式化（oxfmt）
pnpm format:check    # 檢查格式
pnpm lint            # oxlint
pnpm typecheck       # 所有套件的 TypeScript 檢查
pnpm test            # 所有套件的測試（Vitest）

pnpm --filter @mirumo/home build        # 輸出到 apps/home/dist/
pnpm --filter @mirumo/apps-list build   # 輸出到 apps/apps-list/dist/
pnpm --filter @mirumo/projects-list build  # 輸出到 apps/projects-list/dist/
pnpm --filter @mirumo/likes-list build  # 輸出到 apps/likes-list/dist/
pnpm --filter @mirumo/sm build          # 輸出到 apps/sm/dist/
pnpm --filter @mirumo/mkedit build      # 輸出到 apps/mkedit/dist/
pnpm --filter @mirumo/content build     # 輸出到 apps/content/dist/
pnpm --filter @mirumo/storybook build   # 輸出到 apps/storybook/storybook-static/
```

### 依賴版本

套件版本統一定義在 `pnpm-workspace.yaml` 的 `catalog`，各個 `package.json` 裡只寫 `catalog:`。

`pnpm-workspace.yaml` 設了 `stream: true`：`pnpm -r build`、`pnpm test` 這類遞迴指令會把每個套件的輸出逐行印出（前面加上套件路徑），不會像預設那樣在終端機上原地重繪、只留下摘要。

## 首頁

### Workspace

- **多個 workspace**：首頁可以有多個 workspace，各自有自己的版面與內容，彼此獨立。
- **切換**：用網址的 hash 切換，例如 `#2` 或 `#0x02`。
- **右上角的 STAGE**：顯示目前是第幾個 workspace，例如 `STAGE 0x01`。

### 版面

| `layout`    | 內容                                   |
| ----------- | -------------------------------------- |
| `default`   | 標題列、時間與天氣、連結群組、社群連結 |
| `time-only` | 標題列與置中的時間卡片                 |
| `clock`     | 只有置中的大字時間                     |

### 設定

**打開設定**：滑鼠移到右下角會出現齒輪；觸控裝置上齒輪一直顯示。

**分頁**：設定對話框依 tab 分類：

- **`GLOBAL`**：標題、1UP 文字、STAGE 字樣、掃描線、標題列、workspace 的新增與刪除、重設為設定檔。
- **`STAGE 0xNN`**：每個 workspace 一個 tab，只顯示該版面用得到的設定，例如連結群組、社群、天氣地點、時鐘選項。

**儲存的位置**：儲存後，完整的設定存在瀏覽器（localStorage）。「重設為設定檔」會回到 `apps/home/home.config.ts` 的內容。

**設定檔**：`home.config.ts` 只寫要覆蓋預設值的部分，預設值在 `apps/home/src/config/defaults.ts`。

```ts
import type { HomeConfigFile } from './src/config'

export default {
  global: { title: 'MIRUMO', player: { text: '' } },
  workspaces: [
    {},
    { layout: 'clock', clockLayout: { marquee: true } },
    {
      weather: { source: 'fixed', place: 'TOKYO', latitude: 35.6895, longitude: 139.6917 },
      linkGroups: [
        {
          title: 'WORK',
          items: [{ name: 'Gmail', url: 'https://mail.google.com/', icon: 'brand-gmail' }],
        },
      ],
    },
  ],
} satisfies HomeConfigFile
```

**合併規則**：物件會逐層合併，陣列（例如 `linkGroups`、`socials`）則是整個取代。

**1UP 文字**：留空時，依時間顯示 `GOOD MORNING`、`GOOD AFTERNOON`、`GOOD EVENING` 或 `LATE NIGHT`。

### 天氣

**資料來源**：[Open-Meteo](https://open-meteo.com/)，每個地點每小時最多抓取一次，資料存在瀏覽器裡。

**地點**：

- **目前位置（預設）**：使用瀏覽器的定位。城市名稱透過 [Nominatim](https://nominatim.openstreetmap.org/)（OpenStreetMap）反查，每個地點只查一次。
- **指定地點**：在設定裡搜尋城市，使用 Open-Meteo 的地名搜尋 API。

### 操作

| 動作                   | 滑鼠                      | 觸控              |
| ---------------------- | ------------------------- | ----------------- |
| 切換到下一個 workspace | 雙擊 STAGE                | 雙點 STAGE        |
| 重新抓取天氣           | 雙擊 `UPDATED` 後面的時間 | 雙點同一處        |
| 顯示隱藏的標題列       | 游標停在畫面上方 2 秒     | 按住畫面上方 2 秒 |
| 打開設定               | 移到右下角後點齒輪        | 點右下角的齒輪    |

## 大字訊息 `apps/sm`

輸入的文字會自動縮放到填滿整個畫面，適合拿來舉牌或投影。內容存在網址裡，複製網址就能分享。

| 參數 | 內容                      | 範例           |
| ---- | ------------------------- | -------------- |
| `t`  | 文字，輸入時自動更新      | `?t=HELLO`     |
| `c`  | 文字顏色（任何 CSS 顏色） | `&c=%23ffd23f` |
| `b`  | 背景顏色                  | `&b=black`     |

右下角滑鼠移過去會出現齒輪（觸控裝置上一直顯示），點開設定對話框可以調整文字顏色與背景顏色，改動會同步寫回網址。設定的標籤同時顯示中文與英文。

樣式直接使用 Tailwind，不依賴 arcade-ui 的主題；icon 一樣使用 Tabler webfont。

## Markdown 編輯器 `apps/mkedit`

左邊寫 markdown，右邊即時預覽。預覽直接在瀏覽器裡跑 `@mirumo/markdown` 的渲染器，樣式用 `@mirumo/page` 的 `PageContent`，所以看到的就是放進 `apps/content/pages/` 後的樣子。

- **編輯器**：CodeMirror 6，markdown 語法上色，code block 內依語言上色，開頭的 frontmatter 以 YAML 上色；顏色讀 Catppuccin 變數，跟著亮暗切換。
- **預覽**：停止輸入 150ms 後重新渲染，舊的結果會被丟掉。markdown-it、Shiki 與 YAML 在第一次預覽時才載入，編輯器會先出現。
- **frontmatter**：跟 `@mirumo/page` 用同一個 `toPageMeta` 檢查，標題區也是同一個 `PageHeader`，所以 `title`、`description` 跟上線後一樣；分頁標題跟著 `documentTitle` 或 `title` 改變。YAML 寫錯顯示「格式錯誤」，欄位不符合頁面規則（例如少了 `title`）顯示「欄位錯誤」，內文都照常顯示。沒有 frontmatter 時不檢查。
- **捲動同步**：分割版面下，捲動任一邊，另一邊會捲到對應的位置。渲染時開啟 `sourceLines`，每個區塊帶著原始行號，兩邊用這些位置內插對齊。
- **格式快捷鍵**：選取文字後按一次加上、再按一次移除；沒有選取時插入一對符號，游標在中間。

  | 快捷鍵             | 格式                       |
  | ------------------ | -------------------------- |
  | `⌘B` / `Ctrl+B`    | 粗體                       |
  | `⌘I` / `Ctrl+I`    | 斜體                       |
  | `⌘E` / `Ctrl+E`    | 行內程式碼                 |
  | `⌘⇧X` / `Ctrl+⇧+X` | 刪除線                     |
  | `⌘⇧H` / `Ctrl+⇧+H` | 螢光筆                     |
  | `⌘K` / `Ctrl+K`    | 連結，選取網址讓你直接貼上 |

- **說明**：工具列的 `?` 按鈕打開說明，分成「基本語法」、「本站延伸」與「快捷鍵」。語法範例左邊是原始碼，右邊是用同一個渲染器產生的結果；快捷鍵依作業系統顯示 `⌘` 或 `Ctrl`。內容在 `src/lib/help.ts`，格式快捷鍵直接讀編輯器的 keymap，新增時不會漏掉。
- **插入**：工具列的「插入」可以加入 GitHub 提示框（`[!NOTE]` 等五種）與 container（`success`、`info`、`warning`、`danger`、`spoiler`）。有選取文字時會包住它，否則插入「內容」並選取，直接打字就會取代；前後會自動空一行。
- **版面**：編輯、分割、預覽三種，選擇存在 `localStorage`（`mkedit:view`）。螢幕寬度小於 768px 時沒有分割，選分割會顯示編輯器。
- **檔案**：內容與檔名自動存在 `localStorage`（`mkedit:draft`），重新整理不會不見。可以開啟本機的 `.md`，或用「下載」、`⌘S` / `Ctrl+S` 存成 `.md`（沒有副檔名會自動補上）。
- **限制**：相對路徑的圖片會照原路徑顯示，在編輯器裡通常是破圖。預覽允許 HTML，只適合預覽自己寫的內容。

## 元件庫 `@mirumo/arcade-ui`

### 使用

```ts
import { AcButton, AcPanel } from '@mirumo/arcade-ui'
import '@mirumo/arcade-ui/index.css'
```

### 慣例

- **前綴**：元件名稱都以 `Ac` 開頭。Tailwind 使用 `prefix(ac)`，class 寫成 `ac:bg-wall`，CSS 變數是 `--ac-color-*`。
- **Icon**：使用 [Tabler Icons](https://tabler.io/icons) 的 webfont，props 直接傳 icon 名稱，例如 `prefix="settings"`。目前只支援線條版本。
- **字型**：Press Start 2P（像素字型）與 Noto Sans TC 都已打包在套件裡，不需要另外載入。
- **Story**：每個元件都有對應的 Storybook story，放在 `apps/storybook/src/arcade/`。

## 元件庫 `@mirumo/catppuccin-ui`

[Catppuccin](https://catppuccin.com/) 主題的元件，從 Apps 清單抽出來：`CtpBadge`、`CtpButton`、`CtpCard`、`CtpEmptyState`、`CtpIcon`、`CtpIconButton`、`CtpSearchField`、`CtpTag`、`CtpThemeToggle`。

```ts
import { CtpCard, CtpTag } from '@mirumo/catppuccin-ui'
import '@mirumo/catppuccin-ui/index.css'
```

- **前綴**：元件以 `Ctp` 開頭。跟 arcade-ui 一樣由套件負責 Tailwind，使用 `prefix(ctp)`：class 寫成 `ctp:bg-mantle`，CSS 變數是 `--ctp-color-*`。使用端自己的 class 也要加 `ctp:`。
- **配色**：預設是 Latte（亮色），系統為暗色時切成 Mocha。`<html data-theme="light|dark">` 可以固定其中一個；`data-theme` 也能放在任何元素上，只影響它底下的內容。
- **主題切換**：`CtpThemeToggle` 搭配 feat-ui 的 `useThemeMode`。
- **只有 icon 的按鈕**：`CtpIconButton` 用 `label` 當 `aria-label`，滑鼠移過去或鍵盤聚焦時顯示同樣文字的提示，`tooltipSide` 決定在上方或下方。`CtpThemeToggle` 的 `iconOnly` 就是用它。
- **注意**：palette 有 `base` 這個顏色，所以 `ctp:text-base` 是文字顏色而不是字級，要指定字級請用 `ctp:text-[1rem]` 之類的寫法。
- **Story**：放在 `apps/storybook/src/catppuccin/`，每個 story 並排顯示 Latte 與 Mocha。

## 功能元件 `@mirumo/feat-ui`

不帶任何樣式的元件，以及跟畫面有關的 hooks，任何 app 都能用，不需要載入 CSS。

| 匯出           | 用途                                                                                                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FitText`      | 讓 textarea 的文字自動縮放到填滿自己的框，大字訊息用的就是它                                                                                                                    |
| `Dialog`       | 原生 `<dialog>` 的 modal：用 `open` 控制開關，`closeOnBackdrop` 時點外面會關閉；Esc 或 `<form method="dialog">` 關閉時觸發 `onClose`。`AcDialog` 與大字訊息的設定都建立在它上面 |
| `useThemeMode` | system / light / dark 主題模式，寫在 `<html data-theme>` 並存進 localStorage                                                                                                    |

元件（`FitText`、`Dialog`）的 story 放在 `apps/storybook/src/feat/`；hooks 不放 Storybook。

## Hooks `@mirumo/react-hooks`

跟畫面無關的 React hooks；跟 UI 有關的 hook 放在 feat-ui。

| 匯出      | 用途                                        |
| --------- | ------------------------------------------- |
| `useNow`  | 每秒更新的現在時間，可用 `{ enabled }` 暫停 |
| `useHash` | 目前網址的 hash，切換時自動更新             |

### 新增 Storybook 內容

所有檔案都放在 `apps/storybook/src/` 底下，Storybook 會自動找到：

- **文件頁**：`*.mdx`，放在 `docs/`。
- **Story**：`*.stories.ts(x)`，展示元件的各種狀態。

樣式由 `.storybook/preview.ts` 引用 `@mirumo/arcade-ui/index.css` 與 `@mirumo/catppuccin-ui/index.css`。Storybook 的 Introduction 頁面（`docs/Introduction.mdx`）介紹元件庫本身：元件一覽、顏色、字型與 story 的寫法。

## Markdown `@mirumo/markdown`

markdown-it 的設定與 React 的顯示元件，Markdown 項目用的就是它。

- **`createMarkdown(options?)`**（build 時在 Node 用，`apps/mkedit` 在瀏覽器用）：回傳 `render(source)`，得到 `{ html, assets }`。`{ sourceLines: true }` 會在每個區塊加上 `data-source-line`（從 0 開始的原始行號），給編輯器捲動同步用。`assets` 是內文裡的相對路徑圖片，`html` 中對應的位置是 placeholder，由使用端換成打包後的網址。
- **`parseFrontmatter(source)`**：拆出開頭 `---` 之間的 YAML 與內文。`splitFrontmatter(source)` 只切開、不解析 YAML，YAML 寫錯時也能拿到內文。
- **`htmlModule(rendered, file)`**：把 `render` 的結果轉成 JavaScript 模組的片段，每張圖片一行 `import`，HTML 是接上這些網址的字串運算式；Vite 外掛用它產生虛擬模組。
- **`staticHtml(rendered, file, root)`**：把 placeholder 換成從 `root` 出發的相對路徑，可以直接寫進 `index.html`，交給 Vite 處理。
- **`MarkdownContent`**（`@mirumo/markdown/react`，瀏覽器用）：把 HTML 轉成 React，遇到註冊過的元件名稱（不分大小寫）就換成該元件。
- **`@mirumo/markdown/render`**：只有 `createMarkdown`、frontmatter 與 asset 工具，不會引入 `node:path`，瀏覽器端從這裡 import；`htmlModule`、`staticHtml` 只在主入口。

| 語法             | 寫法                                                                             |
| ---------------- | -------------------------------------------------------------------------------- |
| HTML             | 直接寫 HTML 標籤                                                                 |
| 自動連結         | `https://example.com`                                                            |
| 程式碼上色       | ` ```ts `，Shiki 的 Catppuccin Latte / Mocha，跟著亮暗切換；不認得的語言當純文字 |
| 下標、上標       | `H~2~O`、`x^2^`                                                                  |
| 插入、標記       | `++插入++`、`==標記==`                                                           |
| 元件             | `<CtpBadge color="green">NEW</CtpBadge>`                                         |
| 圖片             | `![](./a.png)` 打包、`![](a.png =300x200)` 指定尺寸，一律 `loading="lazy"`       |
| GitHub 提示框    | `> [!NOTE]`、`[!TIP]`、`[!IMPORTANT]`、`[!WARNING]`、`[!CAUTION]`                |
| Container 提示框 | `:::success`、`:::info`、`:::warning`、`:::danger`，後面可接標題                 |
| Container 摺疊   | `:::spoiler 標題`，`:::spoiler {state="open"} 標題` 預設展開                     |

markdown 的版面樣式（`.page-markdown`）在 `@mirumo/page/markdown.css`，`@mirumo/markdown` 本身不帶樣式。

## 單頁 `@mirumo/page`

一份 markdown 就是一個頁面。版面是 Catppuccin：標題與說明，下面是 markdown 內文；主題切換固定在右下角，捲動時也不會離開畫面。

`apps/content` 放網站根目錄的頁面，`pages/` 裡每個 `.md` 是一頁，路徑跟著檔名：

| 檔案                   | 網址            |
| ---------------------- | --------------- |
| `pages/about.md`       | `/about/`       |
| `pages/notes/first.md` | `/notes/first/` |
| `pages/notes/index.md` | `/notes/`       |

新增一頁只要在 `pages/` 加一個檔案。資料夾裡另外只有 `page.config.ts`、`package.json`、`tsconfig.json`，以及一行的 `vite.config.ts`（`export { default } from '@mirumo/page/vite'`）。

**直接放進根目錄**：部署時 `apps/content/dist/` 的內容直接合併到 `site/` 根目錄，跟首頁放在一起，所以 `pages/about.md` 上線後就是 `/about/`。打包出來的 JS、CSS 與字型放在 `page-assets/`，不會跟首頁的 `assets/` 混在一起。不要建立 `pages/index.md`，它會產生根目錄的 `index.html` 而跟首頁衝突；部署腳本遇到任何同名檔案都會停下來並指出是哪個檔案。

設定分兩層：`page.config.ts` 是所有頁面共用的全局設定，每個 `.md` 的 frontmatter 是該頁的設定，兩邊都有的欄位以 frontmatter 為準。

```ts
// page.config.ts（可省略）
import { definePage } from '@mirumo/page/config'

export default definePage({
  lang: 'zh-Hant',
  meta: { author: 'Mirumo', 'og:site_name': 'MIRUMO.NET' },
  labels: { theme: { system: '跟隨系統' } },
  components: {},
})
```

```md
---
title: 關於
description: 關於 Mirumo
documentTitle: ABOUT · MIRUMO.NET
lang: en
labels:
  theme: { dark: 深色 }
meta:
  og:site_name: null
  og:image: https://mirumo.net/cover.png
  keywords: [Mirumo, 前端]
---

內文……
```

| 欄位            | 位置                | 說明                                                                                                     |
| --------------- | ------------------- | -------------------------------------------------------------------------------------------------------- |
| `title`         | frontmatter（必填） | 頁面標題                                                                                                 |
| `description`   | frontmatter         | 顯示在標題下方，也寫成 `description` 與 `og:description`                                                 |
| `documentTitle` | frontmatter         | 分頁標題與 `og:title`，預設跟 `title` 相同                                                               |
| `lang`          | 兩邊                | `<html lang>`，預設 `zh-Hant`                                                                            |
| `meta`          | 兩邊                | 額外的 `<meta>`，逐項合併；frontmatter 寫 `null` 可以拿掉全局的某一項                                    |
| `labels.theme`  | 兩邊                | 主題切換的文字 `system`、`light`、`dark`，逐項合併                                                       |
| `components`    | `page.config.ts`    | markdown 可以用的元件，預設已有 `CtpBadge`、`CtpButton`、`CtpCard`、`CtpEmptyState`、`CtpIcon`、`CtpTag` |

- **meta 的寫法**：`og:`、`article:` 等 Open Graph 開頭的名稱寫成 `<meta property>`，其他寫成 `<meta name>`。值是清單時，`property` 會重複寫出多個標籤（例如多張 `og:image`），`name` 會用逗號接成一個（例如 `keywords`）。`description`、`og:title`、`og:description` 由標題與說明產生，`meta` 裡寫了同名的項目時以 `meta` 為準。
- **og:image**：相對路徑（`./cover.png`）會由 Vite 打包並換成打包後的路徑，但社群網站的預覽需要完整網址，建議直接寫 `https://…`。
- **`page.config.ts` 要從 `@mirumo/page/config` 引入**：build 時要先在 Node 讀取全局的 `meta` 與 `lang`，才能寫進 HTML；`@mirumo/page` 會載入 CSS，在 Node 裡無法執行。
- **檢查**：型別寫錯或出現不認得的欄位時，build 會停下來並指出欄位。

- **內容先寫進 HTML**：build 時把標題與 markdown 內文直接放進 `index.html` 的 `#root`，搜尋引擎、連結預覽與關閉 JavaScript 的瀏覽器都看得到完整內容；JavaScript 載入後由 React 接手，加上主題切換與 markdown 裡的元件。`<title>` 與所有 meta 也都寫在 HTML 裡。
- **主題**：選擇存在 localStorage 的 `page:theme`。
- **開發**：dev server 的 `/` 列出所有頁面；監看 `pages/` 與 `page.config.ts`，新增或修改後自動重新整理。
- **元件**：`MarkdownPage` 是整個頁面；`PageHeader` 是標題與說明；`PageContent` 只有套上 `.page-markdown` 樣式與預設元件的 markdown 內文，explore 的內容頁也用它。`toPageMeta` 檢查 frontmatter，build 與 `apps/mkedit` 共用。
- **樣式**：`@mirumo/page/index.css` 包含 Catppuccin 與 markdown 樣式；只要 markdown 樣式時引入 `@mirumo/page/markdown.css`。
- **Vite**：跟清單一樣，指令要加 `--configLoader runner`。可以用 `page({ config: 'other.config.ts', content: 'docs' })` 指定別的設定檔與 markdown 資料夾。

## 彩蛋 `@mirumo/easter-egg`

把 ASCII 彩蛋藏在 HTML 註解裡的 Vite 外掛：打開網頁原始碼，`<!doctype html>` 下面就會看到。目前首頁（`apps/home`）使用 `defaults`。

**彩蛋**：每個彩蛋是 `packages/easter-egg/eggs/` 裡的一個 `.txt`，檔名就是名稱（英數、`-`、`_`）。內容照原樣放進 `<!--` 與 `-->` 之間，只會去掉前後的空行、每行結尾的空白，以及把 Windows 換行換成 `\n`。

```sh
pnpm --filter @mirumo/easter-egg eggs          # 在終端機印出所有彩蛋
pnpm --filter @mirumo/easter-egg eggs defaults # 只印出 defaults
```

**注入**：在 app 的 `vite.config.ts` 用名稱選一個：

```ts
import { easterEgg } from '@mirumo/easter-egg'

plugins: [react(), tailwindcss(), easterEgg('defaults')]
```

設定來自 explore / page 套件的 app（Apps 清單、專案清單、`apps/content`）用 `mergeConfig` 加上去：

```ts
export default mergeConfig(config, { plugins: [easterEgg('defaults')] })
```

| 選項       | 預設                        | 說明                                                                                          |
| ---------- | --------------------------- | --------------------------------------------------------------------------------------------- |
| `egg`      | （必填）                    | 彩蛋名稱；只傳一個字串時就是它                                                                |
| `position` | `'top'`                     | `'top'` 放在 doctype 後面（放在前面會讓頁面進入 quirks mode），`'bottom'` 放在 `</html>` 後面 |
| `dir`      | `packages/easter-egg/eggs/` | 從別的資料夾找彩蛋，例如 app 自己的                                                           |

- **檢查**：名稱不存在時會列出有哪些彩蛋；內容有 `-->`、`<!--` 或 `--!>` 會讓註解提早結束，都在建立外掛時就報錯。`pnpm test` 也會檢查 `eggs/` 裡的每個彩蛋。
- **dev**：每次請求頁面都重新讀檔，存檔後瀏覽器會自動重新整理，可以邊改邊看。
- **只有一個檔案**：`apps/home`、`apps/sm`、`apps/mkedit` 用 Vite 預設的方式載入設定，workspace 套件會直接交給 Node 執行 `.ts` 原始碼，而 Node 不會幫沒有副檔名的相對路徑補上 `.ts`。所以外掛整個寫在 `src/index.ts`，不拆檔案。

## 部署

GitHub Actions（`.github/workflows/`）：

- **`ci.yml`**：每次 push 與 PR，執行格式、lint、型別、測試，再用 `pnpm -r build` build 所有 app。
- **`pages.yml`**：push 到 `main` 時執行 `node scripts/deploy.ts` 組出 `site/`，再上傳到 GitHub Pages。

**組出網站**：`scripts/deploy.ts` build 所有要上線的 app，並照下表放進 `site/`（已在 `.gitignore`）。本機可以用 `pnpm build:site` 執行，跟 GitHub Actions 產生的內容相同；要新增或搬移路徑，改腳本裡的 `targets`。多個 app 放在同一個路徑時（例如首頁與 `apps/content` 都在根目錄）會合併，遇到同名檔案就停下來，不會互相覆蓋。

| 路徑          | 內容                                  |
| ------------- | ------------------------------------- |
| `/`           | 首頁                                  |
| `/about/` 等  | `apps/content` 的頁面，直接放在根目錄 |
| `/apps/`      | Apps 清單                             |
| `/projects/`  | 專案清單                              |
| `/likes/`     | 喜愛清單                              |
| `/sm/`        | 大字訊息                              |
| `/mkedit/`    | Markdown 編輯器                       |
| `/storybook/` | Storybook                             |

```sh
pnpm build:site                                  # build 全部並組出 site/
node scripts/deploy.ts --skip-build              # 直接用現有的 build 結果組裝
node scripts/deploy.ts --out /tmp/site           # 輸出到別的資料夾
```

> **需要的設定**：repo 的 Settings → Pages → Source 要設為 **GitHub Actions**。

兩個網站都以相對路徑建置，所以不論是部署在 `mirumodapon.github.io/mirumo.net/`，還是之後改用自訂網域的根目錄，都不需要修改設定。

## 授權與資料來源

- **天氣資料**：[Open-Meteo](https://open-meteo.com/)（CC BY 4.0）。
- **地名資料**：© [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors，透過 Nominatim 取得。
- **Icon**：[Tabler Icons](https://tabler.io/icons)（MIT）。
- **字型**：Press Start 2P、Noto Sans TC（SIL Open Font License）。

## Apps 清單

頁面本身在 `packages/explore`（`@mirumo/explore`），`apps/apps-list` 只有一份設定檔 `apps.config.ts`。

**設定**：標題、副標題、分頁標題與 app 清單，每個 app 有名稱、網址、說明、[Tabler](https://tabler.io/icons) 圖示、標籤與 badge。介面文字預設是繁體中文，可以用 `labels` 換掉其中任何一項。

```ts
import { defineExplore } from '@mirumo/explore'

export default defineExplore({
  title: 'Apps',
  subtitle: 'Mirumo 的應用',
  documentTitle: 'APPS · MIRUMO.NET',
  sort: 'name',
  labels: { empty: '找不到符合的 app' },
  apps: [/* … */],
})
```

每個 app 的寫法：

```ts
{
  name: 'Avalon',
  url: 'https://avalon.mirumo.net',
  icon: 'swords',
  description: '阿瓦隆桌遊的輔助工具',
  tags: ['工具', '遊戲'],
  badges: ['NEW', { label: 'v2', color: 'sapphire' }],
  order: 1,
}
```

- **排序**：先看 `order`，`order` 相同的項目（包含都沒有 `order` 的）再用設定檔的 `sort` 決定先後。

  1. **`order`**：分成三段，`order > 0` 在最前面，接著是沒有 `order`（或 `0`）的項目，`order < 0` 在最後；每段內數字小的排前面，所以 `-1` 是最後一個。
  2. **`sort`**：

     | `sort`                  | `order` 相同時                                                                              |
     | ----------------------- | ------------------------------------------------------------------------------------------- |
     | `'name'`（預設）        | 依名稱：數字依大小比較，例如 `App 2` 在 `App 10` 前面；不分大小寫；中文用繁體中文的排序規則 |
     | `'source'`              | 維持寫在設定檔（再來是 `content/` 檔名）的順序                                              |
     | 函式 `(a, b) => number` | 自訂，例如 `(a, b) => b.name.localeCompare(a.name)`                                         |

  `content/` 的項目跟設定檔的項目一起排序；catalog section 的先後也跟著排序結果。

- **分類**：`catalog` 相同的項目放在同一個 section，以 catalog 名稱當標題，後面附上數量。沒有 `catalog` 的項目放在最上方、沒有標題的 section；其他 section 的先後依它的第一個項目在排序後的位置。搜尋與標籤篩選後，空的 section 會隱藏，catalog 名稱也能被搜尋。

- **搜尋**：比對名稱、說明、網址、標籤與 badge，不分大小寫；用空白分開的每個字都要符合。
- **標籤**：可以多選，只顯示同時帶有所有選取標籤的 app。搜尋與標籤會寫進網址（`?q=…&tag=…`），可以直接分享。篩選列只列出最前面的 10 個標籤（依第一次出現的順序），已選取的標籤一定會顯示；數量可以用 `tagLimit` 調整。
- **Badge**：`NEW`、`BETA`、`WIP`、`HOT`、`DEPRECATED` 有預設顏色，其他文字是 mauve；也可以用 `{ label, color }` 指定 Catppuccin 的任一個 accent 色。
- **主題**：[Catppuccin](https://catppuccin.com/)（`@mirumo/catppuccin-ui`），亮色 Latte、暗色 Mocha。預設跟隨系統，右上角可以切換，選擇存在 localStorage 的 `explore:theme`。

### Markdown 項目 `content/`

清單資料夾裡的 `content/*.md`，每個檔案是一個項目，跟 `apps.config.ts` 的項目放在同一個清單裡，一起搜尋、篩選與排序。點開後在頁面內顯示 markdown 的內容（網址是 `?item=<檔名>`，瀏覽器的上一頁可以回到清單）。

```md
---
name: 使用指南
description: 第一次使用前先看
icon: book
tags: [文件]
badges: [NEW]
order: 1
catalog: 文件
url: https://example.com
---

## 開始

內文……
```

- **欄位**：跟 `apps.config.ts` 的項目相同，都可以省略；沒有 `name` 時用檔名。`url` 會變成內容頁右上角的「開啟網站」。
- **沒有內文**：frontmatter 以外是空白時，不產生內容頁，卡片直接連到 `url`，跟 `apps.config.ts` 的項目一樣；連 `url` 都沒有時，卡片不可點。欄位型別寫錯時，build 會停下來並指出檔案與欄位。
- **語法**：由 `@mirumo/markdown` 在 build 時轉成 HTML，瀏覽器不會載入 markdown-it 與 Shiki。支援的語法見下方的 `@mirumo/markdown`。
- **元件**：markdown 裡可以直接寫 `<CtpBadge color="green">NEW</CtpBadge>` 這類元件。預設可用 `CtpBadge`、`CtpButton`、`CtpCard`、`CtpEmptyState`、`CtpIcon`、`CtpTag`，其他元件用 `apps.config.ts` 的 `components` 加入。
- **圖片**：`![](./img/cover.png)` 這類相對路徑由 Vite 打包；`![](a.png =300x200)` 指定尺寸；所有圖片都會延遲載入。
- **開發**：dev server 會監看 `content/`，新增、修改或刪除檔案時自動重新整理。

**再做一個清單**：一個清單只需要四個檔案：`apps.config.ts`、`package.json`、`tsconfig.json`、`vite.config.ts`，`content/` 可有可無。複製 `apps/apps-list` 整個資料夾，改 `package.json` 的 `name` 與 `apps.config.ts` 就好；`vite.config.ts` 與 `tsconfig.json` 每個清單都一樣，不用改。

**打包**：`vite.config.ts` 只有一行，沿用 `@mirumo/explore/vite` 的設定。裡面的 `explore()` plugin 會讀 `apps.config.ts` 產生進入點，並在 HTML 加上啟動 script 與避免主題閃爍的 script，連 `index.html` 也由它提供：build 時作為虛擬的進入點，dev server 時由 middleware 回傳，所以清單資料夾裡不需要 `index.html`。要自己組 Vite 設定時，可以單獨 `import { explore } from '@mirumo/explore/vite'`，用 `explore({ config: 'other.config.ts', content: 'docs' })` 指定別的設定檔與 markdown 資料夾。

**Vite 指令要加 `--configLoader runner`**：`vite.config.ts` 會載入 workspace 裡的 TypeScript 原始碼（`@mirumo/explore/vite` 與 `@mirumo/markdown`），Vite 預設的設定載入方式會把 `@mirumo/markdown` 交給 Node 直接執行而失敗，所以清單的 `package.json` scripts 都帶著這個參數。
