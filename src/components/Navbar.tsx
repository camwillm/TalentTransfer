import { Link } from 'react-router-dom'
import { LoggedInUser } from '../types'

interface NavbarProps {
  user: LoggedInUser
  onLogout: () => void
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold text-blue-600">
              Talent Transfer
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-blue-600">
              Find Swaps
            </Link>
            <Link to="/calendar" className="text-gray-700 hover:text-blue-600">
              Calendar
            </Link>
            <Link to="/messages" className="text-gray-700 hover:text-blue-600">
              Messages
            </Link>
            <Link to="/progress" className="text-gray-700 hover:text-blue-600">
              Progress
            </Link>
            <Link to="/profile" className="text-gray-700 hover:text-blue-600">
              My Profile
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">{user.email}</span>
            <button
              onClick={onLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

