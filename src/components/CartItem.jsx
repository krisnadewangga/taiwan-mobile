import { useEffect, useState } from 'react'
import { MAX_QTY, MIN_QTY } from '../cart/cartReducer.js'
import { useCart } from '../cart/useCart.js'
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
    <li className="flex gap-2.5 py-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-50 text-xl" aria-hidden="true">
        {item.emoji}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold leading-5 text-slate-800">{item.name}</p>
        <p className="mb-2 mt-1 text-xs text-slate-500">
          {formatPrice(item.price)} × {item.qty} = <strong>{formatPrice(item.price * item.qty)}</strong>
        </p>
        <div className="inline-flex items-center gap-1">
          <button type="button" className="grid size-7 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600" aria-label={STRINGS.decrease} onClick={decrease}>
            −
          </button>
          <input
            className="h-7 w-10 rounded-lg border border-slate-200 text-center text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10"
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
            className="grid size-7 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600 disabled:opacity-40"
            aria-label={STRINGS.increase}
            disabled={item.qty >= MAX_QTY}
            onClick={() => setQty(item.id, item.qty + 1)}
          >
            +
          </button>
        </div>
      </div>
      <button type="button" className="self-start rounded-md px-1.5 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50" onClick={() => onRequestRemove(item)}>
        {STRINGS.remove}
      </button>
    </li>
  )
}
