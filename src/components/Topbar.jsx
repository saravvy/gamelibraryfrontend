
import { useNavigate } from 'react-router-dom'
import './Topbar.css'

export default function Topbar({
  showBack = false,
  showSearch = false,
  showUser = false,
  searchValue = '',
  onSearchChange,
}) {
  const navigate = useNavigate()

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
        {showUser && (
          <button
            className="user-button"
            onClick={() => navigate('/profile')}
            aria-label="Profile"
          >
            <span>●</span>
          </button>
        )}
      </div>

    </header>
  )
}
