'use client'
// src/components/gamification/XPToast.tsx

import { useAppStore } from '@/lib/store'
import { motion, AnimatePresence } from 'framer-motion'

export function XPToastContainer() {
  const toasts = useAppStore(s => s.toasts)

  return (
    <div className="fixed top-16 right-6 z-[999] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0,   scale: 1 }}
            exit={{   opacity: 0, y: -8,   scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex items-center gap-3 bg-deep border border-gold/30
                       rounded-xl px-4 py-3 shadow-xl"
          >
            <span className="text-xl">⚡</span>
            <div>
              <div className="text-xs text-white/60">{t.message}</div>
              {t.amount > 0 && (
                <div className="text-sm font-bold text-gold">+{t.amount} XP</div>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
