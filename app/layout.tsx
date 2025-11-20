import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ChatProvider } from "@/providers/chat-provider"

export const metadata: Metadata = {
  title: "StartOrigin AI - Market Solutions",
  description: "StartOrigin AI - Your AI assistant for solving market problems",
  openGraph: {
    url: "https://startorigin.me",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ChatProvider>{children}</ChatProvider>
        <Analytics />
      </body>
    </html>
  )
}
