import { describe, expect, it } from 'vitest'
import {
  MAX_QTY,
  cartReducer,
  clampQty,
  getQty,
  initialState,
  parseQty,
  totalPrice,
  totalQuantity,
} from './cartReducer.js'

const A = { id: 'a', name: 'Case', price: 100, emoji: '📱' }
const B = { id: 'b', name: 'Charger', price: 250, emoji: '🔌' }

const add = (state, product, qty) => cartReducer(state, { type: 'ADD', product, qty })

describe('parseQty / clampQty', () => {
  it('parses whole numbers from strings and numbers', () => {
    expect(parseQty('3')).toBe(3)
    expect(parseQty(' 4 ')).toBe(4)
    expect(parseQty('05')).toBe(5)
    expect(parseQty(2)).toBe(2)
  })
  it('rejects anything that is not a whole number', () => {
    for (const bad of ['', 'abc', '1.5', '2e3', null, undefined, NaN, 1.5, {}]) {
      expect(parseQty(bad)).toBeNull()
    }
  })
  it('clamps to the 1..MAX_QTY range', () => {
    expect(clampQty(0)).toBe(1)
    expect(clampQty(3)).toBe(3)
    expect(clampQty(99)).toBe(MAX_QTY)
  })
})

describe('ADD', () => {
  it('adds a new product with quantity 1', () => {
    const s = add(initialState, A)
    expect(s.items).toHaveLength(1)
    expect(getQty(s, 'a')).toBe(1)
  })
  it('merges the same product into one line (2 + 3 = 5)', () => {
    let s = add(initialState, A, 2)
    s = add(s, A, 3)
    expect(s.items).toHaveLength(1)
    expect(getQty(s, 'a')).toBe(5)
  })
  it('caps a line at MAX_QTY', () => {
    let s = add(initialState, A, 4)
    s = add(s, A, 4)
    expect(getQty(s, 'a')).toBe(MAX_QTY)
  })
  it('caps a new line at MAX_QTY', () => {
    expect(getQty(add(initialState, A, 50), 'a')).toBe(MAX_QTY)
  })
  it('ignores invalid amounts', () => {
    expect(add(initialState, A, 0)).toBe(initialState)
    expect(add(initialState, A, 'x')).toBe(initialState)
  })
  it('does not mutate the previous state', () => {
    const s1 = add(initialState, A)
    const s2 = add(s1, A)
    expect(getQty(s1, 'a')).toBe(1)
    expect(getQty(s2, 'a')).toBe(2)
  })
})

describe('SET_QTY', () => {
  const base = add(add(initialState, A, 2), B, 1)

  it('sets any quantity between 1 and MAX_QTY (not just +/-1)', () => {
    expect(getQty(cartReducer(base, { type: 'SET_QTY', id: 'a', qty: 5 }), 'a')).toBe(5)
    expect(getQty(cartReducer(base, { type: 'SET_QTY', id: 'a', qty: '4' }), 'a')).toBe(4)
  })
  it('clamps values above MAX_QTY', () => {
    expect(getQty(cartReducer(base, { type: 'SET_QTY', id: 'a', qty: 99 }), 'a')).toBe(MAX_QTY)
  })
  it('keeps the previous value for invalid input', () => {
    for (const qty of ['', 'abc', '1.5', null]) {
      expect(cartReducer(base, { type: 'SET_QTY', id: 'a', qty })).toBe(base)
    }
  })
  it('does not go below 1 (removal is a separate, confirmed action)', () => {
    expect(cartReducer(base, { type: 'SET_QTY', id: 'a', qty: 0 })).toBe(base)
    expect(cartReducer(base, { type: 'SET_QTY', id: 'a', qty: -3 })).toBe(base)
  })
  it('only touches the targeted line', () => {
    const s = cartReducer(base, { type: 'SET_QTY', id: 'a', qty: 5 })
    expect(getQty(s, 'b')).toBe(1)
  })
})

describe('REMOVE / CLEAR', () => {
  const base = add(add(initialState, A, 2), B, 1)
  it('removes one line', () => {
    const s = cartReducer(base, { type: 'REMOVE', id: 'a' })
    expect(s.items.map((i) => i.id)).toEqual(['b'])
  })
  it('clears the cart', () => {
    expect(cartReducer(base, { type: 'CLEAR' }).items).toEqual([])
  })
  it('ignores unknown actions', () => {
    expect(cartReducer(base, { type: 'NOPE' })).toBe(base)
  })
})

describe('initialization', () => {
  it('returns an initial cart when Redux initializes the reducer', () => {
    expect(cartReducer(undefined, { type: '@@redux/INIT' })).toEqual(initialState)
  })
})

describe('totals', () => {
  it('is 0 for an empty cart', () => {
    expect(totalQuantity(initialState)).toBe(0)
    expect(totalPrice(initialState)).toBe(0)
  })
  it('sums quantity across all lines and prices by quantity', () => {
    const s = add(add(initialState, A, 3), B, 2)
    expect(totalQuantity(s)).toBe(5)
    expect(totalPrice(s)).toBe(3 * 100 + 2 * 250)
  })
})
