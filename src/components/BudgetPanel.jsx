import { useState, useMemo } from 'react'
import { EXPENSE_CATEGORIES } from '../utils/constants'
import { formatCurrency } from '../utils/formatters'

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7)
}

export default function BudgetPanel({ transactions, budgets, setBudget }) {
  const [editing, setEditing] = useState({})
  const currentMonth = getCurrentMonth()

  const monthlyExpenses = useMemo(() => {
    const map = {}
    transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(currentMonth))
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })
    return map
  }, [transactions, currentMonth])

  function handleSave(cat) {
    const val = parseFloat(editing[cat])
    setBudget(cat, !isNaN(val) && val > 0 ? val : 0)
    setEditing((prev) => { const n = { ...prev }; delete n[cat]; return n })
  }

  function handleKeyDown(e, cat) {
    if (e.key === 'Enter') handleSave(cat)
    if (e.key === 'Escape') setEditing((prev) => { const n = { ...prev }; delete n[cat]; return n })
  }

  const monthLabel = new Date().toLocaleString('es-MX', { month: 'long', year: 'numeric' })

  return (
    <div className="bg-white rounded-2xl shadow p-6 mb-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-700">Presupuesto Mensual</h2>
        <p className="text-xs text-gray-400 mt-0.5 capitalize">{monthLabel}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {EXPENSE_CATEGORIES.map((cat) => {
          const spent = monthlyExpenses[cat] || 0
          const budget = budgets[cat] || 0
          const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0
          const isOver = budget > 0 && spent > budget
          const isWarning = budget > 0 && pct >= 80 && !isOver
          const isEditing = cat in editing

          return (
            <div key={cat} className="p-3 border border-gray-100 rounded-xl">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-700">{cat}</span>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-400">$</span>
                    <input
                      type="number"
                      min="0"
                      value={editing[cat]}
                      onChange={(e) => setEditing((prev) => ({ ...prev, [cat]: e.target.value }))}
                      onKeyDown={(e) => handleKeyDown(e, cat)}
                      autoFocus
                      className="w-20 text-xs border border-blue-300 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                    <button
                      onClick={() => handleSave(cat)}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium px-1"
                    >
                      ✓
                    </button>
                    <button
                      onClick={() => setEditing((prev) => { const n = { ...prev }; delete n[cat]; return n })}
                      className="text-xs text-gray-400 hover:text-gray-600 px-1"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setEditing((prev) => ({ ...prev, [cat]: budget > 0 ? String(budget) : '' }))}
                    className="text-xs text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {budget > 0 ? formatCurrency(budget) : '+ Límite'}
                  </button>
                )}
              </div>

              <div className="text-xs text-gray-500 mb-1.5">
                Gastado:{' '}
                <span className={isOver ? 'text-red-500 font-medium' : 'text-gray-700'}>
                  {formatCurrency(spent)}
                </span>
                {budget > 0 && (
                  <span className="text-gray-400"> / {formatCurrency(budget)}</span>
                )}
              </div>

              {budget > 0 && (
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      isOver ? 'bg-red-500' : isWarning ? 'bg-orange-400' : 'bg-green-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
