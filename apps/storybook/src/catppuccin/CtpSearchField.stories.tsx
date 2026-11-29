import { CtpSearchField } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpSearchField',
  component: CtpSearchField,
  args: {
    value: '',
    onChange: () => {},
    placeholder: '搜尋名稱、說明、標籤或 badge',
    'aria-label': '搜尋 apps',
    suffix: '5 / 5',
    className: 'ctp:w-full',
  },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpSearchField>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  argTypes: { value: { control: false } },
  render: function Render(args) {
    const [value, setValue] = useState('')
    return <CtpSearchField {...args} value={value} onChange={setValue} />
  },
}

export const Filled: Story = { args: { value: 'avalon', suffix: '1 / 5' } }

export const WithoutSuffix: Story = { args: { suffix: undefined } }
