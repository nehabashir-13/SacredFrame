'use client'
// src/app/auth/signup/page.tsx

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const router   = useRouter()
  const supabase = createClient()
  const [form, setForm] = useState({ name: '', email: '', password: '', bio: '' })
  const [loading, setLoading] = useState(false)

  function update(field: string, val: string) {
    setForm(f => ({ ...f, [field]: val }))
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email:    form.email,
      password: form.password,
      options:  { data: { full_name: form.name } }
    })
    if (error) { toast.error(error.message); setLoading(false); return }

    // Update bio if provided
    if (form.bio) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        await supabase.from('profiles').update({ bio: form.bio }).eq('id', user.id)
      }
    }

    toast.success('Account created! Welcome to Sacred Frame 🙏')
    router.push('/dashboard')
    router.refresh()
  }

  async function handleGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${location.origin}/auth/callback` }
    })
    if (error) toast.error(error.message)
  }

  return (
    <div className="min-h-screen bg-parchment flex items-center justify-center p-4">
      <div className="fixed inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
        <span className="text-[40rem] font-cinzel text-deep">✝</span>
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-deep mx-auto mb-4 flex items-center justify-center">
            <span className="font-cinzel text-3xl text-gold">✝</span>
          </div>
          <h1 className="font-cinzel text-2xl text-deep mb-1">Sacred Frame</h1>
          <p className="text-sm text-deep/50">Create your free account</p>
        </div>

        <div className="sf-card p-8">
          <div className="flex bg-parchment rounded-xl p-1 mb-6">
            <Link href="/auth/login" className="flex-1 py-2 text-center text-sm text-deep/50 hover:text-deep transition-colors">Sign In</Link>
            <div className="flex-1 py-2 text-center text-sm font-medium bg-white rounded-lg shadow-sm text-deep">Create Account</div>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {[
              { field: 'name',     label: 'Full Name',  type: 'text',     placeholder: 'Your name' },
              { field: 'email',    label: 'Email',      type: 'email',    placeholder: 'your@email.com' },
              { field: 'password', label: 'Password',   type: 'password', placeholder: 'Create a strong password' },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field}>
                <label className="block text-[11px] font-medium text-deep/50 uppercase tracking-wide mb-1.5">{label}</label>
                <input className="sf-input" type={type} placeholder={placeholder}
                  value={(form as Record<string,string>)[field]}
                  onChange={e => update(field, e.target.value)} required />
              </div>
            ))}
            <div>
              <label className="block text-[11px] font-medium text-deep/50 uppercase tracking-wide mb-1.5">
                Bio <span className="normal-case text-deep/30">(optional)</span>
              </label>
              <input className="sf-input" type="text" placeholder="A short bio about yourself..."
                value={form.bio} onChange={e => update('bio', e.target.value)} />
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full text-sm disabled:opacity-60">
              {loading ? 'Creating account...' : 'Create My Account'}
            </button>
          </form>

          <div className="text-center text-xs text-deep/30 my-4">— or sign up with —</div>
          <button onClick={handleGoogle}
            className="w-full py-3 rounded-xl border-2 border-parchment-dark bg-white flex items-center justify-center gap-2
                       text-sm font-medium text-deep hover:border-gold transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-deep/40 mt-6">
            Already have an account? <Link href="/auth/login" className="text-gold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
