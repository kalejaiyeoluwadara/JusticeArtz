import { useEffect, useRef, useState, type ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  label: string
  children: ReactNode
  wide?: boolean
}

/**
 * Accessible modal built on <dialog>: Esc closes, focus is trapped natively, backdrop click closes.
 * Closing plays an exit animation first; the last content stays mounted until it finishes.
 */
export function Modal({ open, onClose, label, children, wide }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const [kept, setKept] = useState<ReactNode>(null)
  if (open && kept !== children) setKept(children) // remember content so it can animate out

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      setClosing(false)
      d.showModal()
    }
    if (!open && d.open) setClosing(true) // .is-closing animation → onAnimationEnd closes it
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`modal${wide ? ' modal--wide' : ''}${closing ? ' is-closing' : ''}`}
      aria-label={label}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault() // animate out instead of vanishing on Esc
        onClose()
      }}
      onAnimationEnd={(e) => {
        if (e.target === ref.current && e.animationName === 'modal-out') {
          ref.current.close()
          setClosing(false)
        }
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      {open ? children : closing && kept}
    </dialog>
  )
}
