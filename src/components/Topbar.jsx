
import { useNavigate } from 'react-router-dom'
import './Topbar.css'
import { useAuth } from '../auth/useAuth'

export default function Topbar({
  showBack = false,
  showSearch = false,
  showUser = false,
  searchValue = '',
  onSearchChange,
}) {
  const navigate = useNavigate()
   const { member, checking,logout } = useAuth()
   const { isAdmin } = useAuth()


  function handleUserClick() {
    if (member) {
      navigate('/profile')
    } else {
      navigate('/signup')
    }
  }

   function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="topbar">

      <div className="topbar-left">
        {showBack && (
          <button
            className="back-button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            ←
          </button>
        )}

        {showSearch && (
          <input
            className="topbar-search"
            type="text"
            placeholder="Search"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        )}
      </div>

      <div className="topbar-right">
       {showUser && !checking && (
          <>
            {member && (
              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Log ud
              </button>
            )}

            {isAdmin && (
  <button onClick={() => navigate('/add-game')}>
    Add Game
  </button>
)}

          <button
            className="user-button"
            onClick={handleUserClick}
            aria-label="Profile"
          >
            <span>profile</span>
          </button>
          </>
        )}
      </div>

    </header>
  )
}
