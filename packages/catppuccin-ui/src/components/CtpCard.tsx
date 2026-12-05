import { clsx } from 'clsx'
import type { ComponentProps, ReactNode } from 'react'
import { CtpIcon } from './CtpIcon'

export type CtpCardProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: ReactNode
  href?: string
  icon?: string
  badges?: ReactNode
  description?: ReactNode
  linkProps?: Omit<ComponentProps<'a'>, 'href' | 'children'>
}

const titleClass = 'ctp:min-w-0 ctp:truncate ctp:font-bold ctp:text-text'

export function CtpCard({
  title,
  href,
  icon,
  badges,
  description,
  linkProps,
  className,
  children,
  ...props
}: CtpCardProps) {
  const fullTitle = typeof title === 'string' ? title : undefined
  return (
    <div
      className={clsx(
        'ctp:group ctp:relative ctp:flex ctp:flex-col ctp:gap-3 ctp:rounded-xl ctp:border ctp:border-surface0 ctp:bg-mantle ctp:p-4 ctp:transition ctp:focus-within:border-mauve',
        href && 'ctp:hover:border-mauve/60 ctp:hover:bg-surface0/40',
        className,
      )}
      {...props}
    >
      <div className="ctp:flex ctp:items-start ctp:gap-3">
        {icon && (
          <span className="ctp:grid ctp:size-10 ctp:shrink-0 ctp:place-items-center ctp:rounded-lg ctp:bg-surface0 ctp:text-xl ctp:text-mauve">
            <CtpIcon name={icon} />
          </span>
        )}
        <div className="ctp:min-w-0 ctp:flex-1">
          <div className="ctp:flex ctp:items-center ctp:gap-1.5">
            {href ? (
              <a
                title={fullTitle}
                {...linkProps}
                href={href}
                className={clsx(
                  titleClass,
                  'ctp:outline-none ctp:after:absolute ctp:after:inset-0 ctp:after:rounded-xl',
                  linkProps?.className,
                )}
              >
                {title}
              </a>
            ) : (
              <span title={fullTitle} className={titleClass}>
                {title}
              </span>
            )}
            {badges && (
              <span className="ctp:flex ctp:shrink-0 ctp:items-center ctp:gap-1.5">{badges}</span>
            )}
          </div>
          {description && <p className="ctp:mt-1 ctp:text-sm ctp:text-subtext0">{description}</p>}
        </div>
        {href && (
          <CtpIcon
            name="arrow-up-right"
            className="ctp:text-overlay1 ctp:transition ctp:group-hover:text-mauve"
          />
        )}
      </div>
      {children && <div className="ctp:relative ctp:z-10">{children}</div>}
    </div>
  )
}
