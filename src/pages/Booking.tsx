import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getUserProfile, createSkillSwap } from '../store'
import { LoggedInUser } from '../types'

interface BookingProps {
  user: LoggedInUser
}

export default function Booking({ user }: BookingProps) {
  const { userId } = useParams<{ userId: string }>()
  const navigate = useNavigate()
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [skill, setSkill] = useState('')
  const [otherProfile, setOtherProfile] = useState<any>(null)
  const [myProfile, setMyProfile] = useState<any>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (userId) {
      const profile = getUserProfile(Number(userId))
      const myProf = getUserProfile(user.id)
      
      if (profile && myProf) {
        setOtherProfile(profile)
        setMyProfile(myProf)
        
        const myTeachList = myProf.skillsToTeach.split(',').map(s => s.trim().toLowerCase())
        const theirLearnList = profile.skillsToLearn.split(',').map(s => s.trim().toLowerCase())
        
        const swapSkill = myTeachList.find(skill => 
          theirLearnList.some(learn => learn.includes(skill) || skill.includes(learn))
        )
        
        if (swapSkill) {
          setSkill(swapSkill)
        }
      }
    }
  }, [userId, user.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId || !date || !time || !skill) return

    // Determine who is teaching and who is learning based on the skill
    const myTeachList = myProfile?.skillsToTeach.split(',').map((s: string) => s.trim().toLowerCase()) || []
    const isMeTeaching = myTeachList.some(s => s.includes(skill.toLowerCase()) || skill.toLowerCase().includes(s))
    
    createSkillSwap({
      user1Id: isMeTeaching ? user.id : Number(userId),
      user2Id: isMeTeaching ? Number(userId) : user.id,
      skill: skill.trim(),
      date,
      time,
    })
    
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      navigate('/calendar')
    }, 2000)
  }

  // Restrict to December 2025
  const decemberStart = '2025-12-01'
  const decemberEnd = '2025-12-31'

  if (!otherProfile || !myProfile) {
    return (
      <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Propose Skill Swap</h1>

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{otherProfile.name}</h2>
        <div className="space-y-2">
          <p className="text-gray-700">
            <span className="font-medium">Can Teach:</span>
            <span className="ml-2 text-gray-900">{otherProfile.skillsToTeach}</span>
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Wants to Learn:</span>
            <span className="ml-2 text-gray-900">{otherProfile.skillsToLearn}</span>
          </p>
          <p className="text-gray-600">
            <span className="font-medium">Availability:</span>
            <span className="ml-2 whitespace-pre-line">{otherProfile.availability}</span>
          </p>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="skill" className="block text-sm font-medium text-gray-700">
              Skill to Swap
            </label>
            <input
              type="text"
              id="skill"
              required
              placeholder="e.g., Spanish, Web Development, Cooking"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            />
            <p className="mt-1 text-sm text-gray-500">
              Enter the skill you want to teach or learn in this swap
            </p>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">
              Date
            </label>
            <input
              type="date"
              id="date"
              required
              min={decemberStart}
              max={decemberEnd}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <p className="mt-1 text-sm text-gray-500">Please select a date in December 2025</p>
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-700">
              Time
            </label>
            <input
              type="time"
              id="time"
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          {saved && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
              Skill swap proposed successfully! Redirecting...
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Propose Swap
            </button>
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="flex-1 flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
