import { CtpBadge, CtpCard, CtpTag } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpCard',
  component: CtpCard,
  args: {
    title: 'Travel Billing',
    href: '#',
    icon: 'moneybag-edit',
    description: '旅行時多人分帳',
    className: 'ctp:w-72',
  },
  argTypes: {
    icon: { control: 'text' },
    href: { control: 'text' },
  },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpCard>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithBadgesAndTags: Story = {
  args: {
    badges: <CtpBadge color="peach">BETA</CtpBadge>,
    children: (
      <div className="ctp:flex ctp:gap-1.5">
        <CtpTag size="sm" label="工具" selected />
        <CtpTag size="sm" label="旅行" />
      </div>
    ),
  },
}

export const WithoutLink: Story = { args: { href: undefined } }

export const WithoutIcon: Story = { args: { icon: undefined } }

export const LongTitle: Story = {
  args: {
    title: '一個名字非常非常非常長的項目，長到一行放不下 Very Long Title',
    badges: <CtpBadge color="green">NEW</CtpBadge>,
  },
}
