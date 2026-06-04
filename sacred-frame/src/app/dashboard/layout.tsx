// src/app/dashboard/layout.tsx
// Shared layout for all authenticated pages

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // Update streak on every page load (server-side, silent)
  if (profile) {
    await supabase.rpc('update_streak', { p_user_id: user.id })
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar profile={profile} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title="Sacred Frame" user={profile} />
        <main className="flex-1 overflow-y-auto p-6 parchment-texture">
          {children}
        </main>
      </div>
    </div>
  )
}
