'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { GlassPanel } from '@/ui/components/GlassPanel'
import { Button } from '@/components/ui/button'

interface PauseMenuProps {
  isOpen: boolean
  onResume: () => void
  onSettings: () => void
  onQuit: () => void
}

export function PauseMenu({ isOpen, onResume, onSettings, onQuit }: PauseMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center pointer-events-auto bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <GlassPanel className="w-80 flex flex-col items-center gap-6 py-8">
              <div className="text-center">
                <h2 className="text-2xl font-display text-white tracking-widest mb-1">PAUSED</h2>
                <div className="w-12 h-0.5 bg-[#FFB300] mx-auto rounded-full opacity-80" />
              </div>

              <div className="flex flex-col w-full gap-3 mt-4">
                <Button 
                  onClick={onResume}
                  className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/10 hover:border-white/30 h-12"
                  variant="outline"
                >
                  Resume
                </Button>
                
                <Button 
                  onClick={onSettings}
                  className="w-full bg-white/5 hover:bg-white/10 text-white/80 border border-transparent hover:border-white/10 h-12"
                  variant="ghost"
                >
                  Settings
                </Button>
                
                <Button 
                  onClick={onQuit}
                  className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-transparent hover:border-red-500/30 h-12 mt-2"
                  variant="ghost"
                >
                  Quit to Title
                </Button>
              </div>
            </GlassPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
