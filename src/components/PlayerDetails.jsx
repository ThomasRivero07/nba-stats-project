import React from 'react'
import StatsChart from './StatsChart'

export default function PlayerDetails({ player, stats = [] }){
  const seasonAverages = computeAverages(stats)

  return (
    <div className="mt-3">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 bg-slate-700 rounded-lg flex items-center justify-center">🏀</div>
        <div>
          <div className="font-semibold">{player.first_name} {player.last_name}</div>
          <div className="text-sm text-slate-400">{player.team.full_name} • {player.position || '—'}</div>
        </div>
      </div>

      {stats.length > 0 ? (
        <div className="mt-4">
          <StatsChart averages={seasonAverages} />
        </div>
      ) : (
        <div className="mt-4 text-slate-400 text-sm">
          No hay estadísticas disponibles para este jugador
        </div>
      )}
    </div>
  )
}

function computeAverages(stats){
  if(!stats || stats.length === 0) return { pts: 0, reb: 0, ast: 0, stl: 0, blk: 0 }
  
  const totals = stats.reduce((acc, g) => {
    acc.pts += g.pts; 
    acc.reb += g.reb; 
    acc.ast += g.ast; 
    acc.stl += g.stl; 
    acc.blk += g.blk
    return acc
  }, { pts: 0, reb: 0, ast: 0, stl: 0, blk: 0 })

  const n = stats.length
  return {
    pts: (totals.pts / n).toFixed(1),
    reb: (totals.reb / n).toFixed(1),
    ast: (totals.ast / n).toFixed(1),
    stl: (totals.stl / n).toFixed(1),
    blk: (totals.blk / n).toFixed(1),
  }
}