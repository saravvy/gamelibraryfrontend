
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
      navigate('/login')
    }
  }

   function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="topbar">

        <h1 className="topbar-title" onClick={() => navigate('/')}>
          Game Library
        </h1>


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
  <button
  className="addgame-button"
   onClick={() => navigate('/add-game')}>
    +
  </button>
)}

          <button
            className="user-button"
            onClick={handleUserClick}
            aria-label="Profile"
          >
           👤
          </button>
          </>
        )}
      </div>

    </header>
  )
}
