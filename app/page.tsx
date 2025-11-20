"use client"

import { useChat } from "@/hooks/use-chat"
import { ChatSidebar } from "@/components/chat-sidebar"
import { ChatWindow } from "@/components/chat-window"
import { useState } from "react"

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { chats, currentChatId, createChat, selectChat, deleteChat, updateChatTitle } = useChat()

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 flex flex-col overflow-hidden md:relative md:w-64`}
      >
        <ChatSidebar
          chats={chats}
          currentChatId={currentChatId}
          onCreateChat={createChat}
          onSelectChat={(id) => {
            selectChat(id)
            setSidebarOpen(false)
          }}
          onDeleteChat={deleteChat}
          onUpdateChatTitle={updateChatTitle}
          onCloseSidebar={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <ChatWindow
          chatId={currentChatId}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
      </div>
    </div>
  )
}
