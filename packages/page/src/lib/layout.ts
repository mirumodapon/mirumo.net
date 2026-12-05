export const layout = {
  shell:
    'ctp:min-h-dvh ctp:bg-base ctp:font-sans ctp:text-text ctp:antialiased ctp:selection:bg-mauve/30',
  main: 'ctp:mx-auto ctp:flex ctp:max-w-3xl ctp:flex-col ctp:gap-8 ctp:px-4 ctp:pt-10 ctp:pb-24 ctp:sm:px-6',
  header:
    'ctp:flex ctp:flex-wrap ctp:items-start ctp:justify-between ctp:gap-4 ctp:border-b ctp:border-surface0 ctp:pb-6',
  heading: 'ctp:flex ctp:min-w-0 ctp:flex-col ctp:gap-2',
  title: 'ctp:text-3xl ctp:font-bold ctp:text-text',
  description: 'ctp:text-subtext0',
  back: 'ctp:flex ctp:items-center ctp:gap-1.5 ctp:rounded-lg ctp:px-2 ctp:py-1.5 ctp:text-sm ctp:text-subtext1 ctp:transition ctp:hover:bg-surface0 ctp:hover:text-text',
  backIcon: 'ctp:text-[1rem]',
  theme:
    'ctp:fixed ctp:right-4 ctp:bottom-4 ctp:rounded-lg ctp:bg-base ctp:shadow-lg ctp:sm:right-6 ctp:sm:bottom-6',
  content: 'page-markdown',
} as const
