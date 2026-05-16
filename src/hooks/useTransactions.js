import { useState, useMemo } from 'react'
import { getTransactions, saveTransactions, validateTransaction } from '../utils/storage'

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => getTransactions())

  function addTransaction(data) {
    const amount = parseFloat(data.amount)
    if (isNaN(amount) || amount <= 0) return { success: false, error: 'invalid_amount' }

    const newTransaction = {
      id: crypto.randomUUID(),
      type: data.type,
      amount,
      description: data.description.trim(),
      category: data.category,
      date: data.date,
    }
    const updated = [newTransaction, ...transactions].sort((a, b) =>
      b.date.localeCompare(a.date)
    )
    setTransactions(updated)
    return saveTransactions(updated)
  }

  function editTransaction(id, data) {
    const amount = parseFloat(data.amount)
    if (isNaN(amount) || amount <= 0) return { success: false, error: 'invalid_amount' }

    const updated = transactions
      .map((t) =>
        t.id === id
          ? { ...t, type: data.type, amount, description: data.description.trim(), category: data.category, date: data.date }
          : t
      )
      .sort((a, b) => b.date.localeCompare(a.date))
    setTransactions(updated)
    return saveTransactions(updated)
  }

  function deleteTransaction(id) {
    const updated = transactions.filter((t) => t.id !== id)
    setTransactions(updated)
    return saveTransactions(updated)
  }

  function importTransactions(data) {
    if (!Array.isArray(data)) return { success: false, error: 'invalid_format' }
    const valid = data.filter(validateTransaction).sort((a, b) => b.date.localeCompare(a.date))
    setTransactions(valid)
    return saveTransactions(valid)
  }

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  )

  const totalExpense = useMemo(
    () => transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  )

  const balance = totalIncome - totalExpense

  const expensesByCategory = useMemo(() => {
    const map = {}
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })
    return Object.entries(map).map(([category, total]) => ({ category, total }))
  }, [transactions])

  const incomesByCategory = useMemo(() => {
    const map = {}
    transactions
      .filter((t) => t.type === 'income')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })
    return Object.entries(map).map(([category, total]) => ({ category, total }))
  }, [transactions])

  const monthlyData = useMemo(() => {
    const map = {}
    transactions.forEach((t) => {
      const month = t.date.slice(0, 7)
      if (!map[month]) map[month] = { month, income: 0, expense: 0 }
      if (t.type === 'income') map[month].income += t.amount
      else map[month].expense += t.amount
    })
    return Object.values(map).sort((a, b) => a.month.localeCompare(b.month))
  }, [transactions])

  return {
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    importTransactions,
    totalIncome,
    totalExpense,
    balance,
    expensesByCategory,
    incomesByCategory,
    monthlyData,
  }
}
