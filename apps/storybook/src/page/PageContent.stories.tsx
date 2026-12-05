import { PageContent } from '@mirumo/page'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from '../catppuccin/flavors'
import { sampleHtml } from '../markdown/sample'

const meta = {
  title: 'Page/PageContent',
  component: PageContent,
  args: { html: sampleHtml, className: 'ctp:w-full' },
  argTypes: { html: { control: 'text' }, components: { control: false } },
  decorators: [withFlavors],
} satisfies Meta<typeof PageContent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
