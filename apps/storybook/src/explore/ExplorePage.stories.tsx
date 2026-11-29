import { defineExplore, ExplorePage } from '@mirumo/explore'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { sampleHtml } from '../markdown/sample'

const config = defineExplore({
  title: 'Apps',
  subtitle: 'Mirumo 的應用',
  apps: [
    {
      name: 'Blog',
      url: '#',
      icon: 'brand-blogger',
      description: '技術筆記與日常記錄',
      tags: ['寫作'],
    },
    {
      name: 'Travel Billing',
      url: '#',
      icon: 'moneybag-edit',
      description: '旅行時多人分帳',
      tags: ['工具', '旅行'],
      badges: ['BETA'],
    },
    {
      name: 'Avalon',
      url: '#',
      icon: 'swords',
      description: '阿瓦隆桌遊的輔助工具',
      tags: ['工具', '遊戲'],
      badges: ['NEW', { label: 'v2', color: 'sapphire' }],
    },
  ],
})

const content = [
  {
    slug: 'guide',
    name: '使用指南',
    description: 'Markdown 項目的範例',
    icon: 'book',
    tags: ['文件'],
    badges: ['NEW'],
    order: 0,
    url: 'https://example.com',
    html: sampleHtml,
  },
]

const meta = {
  title: 'Explore/ExplorePage',
  component: ExplorePage,
  args: { config, content },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ExplorePage>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Filtered: Story = { args: { initialFilter: { query: '', tags: ['工具'] } } }

export const Empty: Story = { args: { initialFilter: { query: 'zzz', tags: [] } } }

export const Labels: Story = {
  args: {
    config: {
      ...config,
      title: 'Tools',
      subtitle: 'Things I made',
      labels: {
        searchPlaceholder: 'Search names, descriptions, tags or badges',
        searchLabel: 'Search',
        tags: 'Tags',
        clearTags: 'Clear tags',
        empty: 'Nothing matches',
        theme: { system: 'System', light: 'Light', dark: 'Dark' },
      },
    },
  },
}

export const Item: Story = { args: { initialFilter: { query: '', tags: [], item: 'guide' } } }

export const Catalogs: Story = {
  args: {
    config: {
      ...config,
      apps: config.apps.map((app) => ({
        ...app,
        catalog: app.tags?.includes('工具') ? '工具' : undefined,
      })),
    },
    content: content.map((item) => ({ ...item, catalog: '文件' })),
  },
}
