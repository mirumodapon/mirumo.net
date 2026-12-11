import { defineExplore } from '@mirumo/explore'

export default defineExplore({
  title: 'Apps',
  subtitle: 'Mirumo Likes...',
  documentTitle: 'APPS · MIRUMO.NET',
  labels: { searchLabel: '搜尋', empty: '找不到符合的項目' },
  apps: [
    {
      name: 'Wezterm',
      url: 'https://wezterm.org/',
      icon: 'terminal-2',
      description: 'A GPU-accelerated cross-platform terminal emulator and multiplexer',
      tags: ['Terminal'],
    },
    {
      name: 'Vimma',
      url: 'https://vimma.dev/',
      icon: 'browser',
      description:
        'A keyboard-first browser for people who live in the terminal. Built on Firefox.',
      tags: ['Browser'],
    },
    {
      name: 'Catppuccin',
      url: 'https://catppuccin.com/',
      icon: 'palette',
      description: 'Soothing pastel theme for the high-spirited!',
      tags: ['Theme'],
    },
    {
      name: 'Neovim',
      url: 'https://neovim.io/',
      icon: 'code',
      description: 'Hyperextensible Vim-based text editor',
      tags: ['Editor'],
    },
    {
      name: 'tmux',
      url: 'https://github.com/tmux/tmux',
      icon: 'layout-columns',
      description: 'A terminal multiplexer',
      tags: ['Terminal'],
    },
  ],
})
