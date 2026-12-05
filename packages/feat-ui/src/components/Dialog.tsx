import { useEffect, useImperativeHandle, useRef, type ComponentProps } from 'react'
import { isOutsideRect } from '../lib/backdrop'

export type DialogProps = Omit<ComponentProps<'dialog'>, 'open'> & {
  open: boolean
  closeOnBackdrop?: boolean
}

export function Dialog({ open, closeOnBackdrop = false, ref, onClick, ...props }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useImperativeHandle(ref, () => dialogRef.current as HTMLDialogElement)

  useEffect(() => {
    const node = dialogRef.current
    if (!node) return
    if (open && !node.open) node.showModal()
    if (!open && node.open) node.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClick={(event) => {
        onClick?.(event)
        const node = dialogRef.current
        if (!closeOnBackdrop || !node || event.target !== node) return
        if (isOutsideRect(node.getBoundingClientRect(), event.clientX, event.clientY)) node.close()
      }}
      {...props}
    />
  )
}
