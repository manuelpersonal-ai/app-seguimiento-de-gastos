import { STORAGE_KEY } from './constants'

export function validateTransaction(t) {
  return (
    t != null &&
    typeof t.id === 'string' &&
    (t.type === 'income' || t.type === 'expense') &&
    typeof t.amount === 'number' &&
    !isNaN(t.amount) &&
    t.amount > 0 &&
    typeof t.description === 'string' &&
    typeof t.category === 'string' &&
    typeof t.date === 'string'
  )
}

export function getTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(validateTransaction)
  } catch {
    return []
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    return { success: true }
  } catch (e) {
    return { success: false, error: e.name === 'QuotaExceededError' ? 'quota' : 'unknown' }
  }
}

export function clearTransactions() {
  localStorage.removeItem(STORAGE_KEY)
}
