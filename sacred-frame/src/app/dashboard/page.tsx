// src/app/dashboard/page.tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import type { BibleBook, UserProgress, Challenge, UserChallenge, LeaderboardRow } from '@/types/database'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const [
    { data: profile },
    { data: recentBooks },
    { data: activeChallenges },
    { data: leaderboard },
    { data: userBadges },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('bible_books')
      .select('*, user_progress(*)')
      .eq('user_progress.user_id', user.id)
      .eq('is_free', true)
      .limit(3),
    supabase.from('challenges')
      .select('*, user_challenges(*)')
      .eq('is_active', true)
      .eq('user_challenges.user_id', user.id)
      .limit(3),
    supabase.from('leaderboard').select('*').limit(5),
    supabase.from('user_badges')
      .select('*, badges(*)')
      .eq('user_id', user.id)
      .limit(4),
  ])

  const name      = profile?.full_name?.split(' ')[0] ?? 'Explorer'
  const xp        = profile?.total_xp ?? 0
  const streak    = profile?.current_streak ?? 0
  const books     = profile?.books_completed ?? 0
  const level     = profile?.level ?? 1
  const points    = profile?.points_balance ?? 0

  const verses = [
    '"Thy word is a lamp unto my feet, and a light unto my path." — Psalm 119:105',
    '"I can do all things through Christ who strengthens me." — Philippians 4:13',
    '"For God so loved the world that He gave His only Son." — John 3:16',
    '"Be strong and courageous. Do not be afraid." — Joshua 1:9',
  ]
  const dailyVerse = verses[new Date().getDay() % verses.length]

  return (
    <div className="max-w-6xl mx-auto animate-[fade-in_0.4s_ease]">

      {/* Welcome banner */}
      <div className="relative bg-deep rounded-2xl p-7 mb-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(ellipse at 80% 50%, #C9A84C 0%, transparent 60%)' }} />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-8xl opacity-10 font-cinzel select-none">✝</div>
        <p className="text-[11px] text-gold uppercase tracking-widest mb-1">Welcome back</p>
        <h2 className="font-cinzel text-2xl text-white mb-1">{name} 👋</h2>
        <p className="text-sm text-white/40 italic">{dailyVerse}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { icon: '⚡', value: xp.toLocaleString(), label: 'Total XP',    color: 'from-gold to-gold-light' },
          { icon: '🔥', value: streak,              label: 'Day Streak',  color: 'from-crimson to-crimson-light' },
          { icon: '📚', value: `${books}/66`,       label: 'Books Read',  color: 'from-sacred-teal to-emerald-400' },
          { icon: '💰', value: points.toLocaleString(), label: 'Points',  color: 'from-sacred-blue to-blue-400' },
        ].map(s => (
          <div key={s.label} className="sf-card p-4 relative overflow-hidden">
            <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${s.color}`} />
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="font-cinzel text-2xl font-semibold">{s.value}</div>
            <div className="text-[11px] text-deep/50 uppercase tracking-wide mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Continue Reading */}
      <h3 className="sf-section-title">Continue Reading</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {(recentBooks ?? []).map((book: BibleBook & { user_progress?: UserProgress[] }) => {
          const prog = book.user_progress?.[0]
          return (
            <Link key={book.id} href={`/books/${book.slug}`} className="book-card group">
              <span className="free-badge mb-2">✅ Free</span>
              <p className="text-[10px] text-deep/40 uppercase tracking-wide">{book.testament === 'old' ? 'Old' : 'New'} Testament</p>
              <h4 className="font-cinzel text-base mb-1 group-hover:text-gold-dark transition-colors">{book.name}</h4>
              <p className="text-xs text-deep/50 italic mb-3 line-clamp-2">{book.summary?.slice(0, 90)}...</p>
              <div className="prog-bar h-1 mb-2"><div className="prog-bar-fill" style={{ width: `${prog?.progress_pct ?? 0}%` }} /></div>
              <div className="flex justify-between text-[11px]">
                <span className="text-gold">{prog?.progress_pct ?? 0}% complete</span>
                <span className="text-deep/40">+{book.xp_reward} XP</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Bottom row: Leaderboard + Challenges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Leaderboard */}
        <div className="sf-card p-5">
          <h3 className="sf-section-title">👑 Leaderboard</h3>
          <div className="space-y-1">
            {(leaderboard ?? []).map((row: LeaderboardRow, i: number) => {
              const isYou = row.id === user.id
              const rankColors = ['bg-gold text-deep','bg-gray-300 text-gray-700','bg-amber-700 text-white']
              return (
                <div key={row.id} className={`flex items-center gap-3 py-2 px-2 rounded-lg ${isYou ? 'bg-gold/10' : 'hover:bg-parchment'} transition-colors`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${rankColors[i] ?? 'bg-parchment text-deep/50'}`}>
                    {i + 1}
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-crimson to-gold flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                    {(row.full_name ?? row.username ?? '?')[0].toUpperCase()}
                  </div>
                  <span className="flex-1 text-sm font-medium">{row.full_name ?? row.username ?? 'Unknown'} {isYou && <span className="text-[10px] text-crimson bg-crimson/10 rounded-full px-1.5 py-0.5">You</span>}</span>
                  <span className="text-sm font-semibold text-gold">{row.total_xp?.toLocaleString()} XP</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Active Challenges */}
        <div className="sf-card p-5">
          <h3 className="sf-section-title">🎯 Active Challenges</h3>
          <div className="space-y-3">
            {(activeChallenges ?? []).map((ch: Challenge & { user_challenges?: UserChallenge[] }) => {
              const uc    = ch.user_challenges?.[0]
              const pct   = uc ? Math.round((uc.progress / ch.target_count) * 100) : 0
              return (
                <div key={ch.id} className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-crimson/10 flex items-center justify-center text-xl flex-shrink-0">
                    {ch.icon_emoji ?? '📖'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium mb-0.5">{ch.title}</div>
                    <div className="text-xs text-deep/50 mb-2">{ch.description}</div>
                    <div className="prog-bar h-1.5">
                      <div className="h-full rounded-full bg-gradient-to-r from-crimson to-crimson-light transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex justify-between text-[10px] mt-1">
                      <span className="text-deep/40">{uc?.progress ?? 0}/{ch.target_count}</span>
                      <span className="text-gold">+{ch.xp_reward} XP</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
