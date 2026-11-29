import { CtpButton, ctpButtonVariants } from '@mirumo/catppuccin-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from './flavors'

const meta = {
  title: 'Catppuccin/CtpButton',
  component: CtpButton,
  args: { children: '跟隨系統', prefix: 'device-desktop', variant: 'outline' },
  argTypes: {
    variant: { control: 'inline-radio', options: ctpButtonVariants },
    prefix: { control: 'text' },
  },
  decorators: [withFlavors],
} satisfies Meta<typeof CtpButton>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variant: Story = {
  argTypes: { variant: { control: false } },
  render: (args) => (
    <>
      {ctpButtonVariants.map((variant) => (
        <CtpButton key={variant} {...args} variant={variant}>
          {variant}
        </CtpButton>
      ))}
    </>
  ),
}

export const Disabled: Story = { args: { disabled: true } }
