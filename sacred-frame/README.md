# ✝ Sacred Frame — Duolingo for Bible Learning

A full-stack Bible learning app with XP, streaks, badges, locked content, quizzes, leaderboard, and more.

---

## 🚀 Setup Guide (Step by Step)

### 1. Install Dependencies

```bash
cd sacred-frame
npm install
```

---

### 2. Create Your Supabase Project

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Name it `sacred-frame`, choose a region close to you (e.g. Southeast Asia)
3. Save your database password somewhere safe

---

### 3. Run the SQL Schema

In your Supabase dashboard:
1. Go to **SQL Editor** → **New Query**
2. Copy the contents of `supabase/migrations/001_schema.sql` → Run it
3. Then copy `supabase/migrations/002_seed_books.sql` → Run it

This creates all tables, RLS policies, functions, and seeds all 66 Bible books with summaries and quizzes.

---

### 4. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Get these from: **Supabase Dashboard → Settings → API**

---

### 5. Enable Google OAuth (Optional)

In Supabase Dashboard:
1. Go to **Authentication → Providers → Google**
2. Enable it and add your Google OAuth credentials
3. Add `http://localhost:3000/auth/callback` to allowed redirect URLs

---

### 6. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
sacred-frame/
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   ├── login/page.tsx        # Login page
│   │   │   ├── signup/page.tsx       # Signup page
│   │   │   └── callback/route.ts     # OAuth callback
│   │   ├── dashboard/
│   │   │   ├── layout.tsx            # App shell (sidebar + topbar)
│   │   │   └── page.tsx              # Dashboard home
│   │   ├── books/
│   │   │   ├── old-testament/page.tsx
│   │   │   ├── new-testament/page.tsx
│   │   │   └── [slug]/               # Individual book pages
│   │   ├── profile/                  # User profile + edit
│   │   ├── achievements/             # All badges
│   │   ├── challenges/               # Weekly challenges
│   │   ├── leaderboard/              # Global leaderboard
│   │   ├── progress/                 # Reading progress
│   │   ├── favorites/                # Saved books & verses
│   │   ├── search/                   # Book search
│   │   └── settings/                 # App settings
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx           # Collapsible sidebar
│   │   │   └── Topbar.tsx            # Top navigation bar
│   │   └── gamification/
│   │       └── XPToast.tsx           # XP notification toasts
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts             # Browser Supabase client
│   │   │   └── server.ts             # Server Supabase client
│   │   ├── actions.ts                # Server Actions (XP, unlock, etc.)
│   │   └── store.ts                  # Zustand global state
│   ├── types/
│   │   └── database.ts               # TypeScript types
│   └── middleware.ts                 # Auth route protection
├── supabase/
│   └── migrations/
│       ├── 001_schema.sql            # Full DB schema
│       └── 002_seed_books.sql        # All 66 books + quizzes
└── ...config files
```

---

## 🎮 Feature Summary

| Feature | Status |
|---------|--------|
| Email/Password Auth | ✅ |
| Google OAuth | ✅ |
| User Profile (name, bio, avatar) | ✅ |
| XP System (+10 read, +25 quiz, +50 challenge) | ✅ |
| Daily Streak Tracking | ✅ |
| Locked Books + Point Unlock | ✅ |
| All 66 Bible Books with Summaries | ✅ |
| Per-book Quizzes | ✅ |
| Key Characters, Events, Lessons | ✅ |
| Timeline per Book | ✅ |
| Achievement Badges | ✅ |
| Weekly Challenges | ✅ |
| Global Leaderboard | ✅ |
| Favorites (books + verses) | ✅ |
| Progress Tracking | ✅ |
| Collapsible Sidebar | ✅ |
| XP Toast Notifications | ✅ |
| Framer Motion Animations | ✅ |
| Row Level Security | ✅ |

---

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Then in Supabase → Authentication → URL Configuration:
- Add your Vercel URL to **Allowed Redirect URLs**

---

## 🔮 Future Features (AI Integration)

The app is ready for AI features — just add to any page:

```ts
const response = await fetch('/api/ask', {
  method: 'POST',
  body: JSON.stringify({ question: 'Who was Job?', context: book.summary })
})
```

Possible AI features:
- **Ask About Bible** — chat with an AI that knows all 66 books
- **AI Quiz Generator** — infinite quiz questions per book
- **Personalized Reading Plan** — AI recommends next book based on progress
- **Verse Explainer** — paste any verse, get simple explanation
