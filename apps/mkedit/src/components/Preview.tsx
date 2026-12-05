import { CtpIcon } from '@mirumo/catppuccin-ui'
import { PageContent, PageHeader } from '@mirumo/page'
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
  const { header, problem, html } = preview
  return (
    <>
      {failure && <Problem title={labels.renderError} message={failure} />}
      {problem && <Problem title={labels.problems[problem.kind]} message={problem.message} />}
      {header && <PageHeader {...header} />}
      <PageContent html={html} />
    </>
  )
}
