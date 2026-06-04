-- ============================================================
-- SACRED FRAME — Complete Supabase Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. PROFILES TABLE
--    Extends Supabase auth.users with app-specific data
-- ============================================================
CREATE TABLE public.profiles (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username        TEXT UNIQUE,
  full_name       TEXT,
  bio             TEXT,
  avatar_url      TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),

  -- Gamification
  total_xp        INTEGER DEFAULT 0,
  level           INTEGER DEFAULT 1,
  current_streak  INTEGER DEFAULT 0,
  longest_streak  INTEGER DEFAULT 0,
  last_active_date DATE DEFAULT CURRENT_DATE,

  -- Stats
  books_completed INTEGER DEFAULT 0,
  quizzes_passed  INTEGER DEFAULT 0,
  points_balance  INTEGER DEFAULT 0,   -- used for unlocking books
  title           TEXT DEFAULT 'Seeker'  -- special titles earned
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- 2. BIBLE_BOOKS TABLE
--    All 66 books with metadata + lock/unlock config
-- ============================================================
CREATE TABLE public.bible_books (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug            TEXT UNIQUE NOT NULL,       -- e.g. "genesis", "matthew"
  name            TEXT NOT NULL,              -- e.g. "Genesis"
  testament       TEXT NOT NULL CHECK (testament IN ('old', 'new')),
  book_number     INTEGER NOT NULL,           -- 1–66
  category        TEXT NOT NULL,             -- Pentateuch, Gospel, Epistle, etc.
  chapters        INTEGER NOT NULL,
  is_free         BOOLEAN DEFAULT FALSE,      -- free to read without points
  unlock_cost     INTEGER DEFAULT 0,          -- points needed to unlock
  summary         TEXT,
  key_characters  TEXT[],                    -- array of character names
  key_events      TEXT[],
  key_lessons     TEXT[],
  timeline_text   TEXT,
  xp_reward       INTEGER DEFAULT 10,        -- XP for reading summary
  quiz_xp_reward  INTEGER DEFAULT 25,        -- XP for passing quiz
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. QUIZZES TABLE
--    One quiz per book (expandable to multiple)
-- ============================================================
CREATE TABLE public.quizzes (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  book_id         UUID REFERENCES public.bible_books(id) ON DELETE CASCADE,
  question        TEXT NOT NULL,
  options         JSONB NOT NULL,             -- ["A","B","C","D"]
  correct_index   INTEGER NOT NULL,           -- 0-based index
  explanation     TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 4. USER_PROGRESS TABLE
--    Per-user, per-book progress tracking
-- ============================================================
CREATE TABLE public.user_progress (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  book_id         UUID REFERENCES public.bible_books(id) ON DELETE CASCADE,
  is_unlocked     BOOLEAN DEFAULT FALSE,
  is_read         BOOLEAN DEFAULT FALSE,
  read_at         TIMESTAMPTZ,
  progress_pct    INTEGER DEFAULT 0,          -- 0–100
  quiz_passed     BOOLEAN DEFAULT FALSE,
  quiz_score      INTEGER DEFAULT 0,
  quiz_attempts   INTEGER DEFAULT 0,
  xp_earned       INTEGER DEFAULT 0,
  is_favorited    BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, book_id)
);

-- ============================================================
-- 5. STREAK_LOG TABLE
--    Daily login/activity tracking
-- ============================================================
CREATE TABLE public.streak_log (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  log_date        DATE NOT NULL DEFAULT CURRENT_DATE,
  xp_earned       INTEGER DEFAULT 0,
  books_read      INTEGER DEFAULT 0,
  quizzes_done    INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, log_date)
);

-- ============================================================
-- 6. XP_TRANSACTIONS TABLE
--    Full XP history (audit trail)
-- ============================================================
CREATE TABLE public.xp_transactions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount          INTEGER NOT NULL,            -- positive = earned, negative = spent
  reason          TEXT NOT NULL,              -- "read_summary", "quiz_passed", etc.
  reference_id    UUID,                       -- book_id or challenge_id
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 7. BADGES TABLE
--    All available badges in the system
-- ============================================================
CREATE TABLE public.badges (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug            TEXT UNIQUE NOT NULL,
  name            TEXT NOT NULL,
  description     TEXT,
  icon_emoji      TEXT,
  condition_type  TEXT NOT NULL,              -- "streak", "books_read", "xp", "quiz", "challenge"
  condition_value INTEGER NOT NULL,           -- e.g. 7 for 7-day streak
  xp_reward       INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 8. USER_BADGES TABLE
--    Badges earned by each user
-- ============================================================
CREATE TABLE public.user_badges (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  badge_id        UUID REFERENCES public.badges(id) ON DELETE CASCADE,
  earned_at       TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- ============================================================
-- 9. CHALLENGES TABLE
--    Weekly/monthly challenges
-- ============================================================
CREATE TABLE public.challenges (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title           TEXT NOT NULL,
  description     TEXT,
  icon_emoji      TEXT,
  challenge_type  TEXT NOT NULL,              -- "read_books", "streak", "quiz"
  target_books    TEXT[],                     -- slugs of required books
  target_count    INTEGER DEFAULT 1,
  xp_reward       INTEGER DEFAULT 100,
  badge_id        UUID REFERENCES public.badges(id),
  starts_at       TIMESTAMPTZ,
  ends_at         TIMESTAMPTZ,
  is_active       BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 10. USER_CHALLENGES TABLE
--     User progress on each challenge
-- ============================================================
CREATE TABLE public.user_challenges (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  challenge_id    UUID REFERENCES public.challenges(id) ON DELETE CASCADE,
  progress        INTEGER DEFAULT 0,
  is_completed    BOOLEAN DEFAULT FALSE,
  completed_at    TIMESTAMPTZ,
  xp_earned       INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, challenge_id)
);

-- ============================================================
-- 11. SAVED_VERSES TABLE
--     User's favorite verses
-- ============================================================
CREATE TABLE public.saved_verses (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  book_id         UUID REFERENCES public.bible_books(id) ON DELETE CASCADE,
  verse_reference TEXT NOT NULL,              -- e.g. "John 3:16"
  verse_text      TEXT NOT NULL,
  note            TEXT,
  saved_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.streak_log      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_verses    ENABLE ROW LEVEL SECURITY;

-- Profiles: users see their own, public can see all (for leaderboard)
CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (TRUE);
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- User progress: private per user
CREATE POLICY "Users manage own progress"
  ON public.user_progress FOR ALL USING (auth.uid() = user_id);

-- Streak log: private per user
CREATE POLICY "Users manage own streak"
  ON public.streak_log FOR ALL USING (auth.uid() = user_id);

-- XP transactions: private per user
CREATE POLICY "Users view own XP"
  ON public.xp_transactions FOR ALL USING (auth.uid() = user_id);

-- Badges: private per user
CREATE POLICY "Users view own badges"
  ON public.user_badges FOR ALL USING (auth.uid() = user_id);

-- Challenges: private per user
CREATE POLICY "Users manage own challenges"
  ON public.user_challenges FOR ALL USING (auth.uid() = user_id);

-- Saved verses: private per user
CREATE POLICY "Users manage own verses"
  ON public.saved_verses FOR ALL USING (auth.uid() = user_id);

-- Bible books and badges: public read
CREATE POLICY "Bible books are public"
  ON public.bible_books FOR SELECT USING (TRUE);
CREATE POLICY "Badges are public"
  ON public.badges FOR SELECT USING (TRUE);
CREATE POLICY "Challenges are public"
  ON public.challenges FOR SELECT USING (TRUE);
CREATE POLICY "Quizzes are public"
  ON public.quizzes FOR SELECT USING (TRUE);

ALTER TABLE public.bible_books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenges  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes     ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- USEFUL VIEWS
-- ============================================================

-- Leaderboard view
CREATE VIEW public.leaderboard AS
SELECT
  id,
  username,
  full_name,
  avatar_url,
  total_xp,
  level,
  current_streak,
  books_completed,
  title,
  RANK() OVER (ORDER BY total_xp DESC) AS rank
FROM public.profiles
ORDER BY total_xp DESC
LIMIT 100;

-- ============================================================
-- SEED: Default Badges
-- ============================================================
INSERT INTO public.badges (slug, name, description, icon_emoji, condition_type, condition_value, xp_reward) VALUES
('genesis-explorer',    'Genesis Explorer',     'Read the book of Genesis',          '🏅', 'books_read',  1,  0),
('gospel-reader',       'Gospel Reader',        'Read all 4 Gospels',                '✝️', 'books_read',  4,  50),
('7-day-streak',        '7 Day Streak',         'Login 7 days in a row',             '🔥', 'streak',      7,  30),
('30-day-streak',       '30 Day Streak',        'Login 30 days in a row',            '👑', 'streak',      30, 100),
('xp-hunter',           'XP Hunter',            'Earn 1,000 XP total',               '⚡', 'xp',          1000, 0),
('first-steps',         'First Steps',          'Pass your first quiz',              '📖', 'quiz',        1,  0),
('ot-master',           'Old Testament Master', 'Read all 39 Old Testament books',   '📜', 'books_read',  39, 200),
('nt-scholar',          'New Testament Scholar','Read all 27 New Testament books',   '🕊️', 'books_read',  27, 150),
('bible-historian',     'Bible Historian',      'Complete all 66 books',             '🌟', 'books_read',  66, 500),
('knowledge-seeker',    'Knowledge Seeker',     'Pass 10 quizzes',                   '🧠', 'quiz',        10, 25),
('moses-challenge',     'Moses Badge',          'Complete the Moses Challenge',      '⛵', 'challenge',   1,  0),
('wisdom-seeker',       'Wisdom Seeker',        'Read Proverbs and Psalms',          '🕊️', 'challenge',   1,  0);

-- ============================================================
-- SEED: Default Challenges
-- ============================================================
INSERT INTO public.challenges (title, description, icon_emoji, challenge_type, target_books, target_count, xp_reward) VALUES
('Moses Challenge',  'Read Exodus and Leviticus',      '⛵', 'read_books', ARRAY['exodus','leviticus'],          2,  100),
('Gospel Reader',    'Read all four Gospels',           '✝️', 'read_books', ARRAY['matthew','mark','luke','john'], 4,  150),
('Wisdom Seeker',    'Read Proverbs and Psalms',        '🕊️', 'read_books', ARRAY['proverbs','psalms'],           2,  80),
('7-Day Scholar',    'Log in 7 days in a row',          '📖', 'streak',     NULL,                                 7,  50),
('Creation Week',    'Read Genesis and Exodus',         '🌍', 'read_books', ARRAY['genesis','exodus'],            2,  75),
('Prophecy Path',    'Read Isaiah, Jeremiah, Ezekiel',  '📜', 'read_books', ARRAY['isaiah','jeremiah','ezekiel'], 3,  200);

-- ============================================================
-- HELPER FUNCTION: Add XP to a user
-- ============================================================
CREATE OR REPLACE FUNCTION public.add_xp(
  p_user_id UUID,
  p_amount   INTEGER,
  p_reason   TEXT,
  p_ref_id   UUID DEFAULT NULL
)
RETURNS VOID AS $$
DECLARE
  v_new_xp      INTEGER;
  v_new_level   INTEGER;
  v_new_points  INTEGER;
BEGIN
  -- Log the transaction
  INSERT INTO public.xp_transactions (user_id, amount, reason, reference_id)
  VALUES (p_user_id, p_amount, p_reason, p_ref_id);

  -- Update profile totals
  UPDATE public.profiles
  SET
    total_xp       = total_xp + p_amount,
    points_balance = points_balance + p_amount,
    level          = GREATEST(1, FLOOR((total_xp + p_amount) / 100) + 1),
    updated_at     = NOW()
  WHERE id = p_user_id
  RETURNING total_xp, level INTO v_new_xp, v_new_level;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================
-- HELPER FUNCTION: Update daily streak
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_streak(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
  v_last_date     DATE;
  v_today         DATE := CURRENT_DATE;
  v_streak        INTEGER;
BEGIN
  SELECT last_active_date, current_streak
  INTO v_last_date, v_streak
  FROM public.profiles
  WHERE id = p_user_id;

  IF v_last_date = v_today THEN
    RETURN v_streak; -- already logged today
  ELSIF v_last_date = v_today - 1 THEN
    v_streak := v_streak + 1; -- consecutive day
  ELSE
    v_streak := 1; -- streak broken, restart
  END IF;

  UPDATE public.profiles
  SET
    current_streak   = v_streak,
    longest_streak   = GREATEST(longest_streak, v_streak),
    last_active_date = v_today,
    updated_at       = NOW()
  WHERE id = p_user_id;

  INSERT INTO public.streak_log (user_id, log_date)
  VALUES (p_user_id, v_today)
  ON CONFLICT (user_id, log_date) DO NOTHING;

  RETURN v_streak;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
