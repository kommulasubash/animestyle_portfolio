'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useProgress } from '@react-three/drei'
import { useGameState } from '@/stores/game/useGameState'
import { useEffect, useState } from 'react'
import { Progress } from '@/components/ui/progress'

export function LoadingTransition() {
  const { progress, active, errors } = useProgress()

  const setLoading = useGameState((s) => s.setLoading)
  const [show, setShow] = useState(true)

  useEffect(() => {
    if (progress === 100 && !active && errors.length === 0) {
      // Let the first rendered frame settle before the overlay fades.
      const timer = setTimeout(() => {
        setLoading(false)
        setShow(false)
      }, 200)
      return () => clearTimeout(timer)
    } else {
      setShow(true)
      setLoading(true)
    }
  }, [progress, active, errors, setLoading])

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          className="fixed inset-0 z-[100] bg-[#07090F] flex flex-col items-center justify-center pointer-events-auto"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
        >
          {/* Animated Logo/Emblem */}
          <motion.div 
            className="w-24 h-24 mb-12 relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 border-t-2 border-[#FFB300] rounded-full opacity-80" />
            <div className="absolute inset-2 border-r-2 border-white/40 rounded-full opacity-60" style={{ animationDirection: 'reverse' }} />
            <div className="absolute inset-4 border-l-2 border-[#FFB300]/50 rounded-full opacity-40" />
          </motion.div>

          <div className="text-center w-full max-w-md px-8">
            <h1 className="text-3xl font-display text-slate-100 tracking-wide mb-2">
              SUBASH UNIVERSITY
            </h1>
            <p className="text-sm text-slate-400 font-mono mb-8 tracking-widest uppercase">
              Initializing Campus
            </p>

            <Progress value={progress} className="h-1 bg-white/10" />
            
            <div className="mt-4 flex justify-between items-center text-xs font-mono text-slate-500">
              <span>{progress.toFixed(0)}%</span>
              <span className="animate-pulse">Loading Assets...</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
