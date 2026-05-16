import { useState, useMemo } from 'react'
import TransactionItem from './TransactionItem'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/constants'
import { exportToCSV } from '../utils/export'

const PAGE_SIZE = 10

export default function TransactionList({ transactions, onDelete, onEdit }) {
  const [filterType, setFilterType] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filterCategories = filterType === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (filterType !== 'all' && t.type !== filterType) return false
      if (filterCategory !== 'all' && t.category !== filterCategory) return false
      if (searchQuery && !t.description.toLowerCase().includes(searchQuery.toLowerCase())) return false
      if (dateFrom && t.date < dateFrom) return false
      if (dateTo && t.date > dateTo) return false
      return true
    })
  }, [transactions, filterType, filterCategory, searchQuery, dateFrom, dateTo])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = filtered.length > visibleCount

  function handleFilterType(type) {
    setFilterType(type)
    setFilterCategory('all')
    setVisibleCount(PAGE_SIZE)
  }

  function handleSearch(q) {
    setSearchQuery(q)
    setVisibleCount(PAGE_SIZE)
  }

  function handleDateFrom(d) {
    setDateFrom(d)
    setVisibleCount(PAGE_SIZE)
  }

  function handleDateTo(d) {
    setDateTo(d)
    setVisibleCount(PAGE_SIZE)
  }

  function clearDates() {
    setDateFrom('')
    setDateTo('')
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-700">
          Transacciones
          <span className="ml-2 text-sm font-normal text-gray-400">({filtered.length})</span>
        </h2>
        <button
          onClick={() => exportToCSV(filtered)}
          disabled={filtered.length === 0}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium border border-blue-200 rounded-lg px-3 py-1 hover:bg-blue-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Exportar CSV
        </button>
      </div>

      <input
        type="text"
        placeholder="Buscar por descripción..."
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full mb-3 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-600 placeholder-gray-400"
      />

      <div className="flex gap-2 mb-3 items-center">
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => handleDateFrom(e.target.value)}
          className="flex-1 text-sm border border-gray-200 rounded-lg px-2 py-1 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        <span className="text-gray-400 text-sm">–</span>
        <input
          type="date"
          value={dateTo}
          onChange={(e) => handleDateTo(e.target.value)}
          className="flex-1 text-sm border border-gray-200 rounded-lg px-2 py-1 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
        {(dateFrom || dateTo) && (
          <button
            onClick={clearDates}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none px-1"
          >
            ×
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-3 flex-wrap items-center">
        {['all', 'expense', 'income'].map((type) => (
          <button
            key={type}
            onClick={() => handleFilterType(type)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterType === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type === 'all' ? 'Todos' : type === 'expense' ? 'Gastos' : 'Ingresos'}
          </button>
        ))}
        {filterType !== 'all' && (
          <select
            value={filterCategory}
            onChange={(e) => { setFilterCategory(e.target.value); setVisibleCount(PAGE_SIZE) }}
            className="ml-auto text-sm border border-gray-200 rounded-lg px-2 py-1 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="all">Todas las categorías</option>
            {filterCategories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 py-10">
          {transactions.length === 0
            ? 'No hay transacciones aún. ¡Agrega una!'
            : 'No hay transacciones que coincidan con los filtros.'}
        </p>
      ) : (
        <div className="mt-3">
          {visible.map((t) => (
            <TransactionItem key={t.id} transaction={t} onDelete={onDelete} onEdit={onEdit} />
          ))}
          {hasMore && (
            <button
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
              className="mt-4 w-full py-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Ver más ({filtered.length - visibleCount} restantes)
            </button>
          )}
        </div>
      )}
    </div>
  )
}
