
import { useEffect, useState } from 'react'
import { useAuth } from '../auth/useAuth'
import { request } from '../api'
import { Navigate, useNavigate } from 'react-router-dom'
import Topbar from './Topbar'
import './LibraryPage.css'

export default function LibraryPage() {
  const { member, token } = useAuth()
  const navigate = useNavigate()

  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


  useEffect(() => {
    if (!member) return

    async function fetchLibrary() {
      try {
        const library = await request(`/library/${member.id}`)

        const gameDetails = await Promise.all(
          library.map(item => request(`/game/${item.gameId}`))
        )

        setGames(gameDetails)
      } catch (error) {
        setError('Kunne ikke hente dit bibliotek.')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchLibrary()
  }, [member])

  if (!member) {
    return <Navigate to="/login" replace />
  }

async function handleDelete(event,gameId) {
     event.stopPropagation()
  try {
    await request(`/library/${member.id}/games/${gameId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

  const library = await request(`/library/${member.id}`)

    const gameDetails = await Promise.all(
      library.map(item => request(`/game/${item.gameId}`))
    )

    setGames(gameDetails)

  } catch (error) {
    console.error('Could not delete game from library:', error)
  }
}
  return (
    <div className="library-page">
      <Topbar showBack showUser />

      <main>
       

        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && games.length === 0 && (
          <p>No games added to your library</p>
        )}

        <div className="library-grid">
          {games.map(game => (
            
            <div
              className="library-card"
              key={game.id}
              onClick={() => navigate(`/games/${game.id}`)}
            >
              <img
                src={game.backgroundImage}
                alt={game.name}
              />

              <h3>{game.name}</h3>
                        <button
  className="delete-game-button"
  onClick={(event) => handleDelete(event, game.id)}
>
  Remove from Library
</button>

   
            </div>
            
          ))}
        </div>
      </main>
    </div>
  )
}
