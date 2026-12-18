import { useMemo, useState } from 'react'
import { PRODUCTS } from './data/products.js'
import { ToastProvider } from './components/ToastProvider.jsx'
import { CartProvider, useCart } from './cart/CartContext.jsx'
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

function Header() {
  const { totalQuantity } = useCart()
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#" className="flex items-center gap-3 text-slate-900 no-underline">
          <span className="grid size-10 place-items-center rounded-xl bg-blue-600 text-lg text-white shadow-lg shadow-blue-600/20" aria-hidden="true">
            T
          </span>
          <span>
            <span className="block text-sm font-extrabold tracking-tight sm:text-base">{STRINGS.appTitle}</span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">Accessories for every day</span>
          </span>
        </a>
        <a
          href="#cart"
          className="relative grid size-11 place-items-center rounded-xl border border-slate-200 bg-white text-xl transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          aria-label={STRINGS.cartBadgeLabel(totalQuantity)}
        >
          <span aria-hidden="true">🛒</span>
          <span className="absolute -right-1.5 -top-1.5 grid min-h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-blue-600 px-1 text-[10px] font-extrabold text-white" data-testid="header-quantity">
          {totalQuantity}
          </span>
        </a>
      </div>
    </header>
  )
}

function Shop() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 200)
  const visible = useMemo(() => filterProducts(PRODUCTS, debounced), [debounced])

  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
        <section aria-label="Products">
          <div className="mb-7">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600">Everyday tech, made better</p>
            <h2 className="text-3xl font-black tracking-[-0.05em] text-slate-900 sm:text-4xl">Find your next favorite</h2>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">Thoughtful accessories for life on the go.</p>
          </div>
          <SearchBox value={query} onChange={setQuery} />
          <p className="mb-3 mt-4 text-xs font-medium text-slate-500" aria-live="polite">
            {visible.length} {visible.length === 1 ? 'product' : 'products'}
          </p>
          <ProductList products={visible} />
        </section>
        <aside className="lg:sticky lg:top-24">
          <CartPanel />
        </aside>
      </main>
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <Shop />
      </CartProvider>
    </ToastProvider>
  )
}
