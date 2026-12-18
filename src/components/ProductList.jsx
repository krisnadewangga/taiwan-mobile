import { useCart } from '../cart/useCart.js'
import { formatPrice } from '../utils/format.js'
import { STRINGS } from '../strings.js'

function ProductCard({ product }) {
  const { addItem } = useCart()
  return (
    <article className="group flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:p-4">
      <div className="mb-4 grid min-h-36 place-items-center rounded-lg bg-[#f0f1f3] text-5xl text-slate-500 transition group-hover:bg-[#e9eaed] sm:min-h-44 sm:text-6xl" aria-hidden="true">
        {product.emoji}
      </div>
      <span className="mb-1 text-xs font-medium text-slate-500">{product.category}</span>
      <h3 className="min-h-10 flex-1 text-base font-bold leading-6 text-slate-800">{product.name}</h3>
      <p className="mb-3 mt-2 text-xl font-extrabold tracking-tight text-[#e25959]">{formatPrice(product.price)}</p>
      <button
        type="button"
        className="rounded-lg bg-[#4caf50] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#409544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#409544] active:scale-[0.98]"
        onClick={() => addItem(product)}
      >
        {STRINGS.addToCart}
      </button>
    </article>
  )
}

export default function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
        <p className="mb-1 font-bold text-slate-800">{STRINGS.noResults}</p>
        <p className="text-sm text-slate-500">{STRINGS.noResultsHint}</p>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
