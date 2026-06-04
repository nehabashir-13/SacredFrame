'use client'
// src/app/profile/ProfileClient.tsx

import { useState } from 'react'
import { Edit2, Save, X } from 'lucide-react'
import { updateProfile } from '@/lib/actions'
import toast from 'react-hot-toast'
import type { Profile, UserBadge, XPTransaction } from '@/types/database'

interface Props {
  profile:    Profile | null
  userBadges: (UserBadge & { badges: { name: string; icon_emoji: string | null; description: string | null } | null })[]
  activity:   XPTransaction[]
}

export function ProfileClient({ profile, userBadges, activity }: Props) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    full_name: profile?.full_name ?? '',
    username:  profile?.username  ?? '',
    bio:       profile?.bio       ?? '',
  })
  const [saving, setSaving] = useState(false)

  const xpToNext   = Math.max(0, (profile?.level ?? 1) * 100 - (profile?.total_xp ?? 0) % 100)
  const xpPct      = ((profile?.total_xp ?? 0) % 100) / 100 * 100
  const initial    = profile?.full_name?.[0]?.toUpperCase() ?? 'U'

  async function handleSave() {
    setSaving(true)
    const result = await updateProfile(form)
    setSaving(false)
    if (result.error) { toast.error(result.error); return }
    toast.success('Profile updated!')
    setEditing(false)
  }

  const ACTIVITY_LABELS: Record<string, string> = {
    read_summary:  '📖 Read a summary',
    quiz_passed:   '✅ Quiz passed',
    book_unlock:   '🔓 Unlocked a book',
    challenge:     '🎯 Challenge completed',
    streak:        '🔥 Streak bonus',
  }

  return (
    <div className="max-w-4xl mx-auto animate-[fade-in_0.4s_ease]">

      {/* Profile Header */}
      <div className="bg-deep rounded-2xl p-8 mb-6 flex gap-6 items-center flex-wrap">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-crimson to-gold flex items-center justify-center text-3xl font-bold text-white flex-shrink-0 border-4 border-gold">
          {initial}
        </div>
        <div className="flex-1 min-w-0">
          {editing ? (
            <div className="space-y-3">
              {[
                { key: 'full_name', placeholder: 'Your name' },
                { key: 'username',  placeholder: '@username' },
                { key: 'bio',       placeholder: 'A short bio...' },
              ].map(({ key, placeholder }) => (
                <input key={key} className="sf-input bg-white/10 border-white/20 text-white placeholder-white/30 text-sm"
                  placeholder={placeholder}
                  value={(form as Record<string,string>)[key]}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              ))}
              <div className="flex gap-2">
                <button onClick={handleSave} disabled={saving}
                  className="btn-gold flex items-center gap-2 text-sm py-2 px-4">
                  <Save size={14} /> {saving ? 'Saving...' : 'Save'}
                </button>
                <button onClick={() => setEditing(false)}
                  className="flex items-center gap-1 text-white/50 text-sm hover:text-white transition-colors">
                  <X size={14} /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="font-cinzel text-2xl text-white mb-1">{profile?.full_name ?? 'Explorer'}</h2>
              <div className="inline-block bg-gold/20 text-gold rounded-full px-3 py-0.5 text-xs mb-2">
                ✨ Level {profile?.level ?? 1} · {profile?.title ?? 'Seeker'}
              </div>
              {profile?.bio && <p className="text-sm text-white/40 italic">{profile.bio}</p>}
            </>
          )}
        </div>
        {!editing && (
          <button onClick={() => setEditing(true)}
            className="flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors">
            <Edit2 size={14} /> Edit
          </button>
        )}

        {/* Stats row */}
        <div className="w-full flex gap-6 flex-wrap mt-2 pt-4 border-t border-white/10">
          {[
            { val: profile?.total_xp?.toLocaleString() ?? 0, label: 'XP' },
            { val: profile?.current_streak ?? 0,             label: 'Streak' },
            { val: `${profile?.books_completed ?? 0}/66`,    label: 'Books' },
            { val: profile?.quizzes_passed ?? 0,             label: 'Quizzes' },
            { val: userBadges.length,                        label: 'Badges' },
          ].map(({ val, label }) => (
            <div key={label} className="text-center">
              <div className="font-cinzel text-xl text-gold">{val}</div>
              <div className="text-[10px] text-white/30 uppercase tracking-wide">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* XP Progress */}
      <div className="sf-card p-5 mb-4">
        <h3 className="sf-section-title">Level Progress</h3>
        <div className="flex justify-between text-xs text-deep/50 mb-2">
          <span>Level {profile?.level ?? 1}</span>
          <span>{xpToNext} XP to Level {(profile?.level ?? 1) + 1}</span>
        </div>
        <div className="prog-bar h-3"><div className="prog-bar-fill" style={{ width: `${xpPct}%` }} /></div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Badges */}
        <div className="sf-card p-5">
          <h3 className="sf-section-title">My Badges</h3>
          {userBadges.length === 0 ? (
            <p className="text-sm text-deep/40 text-center py-4">No badges yet — start reading to earn them!</p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {userBadges.map(ub => (
                <div key={ub.id} className="bg-parchment rounded-xl p-3 text-center border border-parchment-dark">
                  <div className="text-3xl mb-1">{ub.badges?.icon_emoji ?? '🏅'}</div>
                  <div className="text-xs font-medium text-deep">{ub.badges?.name}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="sf-card p-5">
          <h3 className="sf-section-title">Recent Activity</h3>
          <div className="space-y-1">
            {activity.length === 0 ? (
              <p className="text-sm text-deep/40 text-center py-4">No activity yet — start reading!</p>
            ) : activity.map(tx => (
              <div key={tx.id} className="flex items-center justify-between py-2 border-b border-parchment last:border-0">
                <span className="text-sm text-deep">{ACTIVITY_LABELS[tx.reason] ?? tx.reason}</span>
                <span className={`text-sm font-semibold ${tx.amount > 0 ? 'text-gold' : 'text-crimson'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount} XP
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
