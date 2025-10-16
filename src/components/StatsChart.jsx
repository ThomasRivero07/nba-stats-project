import React from 'react'

export default function StatsChart({ averages }) {
  const stats = [
    { key: 'pts', label: 'PTS', color: 'bg-blue-500' },
    { key: 'reb', label: 'REB', color: 'bg-green-500' },
    { key: 'ast', label: 'AST', color: 'bg-yellow-500' },
    { key: 'stl', label: 'STL', color: 'bg-purple-500' },
    { key: 'blk', label: 'BLK', color: 'bg-red-500' },
  ]

  return (
    <div className="space-y-2">
      {stats.map(stat => (
        <div key={stat.key} className="flex items-center justify-between">
          <span className="text-sm text-slate-300 w-8">{stat.label}</span>
          <div className="flex-1 mx-2">
            <div className="bg-slate-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${stat.color}`}
                style={{ width: `${(averages[stat.key] / 40) * 100}%` }}
              ></div>
            </div>
          </div>
          <span className="text-sm font-medium w-8 text-right">{averages[stat.key]}</span>
        </div>
      ))}
    </div>
  )
}