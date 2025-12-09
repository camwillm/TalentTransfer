import { useState, useEffect, useRef, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getConversation, sendMessage, getMessages, getUserById, getUserProfile } from '../store'
import { LoggedInUser } from '../types'

interface MessagesProps {
  user: LoggedInUser
}

export default function Messages({ user }: MessagesProps) {
  const { conversationId } = useParams<{ conversationId?: string }>()
  const [messages, setMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Get all conversations
  const allMessages = getMessages(user.id)
  const conversations = useMemo(() => {
    const convMap = new Map<number, any>()
    allMessages.forEach(msg => {
      const otherId = msg.senderId === user.id ? msg.receiverId : msg.senderId
      if (!convMap.has(otherId)) {
      const other = getUserById(otherId)
      const userProfile = getUserProfile(otherId)
        convMap.set(otherId, {
          userId: otherId,
          name: userProfile?.name || other?.email || 'User',
          lastMessage: msg,
          unread: allMessages.filter(m => 
            m.receiverId === user.id && 
            m.senderId === otherId && 
            !m.read
          ).length
        })
      }
    })
    return Array.from(convMap.values()).sort((a, b) => 
      new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime()
    )
  }, [allMessages, user.id])

  useEffect(() => {
    if (conversationId) {
      const otherUserId = Number(conversationId)
      const conversation = getConversation(user.id, otherUserId)
      setMessages(conversation)
      
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [conversationId, user.id])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !conversationId) return

    const message = sendMessage({
      senderId: user.id,
      receiverId: Number(conversationId),
      content: newMessage.trim(),
    })
    
    setMessages([...messages, message])
    setNewMessage('')
    
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  if (!conversationId) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Messages</h1>
        {conversations.length === 0 ? (
          <p className="text-gray-500">No conversations yet. Start messaging from a tutor's profile!</p>
        ) : (
          <div className="space-y-2">
            {conversations.map((conv) => (
              <Link
                key={conv.userId}
                to={`/messages/${conv.userId}`}
                className="block bg-white rounded-lg shadow p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-gray-900">{conv.name}</h3>
                    <p className="text-sm text-gray-600 truncate max-w-md">
                      {conv.lastMessage.content}
                    </p>
                  </div>
                  <div className="text-right">
                    {conv.unread > 0 && (
                      <span className="inline-block bg-blue-600 text-white text-xs font-bold rounded-full px-2 py-1 mb-2">
                        {conv.unread}
                      </span>
                    )}
                    <p className="text-xs text-gray-500">
                      {new Date(conv.lastMessage.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  const otherProfile = getUserProfile(Number(conversationId))
  const otherUser = getUserById(Number(conversationId))
  const otherUserName = otherProfile?.name || otherUser?.email || 'User'

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow-lg h-[600px] flex flex-col">
        {/* Header */}
        <div className="border-b p-4">
          <h2 className="text-xl font-semibold text-gray-900">{otherUserName}</h2>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isOwn = msg.senderId === user.id
            return (
              <div
                key={msg.id}
                className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    isOwn
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${isOwn ? 'text-blue-100' : 'text-gray-500'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="border-t p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

