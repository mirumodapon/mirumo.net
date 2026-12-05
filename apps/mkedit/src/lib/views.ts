export const views = ['edit', 'split', 'preview'] as const
export type View = (typeof views)[number]

export const viewIcons: Record<View, string> = {
  edit: 'pencil',
  split: 'layout-columns',
  preview: 'eye',
}

export const viewKey = 'mkedit:view'

export function availableViews(wide: boolean): readonly View[] {
  return wide ? views : views.filter((view) => view !== 'split')
}

export function effectiveView(view: View, wide: boolean): View {
  return !wide && view === 'split' ? 'edit' : view
}

export function readView(stored: string | null | undefined): View {
  return views.find((view) => view === stored) ?? 'split'
}
