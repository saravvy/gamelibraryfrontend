
import { useAuth } from '../auth/useAuth'
import { useNavigate } from 'react-router-dom'
import Topbar from './Topbar'
import './Profile.css'

export default function ProfilePage() {
  const { member } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="profile-page">
      <Topbar showBack />

      <main className="profile-content">
      

        <p>Welcome, {member?.username}!</p>

        <div className="profile-options">
          <button
            className="profile-tile"
            onClick={() => navigate('/library')}
          >
            Library
          </button>

          <button
            className="profile-tile"
            onClick={() => navigate('/wishlist')}
          >
            Wishlist
          </button>
        </div>
      </main>
    </div>
  )
}
