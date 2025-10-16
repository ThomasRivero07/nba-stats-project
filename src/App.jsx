import React, { useState, useEffect } from 'react'
import { searchPlayers, getPlayerSeasonStats } from './services/api'
import SearchBar from './components/SearchBar'
import PlayerCard from './components/PlayerCard'
import PlayerDetails from './components/PlayerDetails'
import CompareModal from './components/CompareModal'

function App() {
  const [dark, setDark] = useState(true)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [selectedStats, setSelectedStats] = useState([])
  const [comparePlayer, setComparePlayer] = useState(null)
  const [showCompareModal, setShowCompareModal] = useState(false)

  // Búsqueda en tiempo real
  useEffect(() => {
    const searchPlayersAPI = async () => {
      if (query.length > 2) {
        setLoading(true)
        try {
          const players = await searchPlayers(query)
          setResults(players)
        } catch (error) {
          console.error('Error buscando jugadores:', error)
          setResults([])
        } finally {
          setLoading(false)
        }
      } else {
        setResults([])
      }
    }

    const timeoutId = setTimeout(searchPlayersAPI, 500)
    return () => clearTimeout(timeoutId)
  }, [query])

  // Abrir detalles del jugador
  const openPlayer = async (player) => {
    try {
      setLoading(true)
      const stats = await getPlayerSeasonStats(player.id, 2023)
      setSelectedPlayer(player)
      setSelectedStats(stats)
    } catch (error) {
      console.error('Error cargando stats:', error)
      setSelectedPlayer(player)
      setSelectedStats([])
    } finally {
      setLoading(false)
    }
  }

  const handleCompare = (player) => {
    setComparePlayer(player)
    setShowCompareModal(true)
  }

  return (
    <div className={`min-h-screen p-6 ${dark ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <h1 className="text-3xl font-bold mb-4">NBA Stats Dashboard</h1>
      
      <button 
        onClick={() => setDark(!dark)}
        className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 mb-4"
      >
        {dark ? 'Light Mode' : 'Dark Mode'}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna izquierda - Búsqueda y jugadores */}
        <div className="lg:col-span-2">
          <SearchBar value={query} onChange={setQuery} loading={loading} />
          
          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-3">
              {results.length > 0 ? 'Resultados' : 'Escribe para buscar jugadores'}
            </h2>
            
            {loading && (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                <p className="mt-2 text-slate-400">Buscando jugadores...</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map(player => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  onOpen={() => openPlayer(player)}
                  onCompare={() => handleCompare(player)}
                />
              ))}
            </div>

            {!loading && query.length > 2 && results.length === 0 && (
              <div className="text-center py-8 text-slate-400">
                No se encontraron jugadores para "{query}"
              </div>
            )}
          </div>
        </div>

        {/* Columna derecha - Detalles del jugador */}
        <div className="bg-slate-800/60 rounded-xl p-4">
          <h3 className="font-semibold text-lg mb-3">Detalles del Jugador</h3>
          {selectedPlayer ? (
            <PlayerDetails 
              player={selectedPlayer} 
              stats={selectedStats} 
            />
          ) : (
            <p className="text-slate-400">Selecciona un jugador para ver sus detalles</p>
          )}
        </div>
      </div>

      {/* MODAL DE COMPARACIÓN */}
      {showCompareModal && (
        <CompareModal
          base={comparePlayer}
          onClose={() => setShowCompareModal(false)}
        />
      )}
    </div>
  )
}

export default App