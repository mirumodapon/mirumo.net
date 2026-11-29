---
name: 專題資料上傳系統
description: 讓學生上傳專題資料的系統
icon: file-upload
tags: [Vue, Express, MariaDB]
catalog: 學校專案
---

## 簡介

讓學生上傳專題資料、由系上集中收件的網站，2022 年開發。

## 功能

- **帳號登入**：以帳號密碼登入，登入狀態用 JWT 保存。
- **資料上傳**：學生上傳專題的相關檔案。

## 技術

| 部分   | 技術                                       |
| ------ | ------------------------------------------ |
| 前端   | Vue 3、Vue Router、Vuex，以 Vite 建置      |
| 後端   | Express、Passport、JWT、express-fileupload |
| 資料庫 | MariaDB                                    |

前端與後端是兩個獨立的 repository，由一個主 repository 以 git submodule 組合。

> [!NOTE]
> 這是學校內部使用的系統，原始碼不公開。
