'use client'
// src/app/books/[slug]/BookClient.tsx

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Lock, CheckCircle } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { markBookRead, submitQuiz, unlockBook, toggleFavorite } from '@/lib/actions'
import toast from 'react-hot-toast'
import type { BibleBook, Quiz, UserProgress } from '@/types/database'

interface Props {
  book:         BibleBook
  quiz:         Quiz | null
  progress:     UserProgress | null
  isAccessible: boolean
  userPoints:   number
  userId?:      string
}

const TABS = ['📜 Summary', '🔑 Key Info', '❓ Quiz', '📅 Timeline']

export function BookClient({ book, quiz, progress, isAccessible, userPoints, userId }: Props) {
  const [activeTab,    setActiveTab]    = useState(0)
  const [quizAnswered, setQuizAnswered] = useState(progress?.quiz_passed ?? false)
  const [selected,     setSelected]     = useState<number | null>(null)
  const [showUnlock,   setShowUnlock]   = useState(false)
  const [favorited,    setFavorited]    = useState(progress?.is_favorited ?? false)
  const [isRead,       setIsRead]       = useState(progress?.is_read ?? false)
  const [unlocking,    setUnlocking]    = useState(false)
  const showXPToast = useAppStore(s => s.showXPToast)

  async function handleMarkRead() {
    if (!userId || isRead) return
    await markBookRead(book.id, book.xp_reward)
    setIsRead(true)
    showXPToast('Book read! 📖', book.xp_reward)
    toast.success(`+${book.xp_reward} XP earned!`)
  }

  async function handleQuiz(idx: number) {
    if (quizAnswered || !quiz) return
    setSelected(idx)
    setQuizAnswered(true)
    const correct = idx === quiz.correct_index
    const result  = await submitQuiz(book.id, quiz.id, correct, book.quiz_xp_reward)
    if (correct) {
      showXPToast('Correct answer! 🎉', book.quiz_xp_reward)
      toast.success(`+${book.quiz_xp_reward} XP earned!`)
    } else {
      toast.error('Not quite — keep studying!')
    }
  }

  async function handleUnlock() {
    if (!userId) { toast.error('Please sign in first'); return }
    setUnlocking(true)
    const result = await unlockBook(book.id, book.unlock_cost)
    setUnlocking(false)
    if (result.error) { toast.error(result.error); return }
    setShowUnlock(false)
    toast.success(`🔓 ${book.name} unlocked!`)
    window.location.reload()
  }

  async function handleFavorite() {
    if (!userId) { toast.error('Sign in to save favorites'); return }
    await toggleFavorite(book.id, favorited)
    setFavorited(!favorited)
    toast.success(favorited ? 'Removed from favorites' : '❤️ Added to favorites')
  }

  const canAfford = userPoints >= book.unlock_cost

  return (
    <div className="max-w-4xl mx-auto animate-[fade-in_0.4s_ease]">

      {/* Hero Banner */}
      <div className="relative bg-deep rounded-2xl p-8 mb-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(ellipse at 80% 50%, #C9A84C 0%, transparent 60%)' }} />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[8rem] opacity-10 font-cinzel select-none">
          {book.book_number}
        </div>
        <p className="text-[11px] text-gold uppercase tracking-widest mb-2">
          {book.testament === 'old' ? 'Old Testament' : 'New Testament'} · {book.category}
        </p>
        <h1 className="font-cinzel text-3xl text-white mb-1">{book.name}</h1>
        <p className="text-sm text-white/40 italic mb-4">{book.chapters} chapters</p>
        <div className="flex flex-wrap gap-2 items-center">
          {book.is_free
            ? <span className="free-badge">✅ Free Access</span>
            : isAccessible
            ? <span className="bg-sacred-teal/20 text-sacred-teal border border-sacred-teal/30 rounded-full px-3 py-0.5 text-xs">🔓 Unlocked</span>
            : <span className="lock-badge">🔒 {book.unlock_cost} pts to unlock</span>
          }
          {isRead && <span className="free-badge">✅ Read</span>}
          <button onClick={handleFavorite}
            className={`ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border transition-colors
              ${favorited ? 'bg-crimson/20 border-crimson/40 text-crimson' : 'border-white/20 text-white/50 hover:border-white/40'}`}>
            <Heart size={12} fill={favorited ? 'currentColor' : 'none'} /> {favorited ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      {/* Locked gate */}
      {!isAccessible ? (
        <div className="sf-card p-12 text-center mb-6">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="font-cinzel text-xl mb-2">This Book is Locked</h2>
          <p className="text-sm text-deep/50 mb-6 max-w-sm mx-auto">
            Earn points by reading free books, passing quizzes, and completing challenges.
            Then unlock this book with your points!
          </p>
          <div className="xp-pill mb-6">💰 Cost: {book.unlock_cost} points · Your balance: {userPoints} pts</div>
          <div className="flex gap-3 justify-center flex-wrap">
            <button onClick={() => setShowUnlock(true)}
              disabled={!canAfford || !userId}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed">
              {!userId ? 'Sign in to Unlock' : !canAfford ? `Need ${book.unlock_cost - userPoints} more pts` : `Unlock for ${book.unlock_cost} pts`}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex border-b-2 border-parchment-dark mb-6 overflow-x-auto">
            {TABS.map((tab, i) => (
              <button key={i} onClick={() => setActiveTab(i)}
                className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-[2px] transition-colors
                  ${activeTab === i
                    ? 'border-gold text-gold-dark'
                    : 'border-transparent text-deep/50 hover:text-deep'}`}>
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeTab}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}>

              {/* Summary */}
              {activeTab === 0 && (
                <div>
                  <div className="sf-card p-6 mb-4">
                    <p className="font-lora text-sm leading-relaxed text-deep whitespace-pre-line">
                      {book.summary}
                    </p>
                  </div>
                  {!isRead && userId && (
                    <button onClick={handleMarkRead} className="btn-primary flex items-center gap-2">
                      <CheckCircle size={16} /> Mark as Read · +{book.xp_reward} XP
                    </button>
                  )}
                  {isRead && <div className="flex items-center gap-2 text-sacred-teal text-sm"><CheckCircle size={16} /> Read — +{book.xp_reward} XP earned</div>}
                </div>
              )}

              {/* Key Info */}
              {activeTab === 1 && (
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { title: 'Key Characters', items: book.key_characters ?? [] },
                    { title: 'Key Events',     items: book.key_events     ?? [] },
                  ].map(({ title, items }) => (
                    <div key={title} className="sf-card p-5">
                      <h3 className="text-[11px] uppercase tracking-widest text-deep/40 mb-3">{title}</h3>
                      <div className="space-y-2">
                        {items.map(item => (
                          <div key={item} className="flex items-center gap-2 text-sm text-deep py-1.5 border-b border-parchment last:border-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />{item}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="sf-card p-5 md:col-span-2">
                    <h3 className="text-[11px] uppercase tracking-widest text-deep/40 mb-3">Important Lessons</h3>
                    <div className="space-y-2">
                      {(book.key_lessons ?? []).map(lesson => (
                        <div key={lesson} className="flex items-start gap-2 text-sm text-deep py-1.5 border-b border-parchment last:border-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1.5" />{lesson}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Quiz */}
              {activeTab === 2 && (
                <div className="sf-card p-6">
                  {quiz ? (
                    <>
                      <p className="font-lora text-base font-medium mb-5">{quiz.question}</p>
                      <div className="space-y-3">
                        {(quiz.options as string[]).map((opt, i) => (
                          <button key={i} onClick={() => handleQuiz(i)} disabled={quizAnswered}
                            className={`quiz-opt w-full text-left disabled:cursor-default
                              ${quizAnswered && i === quiz.correct_index ? 'correct' : ''}
                              ${quizAnswered && selected === i && i !== quiz.correct_index ? 'wrong' : ''}`}>
                            <div className="w-6 h-6 rounded-full bg-parchment flex items-center justify-center text-xs font-bold text-deep/60 flex-shrink-0">
                              {String.fromCharCode(65 + i)}
                            </div>
                            {opt}
                          </button>
                        ))}
                      </div>
                      {quizAnswered && quiz.explanation && (
                        <div className={`mt-4 p-4 rounded-xl text-sm border ${selected === quiz.correct_index ? 'bg-sacred-teal/10 border-sacred-teal/30 text-sacred-teal' : 'bg-crimson/5 border-crimson/20 text-crimson'}`}>
                          {selected === quiz.correct_index ? '✅ Correct! ' : '❌ '}{quiz.explanation}
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-center text-deep/40 py-8">No quiz available for this book yet.</p>
                  )}
                </div>
              )}

              {/* Timeline */}
              {activeTab === 3 && (
                <div className="sf-card p-6">
                  <h3 className="font-cinzel text-base mb-4">Reading Journey Map</h3>
                  <pre className="font-lora text-sm leading-loose text-deep whitespace-pre-wrap">{book.timeline_text}</pre>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </>
      )}

      {/* Unlock Modal */}
      <AnimatePresence>
        {showUnlock && (
          <motion.div className="fixed inset-0 bg-deep/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowUnlock(false)}>
            <motion.div className="sf-card p-8 max-w-sm w-full text-center"
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}>
              <div className="text-5xl mb-4">🔒</div>
              <h2 className="font-cinzel text-xl mb-2">Unlock {book.name}</h2>
              <p className="text-sm text-deep/50 mb-5">
                Use your earned points to unlock this book and access the full summary, quiz, and timeline.
              </p>
              <div className="xp-pill mb-2">💰 Cost: {book.unlock_cost} points</div>
              <p className="text-xs text-deep/40 mb-6">Your balance: {userPoints} pts</p>
              <button onClick={handleUnlock} disabled={unlocking || !canAfford}
                className="btn-primary w-full mb-2 disabled:opacity-40">
                {unlocking ? 'Unlocking...' : `✨ Unlock for ${book.unlock_cost} pts`}
              </button>
              <button onClick={() => setShowUnlock(false)} className="btn-ghost w-full">Maybe Later</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
