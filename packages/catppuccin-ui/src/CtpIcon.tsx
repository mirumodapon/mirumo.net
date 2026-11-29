import { clsx } from 'clsx'
import type { ComponentProps } from 'react'

export type CtpIconProps = Omit<ComponentProps<'i'>, 'children'> & {
  name: string
}

export function CtpIcon({ name, className, ...props }: CtpIconProps) {
  return <i className={clsx('ti', `ti-${name}`, className)} aria-hidden {...props} />
}
