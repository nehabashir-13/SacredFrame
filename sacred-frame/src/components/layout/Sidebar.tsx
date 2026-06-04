'use client'
// src/components/layout/Sidebar.tsx

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home, BookOpen, Cross, Search, Target, Trophy,
  Flame, BarChart2, Heart, User, Settings,
  ChevronLeft, ChevronRight, Crown
} from 'lucide-react'

const NAV = [
  { label: 'Dashboard',      href: '/dashboard',      icon: Home },
  { label: 'Daily Streak',   href: '/streak',          icon: Flame,    badge: 'streak' },
  { label: 'Challenges',     href: '/challenges',      icon: Target },
  { type: 'divider', label: 'Bible' },
  { label: 'Old Testament',  href: '/books/old-testament', icon: BookOpen },
  { label: 'New Testament',  href: '/books/new-testament', icon: Cross },
  { label: 'Search',         href: '/search',          icon: Search },
  { label: 'Favorites',      href: '/favorites',       icon: Heart },
  { type: 'divider', label: 'Progress' },
  { label: 'Achievements',   href: '/achievements',    icon: Trophy },
  { label: 'Progress',       href: '/progress',        icon: BarChart2 },
  { label: 'Leaderboard',    href: '/leaderboard',     icon: Crown },
  { type: 'divider', label: 'Account' },
  { label: 'Profile',        href: '/profile',         icon: User },
  { label: 'Settings',       href: '/settings',        icon: Settings },
] as const

interface SidebarProps { profile?: { full_name?: string | null; total_xp?: number; current_streak?: number; level?: number } | null }

export function Sidebar({ profile }: SidebarProps) {
  const collapsed = useAppStore(s => s.sidebarCollapsed)
  const toggle    = useAppStore(s => s.toggleSidebar)
  const pathname  = usePathname()

  const xpToNext = profile ? Math.max(0, (profile.level ?? 1) * 100 - (profile.total_xp ?? 0) % 100) : 100
  const xpPct    = profile ? (((profile.total_xp ?? 0) % 100) / 100) * 100 : 0

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 260 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative flex flex-col bg-deep border-r border-deep-3 overflow-hidden flex-shrink-0 z-50"
      style={{ minWidth: collapsed ? 64 : 260 }}
    >
      {/* Toggle button */}
      <button
        onClick={toggle}
        className="absolute -right-3.5 top-5 z-50 w-7 h-7 rounded-full bg-gold border-2 border-deep
                   flex items-center justify-center text-deep cursor-pointer hover:bg-gold-light transition-colors"
      >
        {collapsed ? <ChevronRight size={12} strokeWidth={3} /> : <ChevronLeft size={12} strokeWidth={3} />}
      </button>

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gold/20 flex-shrink-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center flex-shrink-0">
          <span className="font-cinzel text-lg text-deep font-bold">✝</span>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="font-cinzel text-sm text-gold leading-none">Sacred Frame</div>
              <div className="text-[10px] text-white/30 tracking-widest uppercase mt-0.5">Bible Learning</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User mini */}
      <Link href="/profile"
        className="flex items-center gap-2.5 px-3 py-3 border-b border-gold/10 hover:bg-gold/5 transition-colors flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-crimson to-gold flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
          {profile?.full_name?.[0]?.toUpperCase() ?? 'U'}
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div className="flex-1 min-w-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="text-xs font-medium text-white truncate">{profile?.full_name ?? 'Explorer'}</div>
              <div className="text-[10px] text-gold">✨ Level {profile?.level ?? 1}</div>
            </motion.div>
          )}
        </AnimatePresence>
        {!collapsed && profile?.current_streak ? (
          <div className="flex-shrink-0 bg-gold/15 border border-gold/30 rounded-full px-2 py-0.5 text-[10px] text-gold">
            🔥 {profile.current_streak}
          </div>
        ) : null}
      </Link>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2">
        {NAV.map((item, i) => {
          if ('type' in item && item.type === 'divider') {
            return (
              <div key={i} className="px-4 py-1 mt-2">
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      className="text-[9px] text-white/25 uppercase tracking-widest"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            )
          }
          if (!('href' in item)) return null
          const Icon = item.icon as React.ComponentType<{ size?: number; className?: string }>
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-0' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className={isActive ? 'text-gold' : 'text-white/40'} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    className="text-sm flex-1"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )
        })}
      </nav>

      {/* XP bar footer */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            className="px-4 py-3 border-t border-gold/10 flex-shrink-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            <div className="flex justify-between text-[10px] text-white/30 mb-1.5">
              <span>{profile?.total_xp?.toLocaleString() ?? 0} XP</span>
              <span>{xpToNext} XP to Lv {(profile?.level ?? 1) + 1}</span>
            </div>
            <div className="bg-white/10 rounded-full h-1.5">
              <div className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light transition-all duration-700"
                style={{ width: `${xpPct}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  )
}
