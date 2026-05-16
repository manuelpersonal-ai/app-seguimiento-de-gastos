import { useState, useEffect } from 'react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils/constants'
import { getToday } from '../utils/formatters'

const BLANK_FORM = {
  type: 'expense',
  amount: '',
  description: '',
  category: EXPENSE_CATEGORIES[0],
  date: '',
}

function formFromTransaction(t) {
  return {
    type: t.type,
    amount: String(t.amount),
    description: t.description,
    category: t.category,
    date: t.date,
  }
}

export default function TransactionForm({ onAdd, onEdit, editingTransaction, onCancelEdit }) {
  const [form, setForm] = useState(() =>
    editingTransaction
      ? formFromTransaction(editingTransaction)
      : { ...BLANK_FORM, date: getToday() }
  )
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    setForm(
      editingTransaction
        ? formFromTransaction(editingTransaction)
        : { ...BLANK_FORM, date: getToday() }
    )
    setError('')
    setSuccess(false)
  }, [editingTransaction])

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
  const isEditing = !!editingTransaction

  function setType(type) {
    const cats = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
    setForm((prev) => ({ ...prev, type, category: cats[0] }))
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const amount = parseFloat(form.amount)
    if (isNaN(amount) || amount <= 0) {
      setError('Ingresá un monto válido mayor a cero.')
      return
    }
    if (!form.description.trim()) {
      setError('La descripción no puede estar vacía.')
      return
    }
    setError('')

    const result = isEditing
      ? onEdit(editingTransaction.id, form)
      : onAdd(form)

    if (result?.success === false) {
      setError('No se pudo guardar. El almacenamiento está lleno.')
      return
    }

    if (!isEditing) {
      setForm({ ...BLANK_FORM, date: getToday() })
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          {isEditing ? 'Editar Transacción' : 'Agregar Transacción'}
        </h2>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            Cancelar
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`flex-1 py-2 rounded-xl font-medium transition-colors ${
            form.type === 'expense'
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Gasto
        </button>
        <button
          type="button"
          onClick={() => setType('income')}
          className={`flex-1 py-2 rounded-xl font-medium transition-colors ${
            form.type === 'income'
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Ingreso
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-500 mb-1">Monto</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
            placeholder="0.00"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-500 mb-1">Fecha</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-500 mb-1">Descripción</label>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            maxLength={100}
            placeholder="Ej. Supermercado"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-500 mb-1">Categoría</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      {success && <p className="mt-3 text-sm text-green-600">✓ Transacción agregada correctamente.</p>}

      <button
        type="submit"
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition-colors"
      >
        {isEditing ? 'Guardar cambios' : 'Agregar'}
      </button>
    </form>
  )
}
