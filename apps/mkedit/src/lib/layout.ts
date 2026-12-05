export const layout = {
  shell:
    'ctp:flex ctp:h-dvh ctp:flex-col ctp:bg-base ctp:font-sans ctp:text-text ctp:antialiased ctp:selection:bg-mauve/30',
  toolbar:
    'ctp:flex ctp:flex-wrap ctp:items-center ctp:gap-2 ctp:border-b ctp:border-surface0 ctp:bg-mantle ctp:px-3 ctp:py-2',
  brand: 'ctp:mr-1 ctp:flex ctp:items-center ctp:gap-1.5 ctp:font-bold ctp:text-mauve',
  name: 'ctp:w-40 ctp:min-w-0 ctp:flex-1 ctp:rounded-lg ctp:border ctp:border-surface1 ctp:bg-base ctp:px-2.5 ctp:py-1.5 ctp:text-sm ctp:text-text ctp:outline-none ctp:focus:border-mauve ctp:sm:max-w-64 ctp:sm:flex-none',
  spacer: 'ctp:hidden ctp:flex-1 ctp:sm:block',
  views: 'ctp:flex ctp:rounded-lg ctp:border ctp:border-surface1 ctp:p-0.5',
  view: 'ctp:flex ctp:cursor-pointer ctp:items-center ctp:gap-1 ctp:rounded-md ctp:px-2 ctp:py-1 ctp:text-sm ctp:text-subtext1 ctp:transition ctp:hover:text-text',
  viewActive: 'ctp:bg-surface0 ctp:text-text',
  panes: 'ctp:flex ctp:min-h-0 ctp:flex-1',
  editor: 'mkedit-editor ctp:min-w-0 ctp:flex-1 ctp:overflow-hidden',
  divider: 'ctp:w-px ctp:bg-surface0',
  preview: 'ctp:min-w-0 ctp:flex-1 ctp:overflow-y-auto',
  previewBody: 'ctp:mx-auto ctp:flex ctp:max-w-3xl ctp:flex-col ctp:gap-8 ctp:px-6 ctp:py-8',
  menu: 'ctp:relative',
  menuPanel:
    'ctp:absolute ctp:top-full ctp:left-0 ctp:z-20 ctp:mt-1 ctp:flex ctp:w-56 ctp:flex-col ctp:gap-2 ctp:rounded-lg ctp:border ctp:border-surface1 ctp:bg-mantle ctp:p-1.5 ctp:shadow-lg',
  menuGroup: 'ctp:px-2 ctp:pt-1 ctp:text-xs ctp:font-bold ctp:text-overlay1',
  menuItem:
    'ctp:flex ctp:w-full ctp:cursor-pointer ctp:items-center ctp:justify-between ctp:gap-3 ctp:rounded-md ctp:px-2 ctp:py-1.5 ctp:text-left ctp:text-sm ctp:text-text ctp:hover:bg-surface0 ctp:focus-visible:bg-surface0 ctp:focus-visible:outline-none',
  menuSyntax: 'ctp:font-mono ctp:text-xs ctp:text-overlay1',
  status: 'ctp:text-sm ctp:text-overlay1',
  error:
    'ctp:flex ctp:items-start ctp:gap-2 ctp:rounded-lg ctp:border ctp:border-red/40 ctp:bg-red/10 ctp:px-3 ctp:py-2 ctp:text-sm ctp:text-red',
} as const
