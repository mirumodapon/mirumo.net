import { CtpTag, ctpTagSizes } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpTag',
  component: CtpTag,
  args: { label: '工具', count: 2, selected: false, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ctpTagSizes } },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpTag>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  argTypes: { selected: { control: false } },
  render: function Render(args) {
    const [selected, setSelected] = useState(false)
    return <CtpTag {...args} selected={selected} onClick={() => setSelected(!selected)} />
  },
}

export const Size: Story = {
  argTypes: { size: { control: false } },
  render: (args) => (
    <>
      {ctpTagSizes.map((size) => (
        <CtpTag key={size} {...args} size={size} label={size} />
      ))}
    </>
  ),
}

export const Selected: Story = { args: { selected: true } }

export const Disabled: Story = { args: { count: 0, disabled: true } }

export const WithoutCount: Story = { args: { count: undefined } }
