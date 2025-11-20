"use client"

import { useCallback, useEffect, useState } from "react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: number
}

interface Chat {
  id: string
  title: string
  messages: Message[]
  createdAt: number
}

const STORAGE_KEY = "chattix-chats"

export function useChat() {
  const [chats, setChats] = useState<Chat[]>([])
  const [currentChatId, setCurrentChatId] = useState<string>("")

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      setChats(parsed)
      if (parsed.length > 0) {
        setCurrentChatId(parsed[0].id)
      }
    } else {
      createChat()
    }
  }, [])

  const createChat = useCallback(() => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: `Chat ${new Date().toLocaleDateString()}`,
      messages: [],
      createdAt: Date.now(),
    }

    setChats((prev) => {
      const updated = [newChat, ...prev]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })

    setCurrentChatId(newChat.id)
  }, [])

  const deleteChat = useCallback(
    (id: string) => {
      setChats((prev) => {
        const updated = prev.filter((chat) => chat.id !== id)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))

        if (updated.length === 0) {
          const newChat: Chat = {
            id: Date.now().toString(),
            title: `Chat ${new Date().toLocaleDateString()}`,
            messages: [],
            createdAt: Date.now(),
          }
          setChats([newChat])
          setCurrentChatId(newChat.id)
          localStorage.setItem(STORAGE_KEY, JSON.stringify([newChat]))
        } else if (currentChatId === id) {
          setCurrentChatId(updated[0].id)
        }

        return updated
      })
    },
    [currentChatId],
  )

  const selectChat = useCallback((id: string) => {
    setCurrentChatId(id)
  }, [])

  const updateChatTitle = useCallback((id: string, newTitle: string) => {
    setChats((prev) => {
      const updated = prev.map((chat) => (chat.id === id ? { ...chat, title: newTitle } : chat))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const addMessage = useCallback((chatId: string, message: Message) => {
    setChats((prev) =>
      prev.map((chat) => (chat.id === chatId ? { ...chat, messages: [...chat.messages, message] } : chat)),
    )

    // Update local storage
    setChats((prev) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prev))
      return prev
    })
  }, [])

  const getMessages = useCallback(
    (chatId: string) => {
      const chat = chats.find((c) => c.id === chatId)
      return chat?.messages || []
    },
    [chats],
  )

  return {
    chats,
    currentChatId,
    createChat,
    deleteChat,
    selectChat,
    addMessage,
    getMessages,
    updateChatTitle,
  }
}
