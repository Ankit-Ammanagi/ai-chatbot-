import React, { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import ReactMarkdown from 'react-markdown'

const socket = io('http://localhost:3000') // Change if your backend runs elsewhere

const App = () => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    socket.on('ai-message-response', (msg) => {
      const text = typeof msg === 'object' && msg !== null && 'response' in msg ? msg.response : msg
      setMessages((prev) => [...prev, { text, sender: 'bot' }])
    })
    return () => socket.off('ai-message-response')
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setMessages((prev) => [...prev, { text: input, sender: 'user' }])
    socket.emit('ai-message', input)
    setInput('')
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex mb-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-gray-300 text-gray-900 rounded-bl-none'
              }`}
            >
              {msg.sender === 'bot' ? (
                <ReactMarkdown
                  // className="prose prose-sm"
                  children={msg.text}
                />
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} className="flex p-4 bg-white border-t">
        <input
          className="flex-1 border rounded-l px-4 py-2 focus:outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-2 rounded-r hover:bg-blue-600"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export default App
