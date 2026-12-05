import { CtpIcon } from '@mirumo/catppuccin-ui'
import { PageContent } from '@mirumo/page'
import type { PreviewState } from '../hooks/usePreview'
import { labels } from '../lib/labels'
import { layout } from '../lib/layout'

function Problem({ title, message }: { title: string; message: string }) {
  return (
    <div role="alert" className={layout.error}>
      <CtpIcon name="alert-triangle" className="ctp:mt-0.5 ctp:text-[1rem]" />
      <span>
        {title}：{message}
      </span>
    </div>
  )
}

export function Preview({ preview, failure }: PreviewState) {
  if (!preview) {
    return failure ? (
      <Problem title={labels.renderError} message={failure} />
    ) : (
      <p className={layout.status}>{labels.loading}</p>
    )
  }
  return (
    <>
      {failure && <Problem title={labels.renderError} message={failure} />}
      {preview.error && <Problem title={labels.frontmatterError} message={preview.error} />}
      {(preview.title || preview.description) && (
        <header className={layout.header}>
          {preview.title && <h1 className={layout.title}>{preview.title}</h1>}
          {preview.description && <p className={layout.description}>{preview.description}</p>}
        </header>
      )}
      <PageContent html={preview.html} />
    </>
  )
}
