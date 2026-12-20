import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { request } from '../api'
import Topbar from './Topbar'
import './AddGamePage.css'

export default function AddGamePage() {
  const { member, token, isAdmin } = useAuth()

  const [form, setForm] = useState({
    name: '',
    developer: '',
    dateReleased: '',
    description: '',
    backgroundImage: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!member || !isAdmin) {
    return <Navigate to="/" replace />
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm({
      ...form,
      [name]: value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await request('/game/', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      })

      setSuccess('Game added successfully!')
      localStorage.removeItem('games')

      setForm({
        name: '',
        developer: '',
        dateReleased: '',
        description: '',
        backgroundImage: '',
      })
    } catch (error) {
      console.error(error)
      setError('Could not add game. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-game-page">
      <Topbar showBack showUser />

      <main className="add-game-container">
        <h1>Add a new game</h1>
      

        <form className="add-game-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Game name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="developer">Developer</label>
          <input
            id="developer"
            name="developer"
            type="text"
            value={form.developer}
            onChange={handleChange}
            required
          />

          <label htmlFor="dateReleased">Release date</label>
          <input
            id="dateReleased"
            name="dateReleased"
            type="date"
            value={form.dateReleased}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="5"
            required
          />

          <label htmlFor="backgroundImage">Background image URL</label>
          <input
            id="backgroundImage"
            name="backgroundImage"
            type="url"
            value={form.backgroundImage}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            required
          />

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Adding game...' : 'Add game'}
          </button>
        </form>
      </main>
    </div>
  )
}