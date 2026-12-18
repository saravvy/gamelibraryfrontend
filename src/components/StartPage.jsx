import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { request } from '../api'
import Topbar from './Topbar'
import './Startpage.css'

export default function StartPage() {
  const [games, setGames] = useState(() => {
    const savedGames = localStorage.getItem('games')
    return savedGames ? JSON.parse(savedGames) : []
  })

  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const savedGames = localStorage.getItem('games')

    if (!savedGames) {
      request('/game')
        .then(data => {
          setGames(data)
          localStorage.setItem('games', JSON.stringify(data))
        })
        .catch(error => console.error('Kunne ikke hente spil:', error))
    }
  }, [])

  const filteredGames = games.filter(game =>
    game.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="start-page">
      <Topbar
        showSearch
        showUser
        searchValue={search}
        onSearchChange={setSearch}
      />

      <main className="game-grid">
        {filteredGames.map(game => (
          <div
            className="game-card"
            key={game.id}
            onClick={() => navigate(`/games/${game.id}`)}
          >
            <img src={game.backgroundImage} alt={game.name} />
            <h3>{game.name}</h3>
          </div>
        ))}
      </main>
    </div>
  )
}