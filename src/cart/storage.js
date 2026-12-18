import { initialState, parseQty, clampQty, MIN_QTY } from './cartReducer.js'

const KEY = 'tm-cart-v1'

export function loadCart() {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return initialState
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.items)) return initialState

    const items = parsed.items
      .filter(
        (i) =>
          i &&
          typeof i.id === 'string' &&
          typeof i.name === 'string' &&
          Number.isFinite(i.price),
      )
      .map((i) => {
        const qty = parseQty(i.qty)
        return { ...i, qty: clampQty(qty === null ? MIN_QTY : qty) }
      })
    return { items }
  } catch {
    return initialState
  }
}

export function saveCart(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage may be unavailable (private mode, quota): the cart still works.
  }
}
