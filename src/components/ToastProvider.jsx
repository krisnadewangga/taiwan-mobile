import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { STRINGS } from '../strings.js'

const ToastContext = createContext(null)
const DURATION_MS = 3000

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(1)
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id))
    timers.current.delete(id)
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const notify = useCallback(
    (message, type = 'success') => {
      const id = nextId.current++
      setToasts((list) => [...list.slice(-3), { id, message, type }])
      timers.current.set(id, setTimeout(() => dismiss(id), DURATION_MS))
    },
    [dismiss],
  )

  useEffect(() => {
    const map = timers.current
    return () => map.forEach((t) => clearTimeout(t))
  }, [])

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex max-w-[calc(100vw-32px)] flex-col gap-2" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-xl shadow-slate-900/15 ${
              t.type === 'warning' ? 'bg-amber-700' : t.type === 'info' ? 'bg-slate-700' : 'bg-emerald-700'
            }`}
          >
            <span className="max-w-72">{t.message}</span>
            <button
              type="button"
              className="rounded-md px-1 text-lg leading-none text-white/80 hover:bg-white/10 hover:text-white"
              aria-label={STRINGS.dismissNotification}
              onClick={() => dismiss(t.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
