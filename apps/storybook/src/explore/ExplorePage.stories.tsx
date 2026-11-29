import { defineExplore, ExplorePage } from '@mirumo/explore'
import type { Meta, StoryObj } from '@storybook/react-vite'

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

const meta = {
  title: 'Explore/ExplorePage',
  component: ExplorePage,
  args: { config },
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
