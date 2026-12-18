import { useCart } from '../cart/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import { STRINGS } from '../strings.js'

function ProductCard({ product }) {
  const { addItem } = useCart()
  return (
    <article className="card">
      <div className="card-emoji" aria-hidden="true">
        {product.emoji}
      </div>
      <span className="card-category">{product.category}</span>
      <h3 className="card-name">{product.name}</h3>
      <p className="card-price">{formatPrice(product.price)}</p>
      <button type="button" className="btn btn-primary" onClick={() => addItem(product)}>
        {STRINGS.addToCart}
      </button>
    </article>
  )
}

export default function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className="empty">
        <p className="empty-title">{STRINGS.noResults}</p>
        <p>{STRINGS.noResultsHint}</p>
      </div>
    )
  }
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
