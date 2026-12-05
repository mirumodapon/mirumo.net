import { PageHeader } from '@mirumo/page'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from '../catppuccin/flavors'

const meta = {
  title: 'Page/PageHeader',
  component: PageHeader,
  args: { title: '關於', description: '嗨，我是咪路', back: { href: '#', label: '首頁' } },
  decorators: [withFlavors],
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const TitleOnly: Story = {
  args: { description: undefined, back: undefined },
}
