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
      className="fixed left-1/2 top-1/2 m-0 max-h-[calc(100dvh-2rem)] w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border-0 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm"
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
        <div className="p-6">
          <h2 id="dialog-title" className="mb-3 text-lg font-extrabold tracking-tight">{title}</h2>
          <div className="mb-5 text-sm leading-6 text-slate-600">{children}</div>
          <div className="flex justify-end gap-2">
            <button type="button" className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50" onClick={onCancel}>
              {STRINGS.cancel}
            </button>
            <button
              type="button"
              className={`rounded-lg px-4 py-2 text-sm font-bold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 ${danger ? 'bg-rose-600 hover:bg-rose-700 focus-visible:outline-rose-500' : 'bg-blue-600 hover:bg-blue-700 focus-visible:outline-blue-500'}`}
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
