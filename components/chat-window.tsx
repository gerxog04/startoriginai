"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Menu, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChat } from "@/hooks/use-chat"

interface ChatWindowProps {
  chatId: string
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: number
}

function parseMarkdown(text: string | undefined) {
  if (!text) return ""

  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

export function ChatWindow({ chatId, onToggleSidebar, sidebarOpen }: ChatWindowProps) {
  const { getMessages, addMessage } = useChat()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages(getMessages(chatId) || [])
  }, [chatId, getMessages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMessage])
    addMessage(chatId, userMessage)
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      addMessage(chatId, assistantMessage)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-gray-200 p-4 flex items-center gap-4">
        <button onClick={onToggleSidebar} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
          <Menu size={20} />
        </button>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900">
            StartOrigin <span className="font-light">AI</span>
          </h2>
          <p className="text-xs text-gray-400">
            <a href="https://startorigin.me" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600">
              startorigin.me
            </a>{" "}
            •{" "}
            <a
              href="https://ai.startorigin.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-600"
            >
              ai.startorigin.me
            </a>
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">StartOrigin AI</h3>
              <p className="text-gray-500">Solutions for market problems. Ask me anything about business challenges.</p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.role === "user"
                    ? "bg-gray-900 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-900 rounded-bl-none"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap break-words">
                  {message.role === "assistant" ? parseMarkdown(message.content) : message.content}
                </p>
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 p-4">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask StartOrigin AI..."
            disabled={loading}
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-900 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          />
          <Button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-gray-900 text-white hover:bg-gray-800 rounded-lg p-2"
          >
            <Send size={20} />
          </Button>
        </form>
      </div>
    </div>
  )
}
