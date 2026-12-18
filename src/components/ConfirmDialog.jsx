import { useEffect, useRef } from 'react'
import { STRINGS } from '../strings.js'

/**
 * Confirmation dialog built on the native <dialog> element.
 * showModal() gives us focus trapping, Esc-to-close and a backdrop for free.
 */
export default function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel = STRINGS.confirm,
  danger = false,
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault() // let React state decide when to close
        onCancel()
      }}
      onClick={(e) => {
        // A click on the backdrop targets the <dialog> element itself.
        if (e.target === ref.current) onCancel()
      }}
    >
      {open && (
        <div className="dialog-body">
          <h2 id="dialog-title">{title}</h2>
          <div className="dialog-content">{children}</div>
          <div className="dialog-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              {STRINGS.cancel}
            </button>
            <button
              type="button"
              className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`}
              onClick={onConfirm}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
