import { Dialog } from '@mirumo/feat-ui'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { withFrame } from './frame'

const panel = {
  margin: 'auto',
  padding: 24,
  border: '1px solid #ccc',
  borderRadius: 12,
  fontFamily: 'system-ui, sans-serif',
}

const meta = {
  title: 'Feat/Dialog',
  component: Dialog,
  args: { open: false, closeOnBackdrop: true, 'aria-label': 'Dialog' },
  decorators: [withFrame],
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  argTypes: { open: { control: false } },
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Open
        </button>
        <Dialog {...args} open={open} onClose={() => setOpen(false)} style={panel}>
          <form method="dialog" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ margin: 0 }}>Esc、點外面或按 Close 都會關閉，並觸發 onClose。</p>
            <button>Close</button>
          </form>
        </Dialog>
      </>
    )
  },
}

export const KeepOnBackdrop: Story = {
  ...Playground,
  args: { closeOnBackdrop: false },
}
