// src/app/layout.tsx
import type { Metadata } from 'next'
import { Cinzel, Lora, Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import { XPToastContainer } from '@/components/gamification/XPToast'

const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel', weight: ['400','600','700'] })
const lora   = Lora({ subsets: ['latin'], variable: '--font-lora', style: ['normal','italic'] })
const inter  = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title:       'Sacred Frame — Bible Learning',
  description: 'Duolingo-style Bible learning app with XP, streaks, badges, and unlockable books.',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${lora.variable} ${inter.variable}`}>
      <body className="bg-parchment font-sans text-deep antialiased">
        {children}
        <Toaster position="top-right" />
        <XPToastContainer />
      </body>
    </html>
  )
}
