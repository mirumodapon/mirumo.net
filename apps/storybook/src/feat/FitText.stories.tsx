import { FitText } from '@mirumo/feat-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { withFrame } from './frame'

const meta = {
  title: 'Feat/FitText',
  component: FitText,
  args: {
    value: 'HELLO\nWORLD',
    'aria-label': 'Message',
    style: { width: '100%', height: 320, fontFamily: 'system-ui, sans-serif' },
  },
  decorators: [withFrame],
} satisfies Meta<typeof FitText>

export default meta
type Story = StoryObj<typeof meta>

export const Editable: Story = {
  argTypes: { value: { control: false } },
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return <FitText {...args} value={value} onChange={setValue} />
  },
}

export const ReadOnly: Story = {}

export const Box: Story = {
  argTypes: { style: { control: false } },
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      {[
        { width: 320, height: 120 },
        { width: 160, height: 240 },
        { width: 240, height: 240 },
      ].map((size) => (
        <FitText
          key={`${size.width}x${size.height}`}
          {...args}
          style={{ ...args.style, ...size, background: '#f3f3f3' }}
        />
      ))}
    </div>
  ),
}

export const Styled: Story = {
  args: {
    style: {
      width: '100%',
      height: 320,
      fontFamily: 'Georgia, serif',
      fontWeight: 700,
      fontStyle: 'italic',
      color: '#ffd23f',
      background: '#111',
    },
  },
}
