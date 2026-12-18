
import { useState } from 'react'
import { request } from '../api'
import { AuthContext } from './useAuth'

function clearSession() {
  sessionStorage.removeItem('token')
  sessionStorage.removeItem('user')
}

function getTokenExpiration(token) {
  try {
    const payload = token.split('.')[1]
    const decoded = JSON.parse(
      atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    )
    return decoded.exp * 1000
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    const savedToken = sessionStorage.getItem('token')
    const savedUser = sessionStorage.getItem('user')

    if (savedToken && savedUser) {
      const expiration = getTokenExpiration(savedToken)

      if (expiration && expiration > Date.now()) {
        try {
          return {
            token: savedToken,
            member: JSON.parse(savedUser),
          }
        } catch {
          clearSession()
        }
      }
    }

    clearSession()
    return { token: null, member: null }
  })

  const { token, member } = session
  const [checking] = useState(false)
  const [error, setError] = useState('')

  async function login(username, password) {
    setError('')

    try {
      const result = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          name: username,
          password,
        }),
      })

      const user = {
        id: result.id,
        username: result.username,
        role: result.role,
      }

      const expiration = getTokenExpiration(result.token)

      if (!result.token || !user.username || !user.role || !expiration || expiration <= Date.now()) {
        throw new Error('Login-response mangler nødvendige oplysninger.')
      }

      sessionStorage.setItem('token', result.token)
      sessionStorage.setItem('user', JSON.stringify(user))

      setSession({
        token: result.token,
        member: user,
      })

    } catch (err) {
      const message = err.status === 401
        ? 'Forkert brugernavn eller kodeord.'
        : 'Kunne ikke logge ind. Kontrollér forbindelsen til API’et og prøv igen.'

      setError(message)
      throw err
    }
  }

  function logout() {
    clearSession()

    setSession({
      token: null,
      member: null,
    })

    setError('')
  }

  const isAdmin = member?.role?.toUpperCase() === 'ADMIN'

  return (
    <AuthContext.Provider
      value={{
        member,
        token,
        checking,
        error,
        login,
        logout,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
