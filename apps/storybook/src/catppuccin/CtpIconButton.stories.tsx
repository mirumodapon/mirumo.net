import { CtpIconButton, ctpTooltipSides } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpIconButton',
  component: CtpIconButton,
  args: { icon: 'help', label: '說明', tooltipSide: 'bottom' },
  argTypes: {
    icon: { control: 'text' },
    tooltipSide: { control: 'inline-radio', options: ctpTooltipSides },
  },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpIconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
