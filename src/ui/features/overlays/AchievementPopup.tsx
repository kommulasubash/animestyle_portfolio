'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { GlassPanel } from '@/ui/components/GlassPanel'
import { useEffect } from 'react'

export interface Achievement {
  id: string
  title: string
  description: string
  icon?: string
}

interface AchievementPopupProps {
  achievement: Achievement | null
  onDismiss: () => void
}

export function AchievementPopup({ achievement, onDismiss }: AchievementPopupProps) {
  useEffect(() => {
    if (achievement) {
      const timer = setTimeout(onDismiss, 5000)
      return () => clearTimeout(timer)
    }
  }, [achievement, onDismiss])

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          className="fixed top-8 left-1/2 -translate-x-1/2 z-[100]"
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
        >
          <GlassPanel className="flex items-center gap-4 px-6 py-4 shadow-[0_0_30px_rgba(255,179,0,0.15)] border-[#FFB300]/30 min-w-[320px]">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-[#FFB300]/20 flex items-center justify-center text-2xl border border-[#FFB300]/40">
              {achievement.icon || '🏆'}
            </div>
            
            {/* Content */}
            <div>
              <div className="text-[10px] font-bold tracking-widest text-[#FFB300] uppercase mb-0.5">
                Achievement Unlocked
              </div>
              <h4 className="text-sm font-semibold text-white">
                {achievement.title}
              </h4>
              <p className="text-xs text-white/60 mt-0.5">
                {achievement.description}
              </p>
            </div>
          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
