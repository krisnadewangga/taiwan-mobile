import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { MAX_QTY, getQty, parseQty, totalPrice, totalQuantity } from './cartReducer.js'
import { useToast } from '../components/ToastProvider.jsx'
import { STRINGS } from '../strings.js'

export function useCart() {
  const cart = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const { notify } = useToast()

  const addItem = useCallback(
    (product) => {
      if (getQty(cart, product.id) >= MAX_QTY) {
        notify(STRINGS.toastMax(MAX_QTY), 'warning')
        return
      }
      dispatch({ type: 'ADD', product, qty: 1 })
      notify(STRINGS.toastAdded(product.name), 'success')
    },
    [cart, dispatch, notify],
  )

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
    [dispatch, notify],
  )

  const removeItem = useCallback(
    (id) => {
      const item = cart.items.find((i) => i.id === id)
      dispatch({ type: 'REMOVE', id })
      if (item) notify(STRINGS.toastRemoved(item.name), 'info')
    },
    [cart, dispatch, notify],
  )

  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), [dispatch])

  return useMemo(
    () => ({
      items: cart.items,
      totalQuantity: totalQuantity(cart),
      totalPrice: totalPrice(cart),
      addItem,
      setQty,
      removeItem,
      clear,
    }),
    [cart, addItem, setQty, removeItem, clear],
  )
}
