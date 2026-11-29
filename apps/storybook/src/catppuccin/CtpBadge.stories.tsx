import { CtpBadge, ctpAccents } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpBadge',
  component: CtpBadge,
  args: { children: 'NEW', color: 'green' },
  argTypes: { color: { control: 'select', options: ctpAccents } },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Color: Story = {
  argTypes: { color: { control: false }, children: { control: false } },
  render: (args) => (
    <>
      {ctpAccents.map((color) => (
        <CtpBadge key={color} {...args} color={color}>
          {color.toUpperCase()}
        </CtpBadge>
      ))}
    </>
  ),
}
