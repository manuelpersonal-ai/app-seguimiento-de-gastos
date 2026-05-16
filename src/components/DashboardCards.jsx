import { formatCurrency } from '../utils/formatters'

export default function DashboardCards({ totalIncome, totalExpense, balance }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-green-400">
        <p className="text-sm text-gray-500 mb-1">Total Ingresos</p>
        <p className="text-2xl font-bold text-green-600">{formatCurrency(totalIncome)}</p>
      </div>
      <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-red-400">
        <p className="text-sm text-gray-500 mb-1">Total Gastos</p>
        <p className="text-2xl font-bold text-red-500">{formatCurrency(totalExpense)}</p>
      </div>
      <div className={`bg-white rounded-2xl shadow p-5 border-l-4 ${balance >= 0 ? 'border-blue-400' : 'border-orange-400'}`}>
        <p className="text-sm text-gray-500 mb-1">Saldo Disponible</p>
        <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-orange-500'}`}>
          {formatCurrency(balance)}
        </p>
      </div>
    </div>
  )
}
