import { useEffect, useRef, useState } from 'react'
import { useCart } from '../cart/useCart.js'
import { useToast } from './ToastProvider.jsx'
import CartItem from './CartItem.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'
import { formatPrice } from '../utils/format.js'
import { STRINGS } from '../strings.js'

export default function CartPanel({ open, onClose }) {
  const { items, totalQuantity, totalPrice, removeItem, clear } = useCart()
  const { notify } = useToast()
  const closeButtonRef = useRef(null)
  // One dialog at a time: { type: 'remove', item } | { type: 'checkout' } | null
  const [dialog, setDialog] = useState(null)

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  const close = () => setDialog(null)

  function confirmRemove() {
    removeItem(dialog.item.id)
    close()
  }

  function confirmCheckout() {
    clear()
    close()
    notify(STRINGS.toastOrder, 'success')
  }

  return (
    <div
      className={`fixed inset-0 z-40 transition-[visibility] duration-300 ${open ? 'visible' : 'invisible'}`}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        className={`absolute inset-0 size-full cursor-default bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        aria-label={STRINGS.closeCart}
        tabIndex={-1}
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal={open}
        aria-labelledby="cart-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-white shadow-2xl transition-transform duration-300 motion-reduce:transition-none ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-5">
          <div>
            <h2 id="cart-title" className="text-lg font-extrabold tracking-tight text-slate-900">{STRINGS.cartTitle}</h2>
            <p className="mt-0.5 text-xs text-slate-500">{STRINGS.cartItems(totalQuantity)}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="grid size-9 place-items-center rounded-lg text-2xl leading-none text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label={STRINGS.closeCart}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <span className="mb-3 block text-4xl" aria-hidden="true">🛍️</span>
              <p className="text-sm text-slate-500">{STRINGS.cartEmpty}</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRequestRemove={(it) => setDialog({ type: 'remove', item: it })}
                />
              ))}
            </ul>
          )}
        </div>

        <div className="shrink-0 border-t border-slate-200 bg-white px-5 pb-6 pt-4">
          <dl className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <dt className="text-slate-500">{STRINGS.totalQuantity}</dt>
              <dd className="font-bold text-slate-800" data-testid="total-quantity">{totalQuantity}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-sm font-semibold text-slate-600">{STRINGS.totalPrice}</dt>
              <dd className="text-xl font-black tracking-tight text-[#e25959]">{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="mt-4 w-full rounded-lg bg-[#ff6b6b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#f45d5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f45d5d] disabled:cursor-not-allowed disabled:opacity-40"
            disabled={items.length === 0}
            onClick={() => setDialog({ type: 'checkout' })}
          >
            {STRINGS.checkout}
          </button>
        </div>

        <ConfirmDialog
          open={dialog?.type === 'remove'}
          title={STRINGS.removeTitle}
          confirmLabel={STRINGS.remove}
          danger
          onConfirm={confirmRemove}
          onCancel={close}
        >
          {dialog?.type === 'remove' && <p>{STRINGS.removeBody(dialog.item.name)}</p>}
        </ConfirmDialog>

        <ConfirmDialog
          open={dialog?.type === 'checkout'}
          title={STRINGS.checkoutTitle}
          onConfirm={confirmCheckout}
          onCancel={close}
        >
          <ul className="mb-3 max-h-60 overflow-y-auto divide-y divide-slate-100">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3 py-2 text-sm">
                <span>{i.name} × {i.qty}</span>
                <span>{formatPrice(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-slate-100 pt-3 text-sm">
            {STRINGS.totalQuantity}: <strong>{totalQuantity}</strong> · {STRINGS.totalPrice}:{' '}
            <strong>{formatPrice(totalPrice)}</strong>
          </p>
          <p className="mt-2 text-xs text-slate-500">{STRINGS.checkoutNote}</p>
        </ConfirmDialog>
      </aside>
    </div>
  )
}
