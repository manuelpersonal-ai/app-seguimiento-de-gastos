import { useState } from 'react'
import { BUDGET_STORAGE_KEY } from '../utils/constants'

function getBudgets() {
  try {
    const raw = localStorage.getItem(BUDGET_STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveBudgets(budgets) {
  try {
    localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(budgets))
  } catch {
    // storage full — silently ignore for budget limits
  }
}

export function useBudget() {
  const [budgets, setBudgetsState] = useState(getBudgets)

  function setBudget(category, amount) {
    const updated = { ...budgets, [category]: amount }
    setBudgetsState(updated)
    saveBudgets(updated)
  }

  return { budgets, setBudget }
}
