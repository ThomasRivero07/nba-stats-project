import React from 'react'

export default function CompareModal({ base, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="text-xl font-bold">Comparar Jugadores</div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl">
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <div className="text-sm text-slate-400 mb-2">Jugador seleccionado:</div>
            <div className="p-4 bg-slate-700/30 rounded-lg">
              <div className="font-semibold text-lg">
                {base?.first_name} {base?.last_name}
              </div>
              <div className="text-sm text-slate-400">
                {base?.team?.full_name} • {base?.position || '—'}
              </div>
            </div>
          </div>

          <div className="text-center text-slate-400 py-8">
            <p>Funcionalidad de comparación</p>
            <p className="text-sm mt-2">Selecciona otro jugador para comparar estadísticas</p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}