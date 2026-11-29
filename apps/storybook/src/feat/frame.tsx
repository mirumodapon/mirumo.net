import type { Decorator } from '@storybook/react-vite'

export const withFrame: Decorator = (Story) => (
  <div
    style={{
      fontFamily: 'system-ui, sans-serif',
      color: '#111',
      background: '#fff',
      padding: 24,
      border: '1px dashed #bbb',
    }}
  >
    <Story />
  </div>
)
