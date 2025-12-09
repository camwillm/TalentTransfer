export interface User {
  id: number
  email: string
  password: string
}

export type LoggedInUser = Omit<User, 'password'>

export interface UserProfile {
  userId: number
  name: string
  skillsToTeach: string // Skills I can teach
  skillsToLearn: string // Skills I want to learn
  availability: string
  bio?: string
}

export interface SkillSwap {
  id: number
  user1Id: number // Person teaching
  user2Id: number // Person learning
  skill: string // The skill being swapped
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'completed'
}

export interface Message {
  id: number
  senderId: number
  receiverId: number
  content: string
  timestamp: string
  read: boolean
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  earnedAt: string
}

export interface UserProgress {
  userId: number
  badges: Badge[]
  sessionsCompleted: number
  totalHours: number
  level: number
  points: number
}

