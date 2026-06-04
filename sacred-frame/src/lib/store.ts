// src/lib/store.ts
// Global Zustand store — user session, XP toasts, sidebar state

import { create } from 'zustand'
import type { Profile } from '@/types/database'

interface XPToast {
  id:      string
  message: string
  amount:  number
}

interface AppStore {
  // Sidebar
  sidebarCollapsed: boolean
  toggleSidebar: () => void

  // User profile (cached)
  profile: Profile | null
  setProfile: (profile: Profile | null) => void
  updateXP: (amount: number) => void
  updateStreak: (streak: number) => void

  // XP toast notifications
  toasts: XPToast[]
  showXPToast: (message: string, amount: number) => void
  removeToast: (id: string) => void
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Sidebar
  sidebarCollapsed: false,
  toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  // Profile
  profile: null,
  setProfile: (profile) => set({ profile }),
  updateXP: (amount) => set(s => ({
    profile: s.profile
      ? { ...s.profile, total_xp: s.profile.total_xp + amount, points_balance: s.profile.points_balance + amount }
      : null
  })),
  updateStreak: (streak) => set(s => ({
    profile: s.profile ? { ...s.profile, current_streak: streak } : null
  })),

  // XP Toasts
  toasts: [],
  showXPToast: (message, amount) => {
    const id = Math.random().toString(36).slice(2)
    set(s => ({ toasts: [...s.toasts, { id, message, amount }] }))
    setTimeout(() => get().removeToast(id), 3000)
  },
  removeToast: (id) => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })),
}))
