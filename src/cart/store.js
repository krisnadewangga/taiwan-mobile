import { configureStore } from '@reduxjs/toolkit'
import { cartReducer } from './cartReducer.js'
import { loadCart, saveCart } from './storage.js'

export const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: { cart: loadCart() },
})

store.subscribe(() => saveCart(store.getState().cart))
