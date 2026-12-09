import { defineExplore } from '@mirumo/explore'

export default defineExplore({
  title: 'Apps',
  subtitle: 'Mirumo 的應用',
  documentTitle: 'APPS · MIRUMO.NET',
  labels: { searchLabel: '搜尋 apps', empty: '找不到符合的 app' },
  apps: [
    {
      name: 'Travel Billing',
      url: 'https://billing.mirumo.net',
      icon: 'moneybag-edit',
      description: '單機旅行時多人分帳',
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
      name: 'Werewolf',
      url: 'https://werewolf.mirumo.net',
      icon: 'paw',
      description: '狼人殺的輔助工具',
      tags: ['工具', '遊戲'],
      badges: ['alpha'],
    },
    {
      name: 'Sync Board',
      url: 'https://mirumo.net/sync-board/',
      icon: 'scoreboard',
      description: '可遠端操作的計時器與計分板',
      tags: ['工具'],
      badges: ['RC'],
    },
    {
      name: 'Screen Message',
      url: '../sm/',
      icon: 'message-2',
      description: '全螢幕大字訊息，舉牌或投影用',
      tags: ['工具'],
    },
    {
      name: 'MKEdit',
      url: '../mkedit/',
      icon: 'markdown',
      description: 'Markdown 編輯器，即時預覽',
      tags: ['工具', '寫作'],
      badges: ['NEW'],
    },
    {
      name: 'Home',
      url: '../',
      icon: 'home',
      description: '街機風格的個人首頁',
      tags: ['首頁'],
    },
  ],
})
