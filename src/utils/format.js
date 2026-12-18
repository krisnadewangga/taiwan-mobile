const nt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function formatPrice(value) {
  return `NT$${nt.format(value)}`
}
