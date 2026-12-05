import { CtpIconButton } from '@mirumo/catppuccin-ui'
import { Dialog } from '@mirumo/feat-ui'
import { PageContent } from '@mirumo/page'
import { clsx } from 'clsx'
import { Fragment, useId, useState } from 'react'
import { useHelpExamples, type HelpExamples } from '../hooks/useHelpExamples'
import {
  basicSyntax,
  extendedSyntax,
  helpTabs,
  shortcutGroups,
  type HelpExample,
  type HelpTab,
} from '../lib/help'
import { currentPlatform, isApple, keyParts } from '../lib/keys'
import { labels } from '../lib/labels'
import { layout } from '../lib/layout'

export type HelpDialogProps = {
  open: boolean
  onClose: () => void
  apple?: boolean
  initialTab?: HelpTab
}

function Inline({ text }: { text: string }) {
  return text.split(/`([^`]+)`/).map((part, index) =>
    index % 2 ? (
      <code key={index} className={layout.helpCode}>
        {part}
      </code>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}

function Example({ example, html }: { example: HelpExample; html?: string }) {
  const rendered = example.render !== false
  return (
    <article className={layout.helpExample}>
      <h3 className={layout.helpTitle}>{example.title}</h3>
      {example.note && (
        <p className={layout.helpNote}>
          <Inline text={example.note} />
        </p>
      )}
      <div className={clsx(layout.helpPair, rendered && layout.helpPairSplit)}>
        <pre className={layout.helpSource}>
          <code>{example.syntax}</code>
        </pre>
        {rendered && (
          <div className={layout.helpResult}>
            {html === undefined ? (
              <p className={layout.status}>{labels.loading}</p>
            ) : (
              <PageContent html={html} />
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function Examples({ list, examples }: { list: HelpExample[]; examples?: HelpExamples }) {
  return (
    <div className={layout.helpList}>
      {list.map((example) => (
        <Example key={example.id} example={example} html={examples?.[example.id]} />
      ))}
    </div>
  )
}

function Shortcuts({ apple }: { apple: boolean }) {
  return (
    <div className={layout.helpList}>
      {shortcutGroups.map((group) => (
        <section key={group.label} className={layout.helpExample}>
          <h3 className={layout.helpTitle}>{group.label}</h3>
          <dl className={layout.helpKeys}>
            {group.items.map((item) => (
              <div key={item.key} className={layout.helpKeyRow}>
                <dt className={layout.helpKeyCombo}>
                  {keyParts(item, apple).map((part, index) => (
                    <kbd key={index} className={layout.helpKbd}>
                      {part}
                    </kbd>
                  ))}
                </dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}

export function HelpDialog({
  open,
  onClose,
  apple = isApple(currentPlatform()),
  initialTab = 'basic',
}: HelpDialogProps) {
  const [tab, setTab] = useState<HelpTab>(initialTab)
  const examples = useHelpExamples(open && tab !== 'shortcuts')
  const title = useId()
  return (
    <Dialog
      open={open}
      onClose={onClose}
      closeOnBackdrop
      aria-labelledby={title}
      className={layout.helpDialog}
    >
      <header className={layout.helpHeader}>
        <h2 id={title} className={layout.helpHeading}>
          {labels.help}
        </h2>
        <div role="group" aria-label={labels.helpSections} className={layout.views}>
          {helpTabs.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === tab}
              onClick={() => setTab(option.id)}
              className={clsx(layout.view, option.id === tab && layout.viewActive)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <CtpIconButton icon="x" label={labels.close} tooltipSide="bottom" onClick={onClose} />
      </header>
      <div className={layout.helpBody}>
        {tab === 'basic' && <Examples list={basicSyntax} examples={examples} />}
        {tab === 'extended' && <Examples list={extendedSyntax} examples={examples} />}
        {tab === 'shortcuts' && <Shortcuts apple={apple} />}
      </div>
    </Dialog>
  )
}
