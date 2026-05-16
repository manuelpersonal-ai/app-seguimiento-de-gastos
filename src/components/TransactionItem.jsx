import { useState } from 'react'
import CategoryBadge from './CategoryBadge'
import ConfirmDialog from './ConfirmDialog'
import { formatCurrency, formatDate } from '../utils/formatters'

export default function TransactionItem({ transaction, onDelete, onEdit }) {
  const [confirming, setConfirming] = useState(false)
  const isIncome = transaction.type === 'income'

  return (
    <>
      <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
        <div className="flex flex-col gap-1 min-w-0">
          <span className="text-sm font-medium text-gray-800 truncate">{transaction.description}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">{formatDate(transaction.date)}</span>
            <CategoryBadge category={transaction.category} />
          </div>
        </div>
        <div className="flex items-center gap-3 ml-4 shrink-0">
          <span className={`font-semibold ${isIncome ? 'text-green-600' : 'text-red-500'}`}>
            {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
          </span>
          <button
            onClick={() => onEdit(transaction)}
            className="text-gray-300 hover:text-blue-400 transition-colors text-base leading-none"
            aria-label="Editar"
          >
            ✎
          </button>
          <button
            onClick={() => setConfirming(true)}
            className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
            aria-label="Eliminar"
          >
            ×
          </button>
        </div>
      </div>
      {confirming && (
        <ConfirmDialog
          message={`¿Eliminar "${transaction.description}"?`}
          onConfirm={() => { onDelete(transaction.id); setConfirming(false) }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </>
  )
}
