import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CATEGORY_COLORS } from '../utils/constants'
import { formatCurrency } from '../utils/formatters'

export default function ExpenseChart({ expenseData, incomeData }) {
  const [view, setView] = useState('expense')
  const data = view === 'expense' ? expenseData : incomeData
  const isEmpty = !data || data.length === 0

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          {view === 'expense' ? 'Gastos' : 'Ingresos'} por Categoría
        </h2>
        <div className="flex gap-1">
          {['expense', 'income'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                view === v ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {v === 'expense' ? 'Gastos' : 'Ingresos'}
            </button>
          ))}
        </div>
      </div>
      {isEmpty ? (
        <div className="flex items-center justify-center h-56">
          <p className="text-gray-400">
            Sin {view === 'expense' ? 'gastos' : 'ingresos'} registrados
          </p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              dataKey="total"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={CATEGORY_COLORS[entry.category] || '#6b7280'}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
