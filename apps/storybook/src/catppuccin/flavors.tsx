import type { Decorator } from '@storybook/react-vite'

const flavors = [
  { theme: 'light', name: 'Latte' },
  { theme: 'dark', name: 'Mocha' },
] as const

export const withFlavors: Decorator = (Story) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
    {flavors.map(({ theme, name }) => (
      <div
        key={theme}
        data-theme={theme}
        className="ctp:flex ctp:flex-col ctp:gap-3 ctp:bg-base ctp:p-6 ctp:font-sans ctp:text-text"
      >
        <span className="ctp:text-xs ctp:font-bold ctp:tracking-widest ctp:text-overlay1">
          {name.toUpperCase()}
        </span>
        <div className="ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-3">
          <Story />
        </div>
      </div>
    ))}
  </div>
)
