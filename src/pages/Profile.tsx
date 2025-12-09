import { useState, useEffect } from 'react'
import { saveUserProfile, getUserProfile } from '../store'
import { LoggedInUser } from '../types'

interface ProfileProps {
  user: LoggedInUser
}

export default function Profile({ user }: ProfileProps) {
  const [name, setName] = useState('')
  const [skillsToTeach, setSkillsToTeach] = useState('')
  const [skillsToLearn, setSkillsToLearn] = useState('')
  const [availability, setAvailability] = useState('')
  const [bio, setBio] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const profile = getUserProfile(user.id)
    if (profile) {
      setName(profile.name)
      setSkillsToTeach(profile.skillsToTeach)
      setSkillsToLearn(profile.skillsToLearn)
      setAvailability(profile.availability)
      setBio(profile.bio || '')
    }
  }, [user.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    saveUserProfile({
      userId: user.id,
      name,
      skillsToTeach,
      skillsToLearn,
      availability,
      bio,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">My Profile</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
              Bio (Optional)
            </label>
            <textarea
              id="bio"
              rows={3}
              placeholder="Tell others about yourself..."
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="skillsToTeach" className="block text-sm font-medium text-gray-700">
              Skills I Can Teach (comma-separated)
            </label>
            <input
              type="text"
              id="skillsToTeach"
              required
              placeholder="e.g., Mathematics, Spanish, Web Development"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={skillsToTeach}
              onChange={(e) => setSkillsToTeach(e.target.value)}
            />
            <p className="mt-1 text-xs text-gray-500">These are skills you're comfortable teaching to others</p>
          </div>

          <div>
            <label htmlFor="skillsToLearn" className="block text-sm font-medium text-gray-700">
              Skills I Want to Learn (comma-separated)
            </label>
            <input
              type="text"
              id="skillsToLearn"
              required
              placeholder="e.g., French, Photography, Cooking"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={skillsToLearn}
              onChange={(e) => setSkillsToLearn(e.target.value)}
            />
            <p className="mt-1 text-xs text-gray-500">These are skills you'd like to learn from others</p>
          </div>

          <div>
            <label htmlFor="availability" className="block text-sm font-medium text-gray-700">
              Availability
            </label>
            <textarea
              id="availability"
              required
              rows={4}
              placeholder="e.g., Monday-Friday 2pm-8pm, Weekends 10am-4pm"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
            />
          </div>

          {saved && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
              Profile saved successfully!
            </div>
          )}

          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Save Profile
          </button>
        </form>
      </div>

      {name && skillsToTeach && skillsToLearn && availability && (
        <div className="mt-8 bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Profile Preview</h2>
          <div className="space-y-3">
            <div>
              <span className="font-medium text-gray-700">Name:</span>
              <span className="ml-2 text-gray-900">{name}</span>
            </div>
            {bio && (
              <div>
                <span className="font-medium text-gray-700">Bio:</span>
                <p className="mt-1 text-gray-900">{bio}</p>
              </div>
            )}
            <div>
              <span className="font-medium text-gray-700">I Can Teach:</span>
              <span className="ml-2 text-gray-900">{skillsToTeach}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">I Want to Learn:</span>
              <span className="ml-2 text-gray-900">{skillsToLearn}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Availability:</span>
              <p className="mt-1 text-gray-900 whitespace-pre-line">{availability}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

