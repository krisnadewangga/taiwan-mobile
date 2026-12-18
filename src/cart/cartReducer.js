// Pure cart logic. No React, no browser APIs: easy to unit test.
export const MIN_QTY = 1
export const MAX_QTY = 5

export const initialState = { items: [] }

/**
 * Parse a quantity coming from user input.
 * Returns an integer, or null when the value is not a usable whole number.
 */
export function parseQty(value) {
  if (typeof value === 'number') {
    return Number.isInteger(value) ? value : null
  }
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!/^-?\d+$/.test(trimmed)) return null
  return Number.parseInt(trimmed, 10)
}

export function clampQty(qty) {
  return Math.min(MAX_QTY, Math.max(MIN_QTY, qty))
}

/** Quantity of a product currently in the cart (0 if absent). */
export function getQty(state, id) {
  return state.items.find((item) => item.id === id)?.qty ?? 0
}

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD': {
      const { product } = action
      const amount = parseQty(action.qty ?? 1)
      if (!product || amount === null || amount < 1) return state

      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        // Same product again: merge into one line, capped at MAX_QTY.
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, qty: clampQty(item.qty + amount) }
              : item,
          ),
        }
      }
      return {
        items: [
          ...state.items,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            qty: clampQty(amount),
          },
        ],
      }
    }

    case 'SET_QTY': {
      const qty = parseQty(action.qty)
      // Invalid input or anything below MIN_QTY leaves the cart untouched.
      // Removing an item is a separate, confirmed action (REMOVE).
      if (qty === null || qty < MIN_QTY) return state
      return {
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, qty: clampQty(qty) } : item,
        ),
      }
    }

    case 'REMOVE':
      return { items: state.items.filter((item) => item.id !== action.id) }

    case 'CLEAR':
      return initialState

    default:
      return state
  }
}

// Derived values: never stored, always computed from items.
export function totalQuantity(state) {
  return state.items.reduce((sum, item) => sum + item.qty, 0)
}

export function totalPrice(state) {
  return state.items.reduce((sum, item) => sum + item.price * item.qty, 0)
}
