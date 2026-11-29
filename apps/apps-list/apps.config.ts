import type { AppEntry } from './src/apps'

export default [
  {
    name: 'Blog',
    url: 'https://blog.mirumo.net',
    icon: 'brand-blogger',
    description: '技術筆記與日常記錄',
    tags: ['寫作'],
  },
  {
    name: 'Social',
    url: 'https://social.mirumo.net',
    icon: 'message-circle',
    description: '個人的社群動態',
    tags: ['社群'],
  },
  {
    name: 'Travel Billing',
    url: 'https://billing.mirumo.net',
    icon: 'moneybag-edit',
    description: '旅行時多人分帳',
    tags: ['工具', '旅行'],
    badges: ['BETA'],
  },
  {
    name: 'Avalon',
    url: 'https://avalon.mirumo.net',
    icon: 'swords',
    description: '阿瓦隆桌遊的輔助工具',
    tags: ['工具', '遊戲'],
    badges: ['NEW'],
  },
  {
    name: 'Home',
    url: '../',
    icon: 'home',
    description: '街機風格的個人首頁',
    tags: ['首頁'],
  },
] satisfies AppEntry[]
