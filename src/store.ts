import { User, UserProfile, SkillSwap, Message, UserProgress, Badge } from './types'

// Simple localStorage-based store
const STORAGE_KEYS = {
  USERS: 'skill_swap_users',
  USER_PROFILES: 'skill_swap_profiles',
  SKILL_SWAPS: 'skill_swap_swaps',
  MESSAGES: 'skill_swap_messages',
  USER_PROGRESS: 'skill_swap_user_progress',
}

// Helper functions
const getFromStorage = <T>(key: string, defaultValue: T[]): T[] => {
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : defaultValue
}

const saveToStorage = <T>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data))
}

// User operations
export const createUser = (user: Omit<User, 'id'>): User => {
  const users = getFromStorage<User>(STORAGE_KEYS.USERS, [])
  const newUser: User = {
    ...user,
    id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
  }
  users.push(newUser)
  saveToStorage(STORAGE_KEYS.USERS, users)
  return newUser
}

export const getUserByEmail = (email: string): User | undefined => {
  const users = getFromStorage<User>(STORAGE_KEYS.USERS, [])
  return users.find(u => u.email === email)
}

export const getUserById = (id: number): User | undefined => {
  const users = getFromStorage<User>(STORAGE_KEYS.USERS, [])
  return users.find(u => u.id === id)
}

// User Profile operations
export const saveUserProfile = (profile: UserProfile): void => {
  const profiles = getFromStorage<UserProfile>(STORAGE_KEYS.USER_PROFILES, [])
  const existingIndex = profiles.findIndex(p => p.userId === profile.userId)
  if (existingIndex >= 0) {
    profiles[existingIndex] = profile
  } else {
    profiles.push(profile)
  }
  saveToStorage(STORAGE_KEYS.USER_PROFILES, profiles)
}

export const getUserProfile = (userId: number): UserProfile | undefined => {
  const profiles = getFromStorage<UserProfile>(STORAGE_KEYS.USER_PROFILES, [])
  return profiles.find(p => p.userId === userId)
}

export const getAllUserProfiles = (): UserProfile[] => {
  return getFromStorage<UserProfile>(STORAGE_KEYS.USER_PROFILES, [])
}

// Skill Swap operations
export const createSkillSwap = (swap: Omit<SkillSwap, 'id' | 'status'>): SkillSwap => {
  const swaps = getFromStorage<SkillSwap>(STORAGE_KEYS.SKILL_SWAPS, [])
  const newSwap: SkillSwap = {
    ...swap,
    id: swaps.length > 0 ? Math.max(...swaps.map(s => s.id)) + 1 : 1,
    status: 'pending',
  }
  swaps.push(newSwap)
  saveToStorage(STORAGE_KEYS.SKILL_SWAPS, swaps)
  return newSwap
}

export const getSkillSwapsByUser = (userId: number): SkillSwap[] => {
  const swaps = getFromStorage<SkillSwap>(STORAGE_KEYS.SKILL_SWAPS, [])
  return swaps.filter(s => s.user1Id === userId || s.user2Id === userId)
}

export const confirmSkillSwap = (swapId: number): void => {
  const swaps = getFromStorage<SkillSwap>(STORAGE_KEYS.SKILL_SWAPS, [])
  const swap = swaps.find(s => s.id === swapId)
  if (swap) {
    swap.status = 'confirmed'
    saveToStorage(STORAGE_KEYS.SKILL_SWAPS, swaps)
  }
}

export const completeSkillSwap = (swapId: number): void => {
  const swaps = getFromStorage<SkillSwap>(STORAGE_KEYS.SKILL_SWAPS, [])
  const swap = swaps.find(s => s.id === swapId)
  if (swap) {
    swap.status = 'completed'
    saveToStorage(STORAGE_KEYS.SKILL_SWAPS, swaps)
    // Award progress to both users
    completeSession(swap.user1Id)
    completeSession(swap.user2Id)
  }
}

// Message operations
export const sendMessage = (message: Omit<Message, 'id' | 'timestamp' | 'read'>): Message => {
  const messages = getFromStorage<Message>(STORAGE_KEYS.MESSAGES, [])
  const newMessage: Message = {
    ...message,
    id: messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1,
    timestamp: new Date().toISOString(),
    read: false,
  }
  messages.push(newMessage)
  saveToStorage(STORAGE_KEYS.MESSAGES, messages)
  return newMessage
}

export const getMessages = (userId: number): Message[] => {
  const messages = getFromStorage<Message>(STORAGE_KEYS.MESSAGES, [])
  return messages.filter(m => m.receiverId === userId || m.senderId === userId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export const getConversation = (userId1: number, userId2: number): Message[] => {
  const messages = getFromStorage<Message>(STORAGE_KEYS.MESSAGES, [])
  return messages.filter(m =>
    (m.senderId === userId1 && m.receiverId === userId2) ||
    (m.senderId === userId2 && m.receiverId === userId1)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
}

export const markMessageAsRead = (messageId: number): void => {
  const messages = getFromStorage<Message>(STORAGE_KEYS.MESSAGES, [])
  const message = messages.find(m => m.id === messageId)
  if (message) {
    message.read = true
    saveToStorage(STORAGE_KEYS.MESSAGES, messages)
  }
}

// Progress and Gamification operations
export const getUserProgress = (userId: number): UserProgress => {
  const allProgress = getFromStorage<UserProgress>(STORAGE_KEYS.USER_PROGRESS, [])
  const progress = allProgress.find(p => p.userId === userId)

  if (!progress) {
    // Initialize progress
    const newProgress: UserProgress = {
      userId,
      badges: [],
      sessionsCompleted: 0,
      totalHours: 0,
      level: 1,
      points: 0,
    }
    allProgress.push(newProgress)
    saveToStorage(STORAGE_KEYS.USER_PROGRESS, allProgress)
    return newProgress
  }

  return progress
}

export const updateUserProgress = (userId: number, updates: Partial<UserProgress>): void => {
  const allProgress = getFromStorage<UserProgress>(STORAGE_KEYS.USER_PROGRESS, [])
  const progressIndex = allProgress.findIndex(p => p.userId === userId)

  if (progressIndex >= 0) {
    allProgress[progressIndex] = { ...allProgress[progressIndex], ...updates }
  } else {
    allProgress.push({
      userId,
      badges: [],
      sessionsCompleted: 0,
      totalHours: 0,
      level: 1,
      points: 0,
      ...updates,
    })
  }

  saveToStorage(STORAGE_KEYS.USER_PROGRESS, allProgress)
}

export const addBadge = (userId: number, badge: Omit<Badge, 'earnedAt'>): void => {
  const progress = getUserProgress(userId)
  const newBadge: Badge = {
    ...badge,
    earnedAt: new Date().toISOString(),
  }

  // Check if badge already exists
  if (!progress.badges.some(b => b.id === badge.id)) {
    progress.badges.push(newBadge)
    updateUserProgress(userId, progress)
  }
}

export const completeSession = (userId: number): void => {
  const progress = getUserProgress(userId)
  const newSessions = progress.sessionsCompleted + 1
  const newPoints = progress.points + 10
  const newLevel = Math.floor(newPoints / 100) + 1

  // Award badges based on milestones
  if (newSessions === 1) {
    addBadge(userId, {
      id: 'first-swap',
      name: 'First Swap',
      description: 'Completed your first skill swap!',
      icon: '🎯',
    })
  }
  if (newSessions === 5) {
    addBadge(userId, {
      id: 'skill-trader',
      name: 'Skill Trader',
      description: 'Completed 5 skill swaps!',
      icon: '⭐',
    })
  }
  if (newSessions === 10) {
    addBadge(userId, {
      id: 'master-swapper',
      name: 'Master Swapper',
      description: 'Completed 10 skill swaps!',
      icon: '🏆',
    })
  }

  updateUserProgress(userId, {
    sessionsCompleted: newSessions,
    points: newPoints,
    level: newLevel,
  })
}
