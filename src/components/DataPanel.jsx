import { useRef } from 'react'
import { exportToJSON } from '../utils/export'

export default function DataPanel({ transactions, onImport }) {
  const fileRef = useRef()

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result)
        onImport(parsed)
      } catch {
        alert('El archivo no es un JSON válido.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="flex gap-2 justify-end mb-4">
      <button
        onClick={() => exportToJSON(transactions)}
        className="text-xs text-gray-600 hover:text-gray-800 font-medium border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors"
      >
        Exportar backup
      </button>
      <button
        onClick={() => fileRef.current.click()}
        className="text-xs text-gray-600 hover:text-gray-800 font-medium border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors"
      >
        Importar backup
      </button>
      <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleFileChange} />
    </div>
  )
}
