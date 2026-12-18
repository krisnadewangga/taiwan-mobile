import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import {
  MAX_QTY,
  cartReducer,
  getQty,
  parseQty,
  totalPrice,
  totalQuantity,
} from './cartReducer.js'
import { loadCart, saveCart } from './storage.js'
import { useToast } from '../components/ToastProvider.jsx'
import { STRINGS } from '../strings.js'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart)
  const { notify } = useToast()

  useEffect(() => saveCart(state), [state])

  const addItem = useCallback(
    (product) => {
      if (getQty(state, product.id) >= MAX_QTY) {
        notify(STRINGS.toastMax(MAX_QTY), 'warning')
        return
      }
      dispatch({ type: 'ADD', product, qty: 1 })
      notify(STRINGS.toastAdded(product.name), 'success')
    },
    [state, notify],
  )

  /**
   * Set a line's quantity from raw user input.
   * Returns 'ok' | 'clamped' | 'invalid' | 'remove' so the UI can react
   * (revert the input, or open the remove-confirmation dialog).
   */
  const setQty = useCallback(
    (id, raw) => {
      const qty = parseQty(raw)
      if (qty === null) return 'invalid'
      if (qty < 1) return 'remove'
      dispatch({ type: 'SET_QTY', id, qty })
      if (qty > MAX_QTY) {
        notify(STRINGS.toastMax(MAX_QTY), 'warning')
        return 'clamped'
      }
      return 'ok'
    },
    [notify],
  )

  const removeItem = useCallback(
    (id) => {
      const item = state.items.find((i) => i.id === id)
      dispatch({ type: 'REMOVE', id })
      if (item) notify(STRINGS.toastRemoved(item.name), 'info')
    },
    [state, notify],
  )

  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), [])

  const value = useMemo(
    () => ({
      items: state.items,
      totalQuantity: totalQuantity(state),
      totalPrice: totalPrice(state),
      addItem,
      setQty,
      removeItem,
      clear,
    }),
    [state, addItem, setQty, removeItem, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
