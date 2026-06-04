'use client'
// src/components/layout/Topbar.tsx

import Link from 'next/link'
import { Bell, Search } from 'lucide-react'
import { useAppStore } from '@/lib/store'

interface TopbarProps {
  title: string
  user?: { full_name?: string | null; current_streak?: number } | null
}

export function Topbar({ title, user }: TopbarProps) {
  const profile = useAppStore(s => s.profile)
  const streak  = profile?.current_streak ?? user?.current_streak ?? 0

  return (
    <header className="h-14 flex-shrink-0 bg-parchment/95 backdrop-blur-md border-b border-parchment-dark
                       flex items-center px-6 gap-4 z-40">
      <h1 className="font-cinzel text-base font-semibold text-deep">{title}</h1>

      <div className="ml-auto flex items-center gap-3">
        {streak > 0 && (
          <Link href="/streak"
            className="flex items-center gap-1.5 bg-gold/15 border border-gold/40
                       rounded-full px-3 py-1.5 text-xs font-medium text-gold-dark hover:bg-gold/25 transition-colors">
            🔥 {streak} day streak
          </Link>
        )}

        <Link href="/search"
          className="w-9 h-9 rounded-full border border-parchment-dark flex items-center justify-center
                     hover:bg-parchment-dark transition-colors text-deep/60">
          <Search size={16} />
        </Link>

        <button className="w-9 h-9 rounded-full border border-parchment-dark flex items-center justify-center
                           hover:bg-parchment-dark transition-colors text-deep/60 relative">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-crimson rounded-full border border-parchment" />
        </button>

        {!user ? (
          <Link href="/auth/login" className="btn-gold text-sm px-4 py-2 rounded-full">
            Sign In
          </Link>
        ) : (
          <Link href="/profile"
            className="w-9 h-9 rounded-full bg-gradient-to-br from-crimson to-gold
                       flex items-center justify-center text-sm font-bold text-white hover:opacity-90 transition-opacity">
            {user.full_name?.[0]?.toUpperCase() ?? 'U'}
          </Link>
        )}
      </div>
    </header>
  )
}
