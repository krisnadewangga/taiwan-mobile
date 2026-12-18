import { useState } from 'react'
import { useCart } from '../cart/CartContext.jsx'
import { useToast } from './ToastProvider.jsx'
import CartItem from './CartItem.jsx'
import ConfirmDialog from './ConfirmDialog.jsx'
import { formatPrice } from '../utils/format.js'
import { STRINGS } from '../strings.js'

export default function CartPanel() {
  const { items, totalQuantity, totalPrice, removeItem, clear } = useCart()
  const { notify } = useToast()
  // One dialog at a time: { type: 'remove', item } | { type: 'checkout' } | null
  const [dialog, setDialog] = useState(null)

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
    <section id="cart" className="cart" aria-labelledby="cart-title">
      <h2 id="cart-title">{STRINGS.cartTitle}</h2>

      {items.length === 0 ? (
        <p className="cart-empty">{STRINGS.cartEmpty}</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRequestRemove={(it) => setDialog({ type: 'remove', item: it })}
            />
          ))}
        </ul>
      )}

      <dl className="cart-summary">
        <div>
          <dt>{STRINGS.totalQuantity}</dt>
          <dd data-testid="total-quantity">{totalQuantity}</dd>
        </div>
        <div>
          <dt>{STRINGS.totalPrice}</dt>
          <dd>{formatPrice(totalPrice)}</dd>
        </div>
      </dl>

      <button
        type="button"
        className="btn btn-primary btn-block"
        disabled={items.length === 0}
        onClick={() => setDialog({ type: 'checkout' })}
      >
        {STRINGS.checkout}
      </button>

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
        <ul className="summary-list">
          {items.map((i) => (
            <li key={i.id}>
              <span>
                {i.name} × {i.qty}
              </span>
              <span>{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <p className="summary-total">
          {STRINGS.totalQuantity}: <strong>{totalQuantity}</strong> · {STRINGS.totalPrice}:{' '}
          <strong>{formatPrice(totalPrice)}</strong>
        </p>
        <p className="note">{STRINGS.checkoutNote}</p>
      </ConfirmDialog>
    </section>
  )
}
