import { useEffect, useState } from 'react'
import { MAX_QTY, MIN_QTY } from '../cart/cartReducer.js'
import { useCart } from '../cart/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import { STRINGS } from '../strings.js'

export default function CartItem({ item, onRequestRemove }) {
  const { setQty } = useCart()
  // Keep what the user is typing separate from the committed quantity.
  const [draft, setDraft] = useState(String(item.qty))

  useEffect(() => setDraft(String(item.qty)), [item.qty])

  function commit() {
    const result = setQty(item.id, draft)
    if (result === 'invalid' || result === 'remove') {
      setDraft(String(item.qty)) // revert to last valid value
      if (result === 'remove') onRequestRemove(item)
    } else if (result === 'clamped') {
      setDraft(String(MAX_QTY)) // item.qty may not change, so sync the field here
    } else {
      setDraft(String(Number.parseInt(draft, 10))) // normalise e.g. "05" -> "5"
    }
  }

  function decrease() {
    if (item.qty <= MIN_QTY) onRequestRemove(item)
    else setQty(item.id, item.qty - 1)
  }

  return (
    <li className="cart-item">
      <span className="cart-item-emoji" aria-hidden="true">
        {item.emoji}
      </span>
      <div className="cart-item-info">
        <p className="cart-item-name">{item.name}</p>
        <p className="cart-item-price">
          {formatPrice(item.price)} × {item.qty} = <strong>{formatPrice(item.price * item.qty)}</strong>
        </p>
        <div className="qty">
          <button type="button" className="qty-btn" aria-label={STRINGS.decrease} onClick={decrease}>
            −
          </button>
          <input
            className="qty-input"
            type="text"
            inputMode="numeric"
            aria-label={`${STRINGS.quantity}: ${item.name}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
              if (e.key === 'Escape') setDraft(String(item.qty))
            }}
          />
          <button
            type="button"
            className="qty-btn"
            aria-label={STRINGS.increase}
            disabled={item.qty >= MAX_QTY}
            onClick={() => setQty(item.id, item.qty + 1)}
          >
            +
          </button>
        </div>
      </div>
      <button type="button" className="link-danger" onClick={() => onRequestRemove(item)}>
        {STRINGS.remove}
      </button>
    </li>
  )
}
