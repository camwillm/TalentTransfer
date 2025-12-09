import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Search from './pages/Search'
import Booking from './pages/Booking'
import CalendarPage from './pages/CalendarPage'
import Messages from './pages/Messages'
import Progress from './pages/Progress'
import Navbar from './components/Navbar'
import { User, LoggedInUser } from './types'
import { seedUsers, seedSkillSwaps } from './seed'

function App() {
  const [user, setUser] = useState<LoggedInUser | null>(null)

  useEffect(() => {
    seedUsers()
    seedSkillSwaps()

    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogin = (userData: User) => {
    const { password, ...userWithoutPassword } = userData
    setUser(userWithoutPassword)
    localStorage.setItem('user', JSON.stringify(userWithoutPassword))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {user && <Navbar user={user} onLogout={handleLogout} />}
        <Routes>
          <Route path="/signup" element={!user ? <SignUp onLogin={handleLogin} /> : <Navigate to="/" />} />
          <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
          <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/login" />} />
          <Route path="/search" element={user ? <Search user={user} /> : <Navigate to="/login" />} />
          <Route path="/calendar" element={user ? <CalendarPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/messages/:conversationId?" element={user ? <Messages user={user} /> : <Navigate to="/login" />} />
          <Route path="/progress" element={user ? <Progress user={user} /> : <Navigate to="/login" />} />
          <Route path="/swap/:userId" element={user ? <Booking user={user} /> : <Navigate to="/login" />} />
          <Route path="/" element={user ? <Navigate to="/search" /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

