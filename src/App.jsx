import { useState } from 'react'
import { useTransactions } from './hooks/useTransactions'
import { useBudget } from './hooks/useBudget'
import DashboardCards from './components/DashboardCards'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import ExpenseChart from './components/ExpenseChart'
import MonthlyChart from './components/MonthlyChart'
import BudgetPanel from './components/BudgetPanel'
import DataPanel from './components/DataPanel'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  const {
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
  } = useTransactions()

  const { budgets, setBudget } = useBudget()

  const [editingTransaction, setEditingTransaction] = useState(null)
  const [storageError, setStorageError] = useState('')

  function handleStartEdit(transaction) {
    setEditingTransaction(transaction)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleEdit(id, data) {
    const result = editTransaction(id, data)
    if (result?.success === false) {
      setStorageError('No se pudo guardar los cambios. El almacenamiento está lleno.')
    } else {
      setEditingTransaction(null)
    }
    return result
  }

  function handleDelete(id) {
    const result = deleteTransaction(id)
    if (result?.success === false) {
      setStorageError('No se pudo eliminar la transacción. El almacenamiento está lleno.')
    }
  }

  function handleImport(data) {
    const result = importTransactions(data)
    if (result?.success === false) {
      setStorageError('No se pudo importar el backup.')
    }
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-blue-600 text-white py-5 px-4 shadow-md">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold">Seguimiento de Presupuesto</h1>
            <p className="text-blue-200 text-sm mt-0.5">Controla tus ingresos y gastos</p>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-6">
          {storageError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex justify-between items-center">
              {storageError}
              <button
                onClick={() => setStorageError('')}
                className="ml-4 text-red-400 hover:text-red-600 text-lg leading-none"
              >
                ×
              </button>
            </div>
          )}

          <DashboardCards
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            balance={balance}
          />

          <DataPanel transactions={transactions} onImport={handleImport} />

          <TransactionForm
            onAdd={addTransaction}
            onEdit={handleEdit}
            editingTransaction={editingTransaction}
            onCancelEdit={() => setEditingTransaction(null)}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ExpenseChart expenseData={expensesByCategory} incomeData={incomesByCategory} />
            <MonthlyChart data={monthlyData} />
          </div>

          <BudgetPanel
            transactions={transactions}
            budgets={budgets}
            setBudget={setBudget}
          />

          <TransactionList
            transactions={transactions}
            onDelete={handleDelete}
            onEdit={handleStartEdit}
          />
        </main>
      </div>
    </ErrorBoundary>
  )
}
