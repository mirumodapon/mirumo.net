import { CtpIcon } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from './flavors'

const names = ['search', 'sun', 'moon', 'device-desktop', 'x', 'arrow-up-right', 'mood-empty']
const colors = ['text', 'mauve', 'lavender', 'green', 'peach', 'red']

const meta = {
  title: 'Catppuccin/CtpIcon',
  component: CtpIcon,
  args: { name: 'search', className: 'ctp:text-2xl' },
  argTypes: { name: { control: 'text' } },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Name: Story = {
  argTypes: { name: { control: false } },
  render: (args) => (
    <>
      {names.map((name) => (
        <CtpIcon key={name} {...args} name={name} title={name} />
      ))}
    </>
  ),
}

export const Color: Story = {
  render: (args) => (
    <>
      {colors.map((color) => (
        <span key={color} style={{ color: `var(--ctp-color-${color})` }}>
          <CtpIcon {...args} />
        </span>
      ))}
    </>
  ),
}
