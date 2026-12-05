import { definePage, MarkdownPage } from '@mirumo/page'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { sampleHtml } from '../markdown/sample'

const meta = {
  title: 'Page/MarkdownPage',
  component: MarkdownPage,
  parameters: { layout: 'fullscreen' },
  args: {
    config: definePage({ back: { href: '#', label: '首頁' } }),
    document: { title: '關於', description: '一頁 markdown 的範例', html: sampleHtml },
  },
} satisfies Meta<typeof MarkdownPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutBackLink: Story = { args: { config: {} } }

export const TitleOnly: Story = {
  args: { document: { title: '關於', html: '<p>只有標題與一段文字。</p>' } },
}
