import type { PageLabels, PageLink, PageMetaTags } from '../config'

export type PageMeta = {
  title: string
  description?: string
  documentTitle?: string
  lang?: string
  meta?: PageMetaTags
  back?: Partial<PageLink> | false
  labels?: PageLabels
}

export type PageDocument = PageMeta & { html: string }
