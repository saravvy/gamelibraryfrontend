
import { useEffect, useState } from 'react'
import { useAuth } from '../auth/useAuth'
import { request } from '../api'
import { Navigate, useNavigate } from 'react-router-dom'
import Topbar from './Topbar'
import './WishlistPage.css'

export default function WishlistPage() {
  const { member,token } = useAuth()
  const navigate = useNavigate()

  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!member) return

    async function fetchWishlist() {
      try {
        const wishlist = await request(`/wishlist/${member.id}`)

setGames(wishlist.map(item => item.game))

    
      } catch (error) {
        setError('Kunne ikke hente dit bibliotek.')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchWishlist()
  }, [member])

   async function handleDelete(event,gameId) {
     event.stopPropagation()
  try {
    await request(`/wishlist/${member.id}/games/${gameId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

  const wishlist = await request(`/wishlist/${member.id}`)
setGames(wishlist.map(item => item.game))

  } catch (error) {
    console.error('Could not delete game from wishlist:', error)
  }
}

  if (!member) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="library-page">
      <Topbar showBack showUser />

      <main>
       

        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && games.length === 0 && (
          <p>No games added to your wishlist</p>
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
  Remove from Wishlist
</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
