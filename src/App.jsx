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
    <header className="header">
      <h1>{STRINGS.appTitle}</h1>
      <a href="#cart" className="cart-badge" aria-label={STRINGS.cartBadgeLabel(totalQuantity)}>
        <span aria-hidden="true">🛒</span>
        <span className="badge" data-testid="header-quantity">
          {totalQuantity}
        </span>
      </a>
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
      <main className="layout">
        <section className="catalog" aria-label="Products">
          <SearchBox value={query} onChange={setQuery} />
          <ProductList products={visible} />
        </section>
        <aside className="sidebar">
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
