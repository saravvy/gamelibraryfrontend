
import { Routes, Route } from 'react-router-dom'
import './App.css'
import LoginPage from './components/LoginPage'
import SignupPage from './components/Signup'
import ProfilePage from './components/Profile'
import StartPage from './components/StartPage'
import LibraryPage from './components/LibraryPage'
import WishlistPage from './components/WishlistPage'
import GameDetailPage from './components/GameDetailPage'
import AddGamePage from './components/AddGamePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<StartPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/library" element={<LibraryPage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/games/:gameId" element={<GameDetailPage />} />
      <Route path="/add-game" element={<AddGamePage />} />
    </Routes>
  )
}

export default App
