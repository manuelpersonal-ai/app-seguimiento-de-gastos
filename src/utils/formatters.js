const currencyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
})

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

export function formatCurrency(amount) {
  return currencyFormatter.format(amount)
}

export function formatDate(isoString) {
  return dateFormatter.format(new Date(isoString))
}

export function getToday() {
  return new Date().toISOString().split('T')[0]
}
