// src/app/books/[slug]/page.tsx
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { BookClient } from './BookClient'

interface Props { params: { slug: string } }

export default async function BookPage({ params }: Props) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: book }, { data: quiz }] = await Promise.all([
    supabase.from('bible_books').select('*').eq('slug', params.slug).single(),
    supabase.from('quizzes').select('*').eq('book_id',
      (await supabase.from('bible_books').select('id').eq('slug', params.slug).single()).data?.id ?? ''
    ).single(),
  ])

  if (!book) notFound()

  let progress = null
  if (user) {
    const { data } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('book_id', book.id)
      .single()
    progress = data
  }

  const isAccessible = book.is_free || progress?.is_unlocked
  const userPoints   = user
    ? (await supabase.from('profiles').select('points_balance').eq('id', user.id).single()).data?.points_balance ?? 0
    : 0

  return (
    <BookClient
      book={book}
      quiz={quiz}
      progress={progress}
      isAccessible={!!isAccessible}
      userPoints={userPoints}
      userId={user?.id}
    />
  )
}
