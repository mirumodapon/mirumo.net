import { CtpThemeToggle } from '@mirumo/catppuccin-ui'
import { themeModes, type ThemeMode } from '@mirumo/feat-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpThemeToggle',
  component: CtpThemeToggle,
  args: { mode: 'system', onChange: () => {} },
  argTypes: {
    mode: { control: 'inline-radio', options: themeModes },
    tooltipSide: { control: 'inline-radio', options: ['top', 'bottom'] },
  },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  argTypes: { mode: { control: false } },
  render: function Render(args) {
    const [mode, setMode] = useState<ThemeMode>('system')
    return <CtpThemeToggle {...args} mode={mode} onChange={setMode} />
  },
}

export const Mode: Story = {
  argTypes: { mode: { control: false } },
  render: (args) => (
    <>
      {themeModes.map((mode) => (
        <CtpThemeToggle key={mode} {...args} mode={mode} />
      ))}
    </>
  ),
}

export const Labels: Story = {
  args: { labels: { system: 'System', light: 'Light', dark: 'Dark' } },
}

export const IconOnly: Story = {
  args: { iconOnly: true, tooltipSide: 'bottom' },
  argTypes: { mode: { control: false } },
  render: function Render(args) {
    const [mode, setMode] = useState<ThemeMode>('system')
    return <CtpThemeToggle {...args} mode={mode} onChange={setMode} />
  },
}
