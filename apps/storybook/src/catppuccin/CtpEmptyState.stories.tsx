import { CtpEmptyState } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpEmptyState',
  component: CtpEmptyState,
  args: { children: '找不到符合的 app', icon: 'mood-empty', className: 'ctp:w-full' },
  argTypes: { icon: { control: 'text' } },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpEmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Icon: Story = { args: { icon: 'search-off', children: '沒有搜尋結果' } }
