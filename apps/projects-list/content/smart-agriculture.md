---
name: 智慧農業系統
description: 植物重量與澆水排程的監控平台
icon: plant-2
tags: [React, Chakra UI, Express, MQTT, PyTorch]
catalog: 學校專案
---

## 簡介

實驗室的智慧農業專案：感測裝置回報每株植物的重量，系統依排程澆水，並在後台呈現紀錄與圖表。

## 功能

- **植物管理**：建立植物並以標籤分組，可依標籤套用相同的排程。
- **澆水排程與紀錄**：設定澆水時間表，保存每次澆水的紀錄。
- **重量排程與紀錄**：定期記錄植物重量，可重新設定重量基準。
- **AI 分類**：以 LSTM 模型分析一段時間的重量變化並分類。
- **即時儀表板**：以圖表呈現重量與澆水資料，資料更新時即時推送到畫面。
- **人員管理**：管理可以登入後台的帳號。
- **多語系**：介面支援中文與英文。

## 架構

| 部分 | 技術 |
| --- | --- |
| 前端 | React、Chakra UI、TanStack Query、ApexCharts、i18next，以 Vite 建置 |
| 後端 | Express、Sequelize、MySQL、Socket.IO |
| 裝置通訊 | 內建 MQTT broker（Aedes），接收感測裝置的資料 |
| AI | PyTorch 的 LSTM 模型，由後端呼叫 Python 腳本進行分類 |

前端與後端分成兩個 repository 開發。

> [!NOTE]
> 這是實驗室的專案，原始碼不公開。
