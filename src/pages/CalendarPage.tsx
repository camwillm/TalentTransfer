import { useState, useEffect } from 'react'
import Calendar from '../components/Calendar'
import { LoggedInUser } from '../types'

interface CalendarPageProps {
  user: LoggedInUser
}

export default function CalendarPage({ user }: CalendarPageProps) {
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const handleStorageChange = () => {
      setRefreshKey(prev => prev + 1)
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('focus', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('focus', handleStorageChange)
    }
  }, [])

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">My Calendar - December 2025</h1>
      <Calendar key={refreshKey} user={user} />
    </div>
  )
}

