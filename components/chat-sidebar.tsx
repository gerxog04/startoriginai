"use client"

import { Plus, Trash2, Edit2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface Chat {
  id: string
  title: string
  createdAt: number
}

interface ChatSidebarProps {
  chats: Chat[]
  currentChatId: string
  onCreateChat: () => void
  onSelectChat: (id: string) => void
  onDeleteChat: (id: string) => void
  onUpdateChatTitle: (id: string, title: string) => void
  onCloseSidebar: () => void
}

export function ChatSidebar({
  chats,
  currentChatId,
  onCreateChat,
  onSelectChat,
  onDeleteChat,
  onUpdateChatTitle,
  onCloseSidebar,
}: ChatSidebarProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")

  const startEdit = (id: string, title: string) => {
    setEditingId(id)
    setEditValue(title)
  }

  const saveEdit = (id: string) => {
    if (editValue.trim()) {
      onUpdateChatTitle(id, editValue)
    }
    setEditingId(null)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">
            StartOrigin <span className="font-light">AI</span>
          </h1>
          <button onClick={onCloseSidebar} className="md:hidden p-1 hover:bg-gray-200 rounded-lg transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>
        <Button
          onClick={onCreateChat}
          className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          New Chat
        </Button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {chats.length === 0 ? (
          <div className="text-center text-gray-400 text-sm py-8">No chats yet. Create one to get started.</div>
        ) : (
          chats.map((chat) => (
            <div key={chat.id} className="group">
              {editingId === chat.id ? (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-100">
                  <input
                    autoFocus
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") saveEdit(chat.id)
                      if (e.key === "Escape") setEditingId(null)
                    }}
                    className="flex-1 px-2 py-1 text-sm bg-white text-gray-900 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                  <button
                    onClick={() => saveEdit(chat.id)}
                    className="text-xs bg-gray-900 text-white px-2 py-1 rounded hover:bg-gray-800"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div
                  className="flex items-center gap-2 p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                  onClick={() => onSelectChat(chat.id)}
                >
                  <div className={`flex-1 min-w-0 ${currentChatId === chat.id ? "bg-gray-200 p-2 rounded" : ""}`}>
                    <p className="text-sm text-gray-700 truncate">{chat.title}</p>
                    <p className="text-xs text-gray-400">{new Date(chat.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        startEdit(chat.id, chat.title)
                      }}
                      className="p-1 hover:bg-gray-300 rounded transition-all"
                    >
                      <Edit2 size={16} className="text-gray-500" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteChat(chat.id)
                      }}
                      className="p-1 hover:bg-gray-300 rounded transition-all"
                    >
                      <Trash2 size={16} className="text-gray-500" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
