import { useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties } from 'react'
import { fitText, measuredText, measureSize, type Fit } from '../lib/fit'

export type FitTextProps = Omit<
  ComponentProps<'textarea'>,
  'value' | 'defaultValue' | 'onChange' | 'className' | 'style' | 'children'
> & {
  value: string
  onChange?: (value: string) => void
  className?: string
  style?: CSSProperties
  refitKey?: unknown
}

const box: CSSProperties = { position: 'relative', overflow: 'hidden' }

const text: CSSProperties = {
  margin: 0,
  border: 0,
  font: 'inherit',
  letterSpacing: 'inherit',
  color: 'inherit',
}

const area: CSSProperties = {
  ...text,
  display: 'block',
  boxSizing: 'border-box',
  width: '100%',
  height: '100%',
  paddingLeft: 0,
  paddingRight: 0,
  resize: 'none',
  overflow: 'hidden',
  textAlign: 'center',
  background: 'transparent',
  outline: 'none',
}

const measure: CSSProperties = {
  ...text,
  position: 'absolute',
  top: 0,
  left: 0,
  visibility: 'hidden',
  padding: '0.1em',
  whiteSpace: 'pre',
  fontSize: measureSize,
}

export function FitText({
  value,
  onChange,
  className,
  style,
  refitKey,
  readOnly,
  ...props
}: FitTextProps) {
  const [fit, setFit] = useState<Fit>({ fontSize: measureSize, padding: 0 })
  const container = useRef<HTMLDivElement>(null)
  const sample = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const outer = container.current
    const span = sample.current
    if (!outer || !span) return
    const adjust = () =>
      setFit(
        fitText(
          { width: span.offsetWidth, height: span.offsetHeight },
          { width: outer.clientWidth, height: outer.clientHeight },
        ),
      )
    adjust()
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(adjust)
    observer?.observe(outer)
    void document.fonts?.ready.then(adjust)
    return () => observer?.disconnect()
  }, [value, refitKey])

  return (
    <div ref={container} className={className} style={{ ...box, ...style }}>
      <textarea
        {...props}
        value={value}
        readOnly={readOnly ?? !onChange}
        onChange={(event) => onChange?.(event.target.value)}
        style={{
          ...area,
          fontSize: fit.fontSize,
          paddingTop: fit.padding,
          paddingBottom: fit.padding,
        }}
      />
      <span ref={sample} aria-hidden style={measure}>
        {measuredText(value)}
      </span>
    </div>
  )
}
