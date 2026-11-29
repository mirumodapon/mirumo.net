import { CtpBadge, CtpTag } from '@mirumo/catppuccin-ui'
import { MarkdownContent } from '@mirumo/markdown/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { withFlavors } from '../catppuccin/flavors'
import { sampleHtml } from './sample'

const meta = {
  title: 'Markdown/MarkdownContent',
  component: MarkdownContent,
  args: {
    html: sampleHtml,
    components: { CtpBadge, CtpTag },
    className: 'explore-markdown ctp:w-full',
  },
  argTypes: { html: { control: 'text' }, components: { control: false } },
  decorators: [withFlavors],
} satisfies Meta<typeof MarkdownContent>

export default meta
type Story = StoryObj<typeof meta>

export const Explore: Story = {}

export const WithoutComponents: Story = { args: { components: {} } }

export const Unstyled: Story = { args: { className: undefined } }
