import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getAllUserProfiles, getUserById, getUserProfile } from '../store'
import { LoggedInUser } from '../types'
import { getTopMatches } from '../utils/aiMatching'

interface SearchProps {
  user: LoggedInUser
}

export default function Search({ user }: SearchProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const allProfiles = getAllUserProfiles()
  const myProfile = getUserProfile(user.id)

  // AI-powered recommendations
  const aiRecommendations = useMemo(() => {
    if (!myProfile) return []
    return getTopMatches(myProfile, allProfiles, 5)
  }, [myProfile, allProfiles])

  const filteredProfiles = useMemo(() => {
    if (!searchTerm.trim()) {
      return allProfiles.filter(p => p.userId !== user.id)
    }
    return allProfiles.filter(profile => {
      if (profile.userId === user.id) return false
      const skillsToTeach = profile.skillsToTeach.toLowerCase()
      const skillsToLearn = profile.skillsToLearn.toLowerCase()
      const name = profile.name.toLowerCase()
      const term = searchTerm.toLowerCase()
      return skillsToTeach.includes(term) || skillsToLearn.includes(term) || name.includes(term)
    })
  }, [searchTerm, allProfiles, user.id])

  // Get recommendation data for a profile
  const getRecommendationData = (userId: number) => {
    return aiRecommendations.find(m => m.userId === userId)
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Find Skill Swaps</h1>

      {/* AI Recommendations Section */}
      {myProfile && aiRecommendations.length > 0 && !searchTerm && (
        <div className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🤖</span>
            <h2 className="text-xl font-semibold text-gray-900">AI-Powered Skill Swap Matches</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Based on your skills, we've found perfect swap opportunities:
          </p>
          <div className="space-y-3">
            {aiRecommendations.map((match) => {
              const profile = allProfiles.find(p => p.userId === match.userId)
              if (!profile) return null
              
              return (
                <div key={match.userId} className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-blue-500">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{profile.name}</h3>
                        <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {match.score}% Match
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Teaches:</span> {profile.skillsToTeach}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Wants to Learn:</span> {profile.skillsToLearn}
                      </p>
                      {match.swapPotential.length > 0 && (
                        <div className="mt-2">
                          <p className="text-xs font-medium text-gray-700 mb-1">Swap Potential:</p>
                          <ul className="text-xs text-gray-600 space-y-1">
                            {match.swapPotential.map((potential, idx) => (
                              <li key={idx}>✓ {potential}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <Link
                      to={`/swap/${profile.userId}`}
                      className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                    >
                      Propose Swap
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by skill, name, or interest..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredProfiles.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {searchTerm ? 'No matches found.' : 'No profiles available yet.'}
          </div>
        ) : (
          filteredProfiles.map((profile) => {
            const recommendation = getRecommendationData(profile.userId)
            
            return (
              <div 
                key={profile.userId} 
                className={`bg-white shadow rounded-lg p-6 ${recommendation ? 'border-l-4 border-blue-500' : ''}`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{profile.name}</h3>
                      {recommendation && (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          {recommendation.score}% Match
                        </span>
                      )}
                    </div>
                    {profile.bio && (
                      <p className="text-gray-600 mb-3 text-sm italic">{profile.bio}</p>
                    )}
                    <div className="space-y-2">
                      <p className="text-gray-700">
                        <span className="font-medium">Can Teach:</span>
                        <span className="ml-2 text-gray-900">{profile.skillsToTeach}</span>
                      </p>
                      <p className="text-gray-700">
                        <span className="font-medium">Wants to Learn:</span>
                        <span className="ml-2 text-gray-900">{profile.skillsToLearn}</span>
                      </p>
                      <p className="text-gray-600">
                        <span className="font-medium">Availability:</span>
                        <span className="ml-2 whitespace-pre-line">{profile.availability}</span>
                      </p>
                    </div>
                  </div>
                  <div className="ml-4 flex gap-2">
                    <Link
                      to={`/swap/${profile.userId}`}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Propose Swap
                    </Link>
                    <Link
                      to={`/messages/${profile.userId}`}
                      className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                    >
                      Message
                    </Link>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
