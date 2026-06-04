'use server'
// src/lib/actions.ts
// All Supabase mutations as Server Actions

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// ── Add XP & update streak in one call ──────────────────────
export async function earnXP(amount: number, reason: string, refId?: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  // Call the DB function
  const { error } = await supabase.rpc('add_xp', {
    p_user_id: user.id,
    p_amount:  amount,
    p_reason:  reason,
    p_ref_id:  refId ?? null,
  })

  if (error) return { error: error.message }
  revalidatePath('/dashboard')
  return { success: true }
}

// ── Update daily streak ──────────────────────────────────────
export async function updateDailyStreak() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { streak: 0 }

  const { data, error } = await supabase.rpc('update_streak', {
    p_user_id: user.id,
  })

  if (error) return { streak: 0, error: error.message }
  return { streak: data as number }
}

// ── Mark a book as read ──────────────────────────────────────
export async function markBookRead(bookId: string, xpReward: number) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('user_progress')
    .upsert({
      user_id:      user.id,
      book_id:      bookId,
      is_read:      true,
      read_at:      new Date().toISOString(),
      progress_pct: 100,
      xp_earned:    xpReward,
    }, { onConflict: 'user_id,book_id' })

  if (error) return { error: error.message }

  // Increment books_completed on profile
  await supabase.rpc('add_xp', {
    p_user_id: user.id,
    p_amount:  xpReward,
    p_reason:  'read_summary',
    p_ref_id:  bookId,
  })

  await supabase
    .from('profiles')
    .update({ books_completed: supabase.rpc('books_completed' as never) })
    .eq('id', user.id)

  revalidatePath('/books')
  revalidatePath('/dashboard')
  return { success: true }
}

// ── Submit quiz answer ───────────────────────────────────────
export async function submitQuiz(
  bookId:       string,
  quizId:       string,
  isCorrect:    boolean,
  xpReward:     number
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  await supabase
    .from('user_progress')
    .upsert({
      user_id:       user.id,
      book_id:       bookId,
      quiz_passed:   isCorrect,
      quiz_score:    isCorrect ? 100 : 0,
      quiz_attempts: 1,
    }, { onConflict: 'user_id,book_id' })

  if (isCorrect) {
    await supabase.rpc('add_xp', {
      p_user_id: user.id,
      p_amount:  xpReward,
      p_reason:  'quiz_passed',
      p_ref_id:  quizId,
    })

    // Update quizzes_passed
    await supabase
      .from('profiles')
      .update({ quizzes_passed: supabase.rpc('quizzes_passed' as never) })
      .eq('id', user.id)
  }

  revalidatePath('/books')
  return { success: true, xpEarned: isCorrect ? xpReward : 0 }
}

// ── Unlock a book with points ────────────────────────────────
export async function unlockBook(bookId: string, cost: number) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  // Check balance
  const { data: profile } = await supabase
    .from('profiles')
    .select('points_balance')
    .eq('id', user.id)
    .single()

  if (!profile || profile.points_balance < cost) {
    return { error: 'Not enough points' }
  }

  // Deduct points
  await supabase
    .from('profiles')
    .update({ points_balance: profile.points_balance - cost })
    .eq('id', user.id)

  // Log negative XP transaction (spend)
  await supabase
    .from('xp_transactions')
    .insert({ user_id: user.id, amount: -cost, reason: 'book_unlock', reference_id: bookId })

  // Mark as unlocked in progress
  await supabase
    .from('user_progress')
    .upsert({ user_id: user.id, book_id: bookId, is_unlocked: true }, { onConflict: 'user_id,book_id' })

  revalidatePath('/books')
  return { success: true }
}

// ── Toggle favorite ──────────────────────────────────────────
export async function toggleFavorite(bookId: string, currentValue: boolean) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  await supabase
    .from('user_progress')
    .upsert(
      { user_id: user.id, book_id: bookId, is_favorited: !currentValue },
      { onConflict: 'user_id,book_id' }
    )

  revalidatePath('/favorites')
  return { success: true }
}

// ── Save a verse ─────────────────────────────────────────────
export async function saveVerse(bookId: string, reference: string, text: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  await supabase
    .from('saved_verses')
    .insert({ user_id: user.id, book_id: bookId, verse_reference: reference, verse_text: text })

  revalidatePath('/favorites')
  return { success: true }
}

// ── Update profile ───────────────────────────────────────────
export async function updateProfile(data: {
  username?:  string
  full_name?: string
  bio?:       string
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('profiles')
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq('id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/profile')
  return { success: true }
}
