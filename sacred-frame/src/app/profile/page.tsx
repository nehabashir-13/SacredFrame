// src/app/profile/page.tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ProfileClient } from './ProfileClient'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const [{ data: profile }, { data: userBadges }, { data: recentActivity }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('user_badges').select('*, badges(*)').eq('user_id', user.id),
    supabase.from('xp_transactions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10),
  ])

  return <ProfileClient profile={profile} userBadges={userBadges ?? []} activity={recentActivity ?? []} />
}
