'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { GlassPanel } from '@/ui/components/GlassPanel'
import { useState, useEffect } from 'react'

export interface DialogueNode {
  speaker: string
  text: string
  options?: { label: string; action: () => void }[]
}

interface DialogueWindowProps {
  isOpen: boolean
  dialogue?: DialogueNode
  onClose: () => void
}

export function DialogueWindow({ isOpen, dialogue, onClose }: DialogueWindowProps) {
  // Simple typewriter effect
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    if (!dialogue?.text) return
    let i = 0
    setDisplayedText('')
    const interval = setInterval(() => {
      setDisplayedText(dialogue.text.slice(0, i))
      i++
      if (i > dialogue.text.length) clearInterval(interval)
    }, 20) // ms per character
    return () => clearInterval(interval)
  }, [dialogue?.text])

  return (
    <AnimatePresence>
      {isOpen && dialogue && (
        <motion.div
          className="fixed bottom-12 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4 z-50"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <GlassPanel className="relative p-8">
            {/* Speaker Name Tag */}
            <div className="absolute -top-4 left-6 bg-[#FFB300] text-[#07090F] px-4 py-1 rounded-md font-bold text-sm shadow-[0_0_12px_#FFB300]">
              {dialogue.speaker}
            </div>

            {/* Main Text */}
            <p className="text-lg text-slate-100 leading-relaxed font-body min-h-[4rem]">
              {displayedText}
            </p>

            {/* Options / Continue */}
            <div className="mt-6 flex justify-end gap-3">
              {dialogue.options ? (
                dialogue.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={opt.action}
                    className="px-4 py-2 rounded bg-white/5 hover:bg-white/15 border border-white/10 transition-colors text-sm font-medium"
                  >
                    {opt.label}
                  </button>
                ))
              ) : (
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded bg-[#FFB300]/10 hover:bg-[#FFB300]/20 border border-[#FFB300]/30 transition-colors text-sm font-medium text-[#FFB300]"
                >
                  Continue
                </button>
              )}
            </div>
          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
