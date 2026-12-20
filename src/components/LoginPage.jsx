
import styles from './LoginPage.module.css'
import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { Link } from 'react-router-dom'


export default function LoginPage() {
  const { member, login } = useAuth()
  const location = useLocation()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from

  const destination =
    typeof from === 'string' &&
    from.startsWith('/') &&
    !from.startsWith('//') &&
    from !== '/login'
      ? from
      : '/'

  if (member) {
    return <Navigate to={destination} replace />
  }

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')

    try {
      await login(username.trim(), password)
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className={styles.loginPanel}>
 
      

      <form className={styles.form} onSubmit={submit}>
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
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={busy}
        />

        {error && <p className={styles.error} role="alert">{error}</p>}

        <button type="submit" disabled={busy}>
          {busy ? 'Logging in...' : 'Login'}
        </button>

          <p>
        Dont have an account? <Link to="/signup">Sign up here</Link>
      </p>
      </form>
    </section>
  )
}
