import { useMemo } from 'react'
import { getSkillSwapsByUser, getUserById, getUserProfile } from '../store'
import { LoggedInUser, SkillSwap } from '../types'

interface CalendarProps {
  user: LoggedInUser
  selectedDate?: string | null
  onDateSelect?: (date: string) => void
}

export default function Calendar({ user, selectedDate, onDateSelect }: CalendarProps) {
  const year = 2025
  const month = 11 // December (0-indexed)

  // Get all skill swaps for the user
  const swaps = useMemo(() => {
    return getSkillSwapsByUser(user.id)
  }, [user.id])

  // Filter swaps for December 2025
  const decemberSwaps = useMemo(() => {
    return swaps.filter(swap => {
      const swapDate = new Date(swap.date)
      return swapDate.getFullYear() === year && swapDate.getMonth() === month
    })
  }, [swaps])

  // Create a map of date -> swaps for quick lookup
  const swapsByDate = useMemo(() => {
    const map = new Map<string, SkillSwap[]>()
    decemberSwaps.forEach(swap => {
      const dateStr = swap.date
      if (!map.has(dateStr)) {
        map.set(dateStr, [])
      }
      map.get(dateStr)!.push(swap)
    })
    return map
  }, [decemberSwaps])

  // Get swaps for a specific date
  const getSwapsForDate = (date: Date): SkillSwap[] => {
    const dateStr = date.toISOString().split('T')[0]
    return swapsByDate.get(dateStr) || []
  }

  // Get calendar days for December 2025
  const calendarDays = useMemo(() => {
    const days: (Date | null)[] = []
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDayOfWeek = firstDay.getDay()

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }, [])

  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0]
  }

  const isSelected = (date: Date | null): boolean => {
    if (!date || !selectedDate) return false
    return formatDate(date) === selectedDate
  }

  const handleDateClick = (date: Date) => {
    if (onDateSelect) {
      onDateSelect(formatDate(date))
    }
  }

  const getSwapInfo = (swap: SkillSwap): string => {
    const otherUserId = swap.user1Id === user.id ? swap.user2Id : swap.user1Id
    const otherUser = getUserById(otherUserId)
    const otherProfile = getUserProfile(otherUserId)
    return otherProfile?.name || otherUser?.email || 'User'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">December 2025</h2>
        <p className="text-sm text-gray-500 mt-1">
          Timezone: {Intl.DateTimeFormat().resolvedOptions().timeZone}
        </p>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {/* Day headers */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-semibold text-gray-700 py-2">
            {day}
          </div>
        ))}

        {/* Calendar days */}
        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="h-20"></div>
          }

          const dateStr = formatDate(date)
          const daySwaps = getSwapsForDate(date)
          const isToday = dateStr === new Date().toISOString().split('T')[0]
          const isSelectedDate = isSelected(date)

          return (
            <div
              key={dateStr}
              onClick={() => handleDateClick(date)}
              className={`
                h-20 border rounded-lg p-2 cursor-pointer transition-all
                ${isSelectedDate ? 'bg-blue-100 border-blue-500 ring-2 ring-blue-500' : 'border-gray-200 hover:border-blue-300'}
                ${isToday ? 'bg-yellow-50' : ''}
              `}
            >
              <div className={`text-sm font-medium mb-1 ${isToday ? 'text-blue-600' : 'text-gray-900'}`}>
                {date.getDate()}
              </div>
              <div className="space-y-1 overflow-y-auto max-h-12">
                {daySwaps.slice(0, 2).map(swap => (
                  <div
                    key={swap.id}
                    className="text-xs bg-blue-500 text-white px-1 py-0.5 rounded truncate"
                    title={`${swap.time} - ${swap.skill} with ${getSwapInfo(swap)}`}
                  >
                    {swap.time} - {swap.skill}
                  </div>
                ))}
                {daySwaps.length > 2 && (
                  <div className="text-xs text-gray-500">
                    +{daySwaps.length - 2} more
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Swaps List */}
      {decemberSwaps.length > 0 && (
        <div className="mt-6 border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Skill Swaps</h3>
          <div className="space-y-3">
            {decemberSwaps
              .sort((a, b) => {
                const dateA = new Date(`${a.date}T${a.time}`)
                const dateB = new Date(`${b.date}T${b.time}`)
                return dateA.getTime() - dateB.getTime()
              })
              .map(swap => {
                const swapDate = new Date(swap.date)
                const dateStr = swapDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric'
                })
                const otherUser = swap.user1Id === user.id ? swap.user2Id : swap.user1Id
                const otherProfile = getUserProfile(otherUser)
                const otherUserObj = getUserById(otherUser)
                const otherName = otherProfile?.name || otherUserObj?.email || 'User'
                const isTeaching = swap.user1Id === user.id

                return (
                  <div
                    key={swap.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-gray-900">{dateStr} at {swap.time}</div>
                      <div className="text-sm text-gray-600">
                        {isTeaching ? 'Teaching' : 'Learning'} <span className="font-medium">{swap.skill}</span> with {otherName}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Status: <span className={`font-medium ${
                          swap.status === 'completed' ? 'text-green-600' :
                          swap.status === 'confirmed' ? 'text-blue-600' :
                          'text-yellow-600'
                        }`}>
                          {swap.status}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      )}
    </div>
  )
}
