import { useCallback, useMemo, useState } from 'react'
import { Provider } from 'react-redux'
import { PRODUCTS } from './data/products.js'
import { ToastProvider } from './components/ToastProvider.jsx'
import { useCart } from './cart/useCart.js'
import { store } from './cart/store.js'
import { useDebounce } from './hooks/useDebounce.js'
import SearchBox from './components/SearchBox.jsx'
import ProductList from './components/ProductList.jsx'
import CartPanel from './components/CartPanel.jsx'
import { STRINGS } from './strings.js'

function filterProducts(products, query) {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
  )
}

function Header({ onCartOpen }) {
  const { totalQuantity } = useCart()
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#303238] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3 text-white no-underline">
          <span className="grid size-10 place-items-center rounded-xl bg-[#ff6b6b] text-lg font-black text-white shadow-lg shadow-black/15" aria-hidden="true">
            TW
          </span>
          <span>
            <span className="block text-base font-extrabold tracking-tight sm:text-lg">{STRINGS.appTitle}</span>
            <span className="hidden text-[11px] font-medium text-white/60 sm:block">{STRINGS.storeTagline}</span>
          </span>
        </a>
        <button
          type="button"
          onClick={onCartOpen}
          className="relative flex items-center gap-2 rounded-lg bg-[#ff6b6b] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#f45d5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label={STRINGS.cartBadgeLabel(totalQuantity)}
        >
          <span aria-hidden="true">🛒</span>
          <span className="hidden sm:inline">{STRINGS.cartTitle}</span>
          <span className="grid min-h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-[10px] font-extrabold text-[#f45d5d]" data-testid="header-quantity">
            {totalQuantity}
          </span>
        </button>
      </div>
    </header>
  )
}

function Shop() {
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const debounced = useDebounce(query, 200)
  const visible = useMemo(() => filterProducts(PRODUCTS, debounced), [debounced])
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  return (
    <>
      <Header onCartOpen={openCart} />
      <main className="mx-auto min-h-[calc(100vh-73px)] max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <section aria-label={STRINGS.catalogTitle}>
          <div className="mb-7 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-extrabold tracking-[0.12em] text-[#e25959]">{STRINGS.eyebrow}</p>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{STRINGS.catalogTitle}</h2>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">{STRINGS.catalogDescription}</p>
            </div>
            <div className="w-full sm:max-w-xs">
              <SearchBox value={query} onChange={setQuery} />
            </div>
          </div>
          <p className="mb-3 text-xs font-medium text-slate-500" aria-live="polite">
            {STRINGS.productCount(visible.length)}
          </p>
          <ProductList products={visible} />
        </section>
      </main>
      <CartPanel open={cartOpen} onClose={closeCart} />
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Provider store={store}>
        <Shop />
      </Provider>
    </ToastProvider>
  )
}
