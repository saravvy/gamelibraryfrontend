
import './Signup.css' 

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { request } from '../api'


export default function SignupPage() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setError('')

    setBusy(true)

    try {
      await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: username.trim(),
          password: password,
        }),
      })

      navigate('/login')
    } catch (error) {
      setError(
        error.status === 409
          ? 'Brugernavnet er allerede taget.'
          : 'Kunne ikke oprette brugeren. Prøv igen.'
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="signup-panel">
      <h2>Opret bruger</h2>
      

      <form className="signup-form" onSubmit={submit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          disabled={busy}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={busy}
        />

    
        {error && <p className="signup-error" role="alert">{error}</p>}

        <button type="submit" disabled={busy}>
          {busy ? 'Opretter bruger...' : 'Opret bruger'}
        </button>
      </form>

      <p>
        Har du allerede en konto? <Link to="/login">Log ind her</Link>
      </p>
    </section>
  )
}
