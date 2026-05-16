function today() {
  return new Date().toISOString().slice(0, 10)
}

function triggerDownload(content, filename, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function exportToCSV(transactions) {
  const headers = ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto (MXN)']
  const rows = transactions.map((t) => [
    t.date,
    t.type === 'income' ? 'Ingreso' : 'Gasto',
    t.category,
    `"${t.description.replace(/"/g, '""')}"`,
    t.amount.toFixed(2),
  ])
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  triggerDownload('﻿' + csv, `transacciones_${today()}.csv`, 'text/csv;charset=utf-8;')
}

export function exportToJSON(transactions) {
  triggerDownload(
    JSON.stringify(transactions, null, 2),
    `backup_${today()}.json`,
    'application/json'
  )
}
