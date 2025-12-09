import { useEffect } from 'react'
import { getUserProgress } from '../store'
import { LoggedInUser } from '../types'

interface ProgressProps {
  user: LoggedInUser
}

export default function Progress({ user }: ProgressProps) {
  const progress = getUserProgress(user.id)

  const getLevelProgress = () => {
    const pointsInCurrentLevel = progress.points % 100
    return (pointsInCurrentLevel / 100) * 100
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">My Progress</h1>

      {/* Level and Points */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm opacity-90">Level</p>
            <p className="text-4xl font-bold">{progress.level}</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Total Points</p>
            <p className="text-4xl font-bold">{progress.points}</p>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress to Level {progress.level + 1}</span>
            <span>{progress.points % 100}/100</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all"
              style={{ width: `${getLevelProgress()}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl mb-2">📚</div>
          <div className="text-2xl font-bold text-gray-900">{progress.sessionsCompleted}</div>
          <div className="text-sm text-gray-600">Sessions Completed</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl mb-2">⏱️</div>
          <div className="text-2xl font-bold text-gray-900">{progress.totalHours}</div>
          <div className="text-sm text-gray-600">Total Hours</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-3xl mb-2">🏅</div>
          <div className="text-2xl font-bold text-gray-900">{progress.badges.length}</div>
          <div className="text-sm text-gray-600">Badges Earned</div>
        </div>
      </div>

      {/* Badges */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Badges</h2>
        {progress.badges.length === 0 ? (
          <p className="text-gray-500">Complete sessions to earn badges!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {progress.badges.map((badge) => (
              <div
                key={badge.id}
                className="border-2 border-yellow-400 rounded-lg p-4 bg-yellow-50"
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <div className="font-semibold text-gray-900">{badge.name}</div>
                <div className="text-sm text-gray-600">{badge.description}</div>
                <div className="text-xs text-gray-500 mt-2">
                  Earned: {new Date(badge.earnedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

