import type { PageLabels, PageMetaTags } from '../config'

export type PageMeta = {
  title: string
  description?: string
  documentTitle?: string
  lang?: string
  meta?: PageMetaTags
  labels?: PageLabels
}

export type PageDocument = PageMeta & { html: string }
