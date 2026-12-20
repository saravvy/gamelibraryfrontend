
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { request, formatDate } from '../api'
import { useAuth } from '../auth/useAuth'
import Topbar from './Topbar'
import './GameDetailPage.css'
import { useNavigate } from 'react-router-dom'

export default function GameDetailPage() {
  const { gameId } = useParams()
 const { member, token, isAdmin } = useAuth()

  const [game, setGame] = useState(null)
  const [reviews, setReviews] = useState([])

  const [stars, setStars] = useState(5)
  const [description, setDescription] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [reviewError, setReviewError] = useState('')
    const navigate = useNavigate()


  const authHeaders = token
    ? { Authorization: `Bearer ${token}` }
    : {}

  useEffect(() => {
    async function fetchData() {
      try {
        const [gameData, reviewData] = await Promise.all([
          request(`/game/${gameId}`),
          request('/reviews'),
        ])

        setGame(gameData)

        const gameReviews = reviewData.filter(
          review => review.game?.id === Number(gameId)
        )

        setReviews(gameReviews)
      } catch (error) {
        setError('Kunne ikke hente spillet.')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [gameId])

  async function addToLibrary() {
    if (!member) {
      setMessage('Du skal logge ind først.')
      return
    }

    try {
      await request(`/library/${member.id}/games/${gameId}`, {
        method: 'POST',
        headers: authHeaders,
      })

      setMessage('Spillet er tilføjet til dit bibliotek!')
    } catch (error) {
      setMessage(
        error.status === 409
          ? 'Spillet er allerede i dit bibliotek.'
          : 'Kunne ikke tilføje spillet til biblioteket.'
      )
    }
  }

  async function addToWishlist() {
    if (!member) {
      setMessage('Du skal logge ind først.')
      return
    }

    try {
      await request(`/wishlist/${member.id}/games/${gameId}`, {
        method: 'POST',
        headers: authHeaders,
      })

      setMessage('Spillet er tilføjet til din wishlist!')
    } catch (error) {
      setMessage(
        error.status === 409
          ? 'Spillet er allerede på din wishlist.'
          : 'Kunne ikke tilføje spillet til din wishlist.'
      )
    }
  }

  async function submitReview(event) {
    event.preventDefault()
    setReviewError('')

    if (!member) {
      setReviewError('Du skal logge ind for at skrive en anmeldelse.')
      return
    }

    if (!description.trim()) {
      setReviewError('Du skal skrive en anmeldelse.')
      return
    }

    const review = {
      stars,
      description: description.trim(),
     added: new Date().toLocaleDateString('en-CA'),
      user: {
        id: member.id,
      },
    }

    try {
      await request(`/reviews/${gameId}`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify(review),
      })

      setDescription('')
      setStars(5)

      const updatedReviews = await request('/reviews')

      setReviews(
        updatedReviews.filter(
          review => review.game?.id === Number(gameId)
        )
      )

      setReviewError('')
    } catch (error) {
      setReviewError(
        error.status === 409
          ? 'Du har allerede skrevet en anmeldelse af dette spil.'
          : 'Kunne ikke oprette anmeldelsen.'
      )
    }
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (error || !game) {
    return <p>{error || 'Spillet blev ikke fundet.'}</p>
  }

async function deleteReview(reviewId) {
  try {
    await request(`/reviews/${reviewId}`, {
      method: 'DELETE',
      headers: authHeaders,
    })

    setReviews(prevReviews =>
      prevReviews.filter(review => review.id !== reviewId)
    )
  } catch (error) {
    setReviewError('Kunne ikke slette anmeldelsen.')
    console.error(error)
  }
}

async function deleteGame() {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this game?'
  )

  if (!confirmDelete) return

  try {
    await request(`/game/${gameId}`, {
      method: 'DELETE',
      headers: authHeaders,
    })

    localStorage.removeItem('games')
    navigate('/')
  }   catch (error) {
    console.error('Delete game failed:', error)
    console.error('HTTP status:', error.status)
    setError(`Could not delete game. Error: ${error.message}`)
  }
}

  return (
    <div className="game-detail-page">
      <Topbar showBack showUser />

      <main className="game-detail">

        <h1 className="game-detail-title">{game.name}</h1>

        <section className="game-detail-info">
          <img
            className="game-detail-image"
            src={game.backgroundImage}
            alt={game.name}
          />

          <div className="game-detail-description">
            <h2>Description:</h2>
            <p>{game.description}</p>

            <p><strong>Developer:</strong> {game.developer}</p>
            <p><strong>Released:</strong> {formatDate(game.dateReleased)}</p>
          </div>
        </section>

        <section className="game-detail-actions">
          <button onClick={addToLibrary}>
            Add to Library
          </button>

          <button onClick={addToWishlist}>
            Add to Wishlist
          </button>
        </section>

        {message && <p className="game-message">{message}</p>}

        <section className="game-reviews">
          <h2>Reviews:</h2>

          <form onSubmit={submitReview}>
            <label htmlFor="stars">Rating:</label>

            <select
              id="stars"
              value={stars}
              onChange={event => setStars(Number(event.target.value))}
              disabled={!member}
            >
              <option value={5}>★★★★★</option>
              <option value={4}>★★★★</option>
              <option value={3}>★★★</option>
              <option value={2}>★★</option>
              <option value={1}>★</option>
            </select>

            <textarea
              placeholder="Write a review..."
              value={description}
              onChange={event => setDescription(event.target.value)}
              disabled={!member}
            />

            <button type="submit" disabled={!member}>
              Submit review
            </button>
          </form>

          {reviewError && (
            <p className="review-error">{reviewError}</p>
          )}

          <div className="review-list">
  {reviews.length === 0 && (
    <p>No reviews yet.</p>
  )}

  {reviews.map(review => (
    <article className="review-card" key={review.id}>
      <h3>{review.user?.username || 'User'}</h3>

      <p className="review-stars">
        {'★'.repeat(review.stars)}
        {'☆'.repeat(5 - review.stars)}
      </p>

      <p>{review.description}</p>

      <small>
        {review.added ? formatDate(review.added) : ''}
      </small>

      {isAdmin && (
        <button className="delete-review-button" onClick={() => deleteReview(review.id)}>
          Delete review
        </button>
      )}


    </article>
  ))}
</div> 
        </section>

        {isAdmin && (
  <div className="delete-game-section">
    <button
      className="delete-game-button"
      onClick={deleteGame}
    >
      Delete Game
    </button>
  </div>
)}

      </main>
    </div>
  )
}
