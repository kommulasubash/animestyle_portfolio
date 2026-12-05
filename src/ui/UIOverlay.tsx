'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { useGameState } from '@/stores/game/useGameState'
import { useUIState } from '@/stores/ui/useUIState'

// HUD
import { Crosshair } from '@/features/hud/components/Crosshair'
import { InteractionPrompt } from '@/features/hud/components/InteractionPrompt'
import { MiniMap } from '@/features/hud/components/MiniMap'

// Overlays
import { LoadingTransition } from './features/overlays/LoadingTransition'

// Menus
import { PauseMenu } from './features/menus/PauseMenu'
import { SettingsMenu } from './features/menus/SettingsMenu'

// Portfolio System
import { PanelRenderer } from './panels/PanelRenderer'

export function UIOverlay() {
  const isLoading = useGameState((s) => s.isLoading)
  const isRespawning = useGameState((s) => s.isRespawning)
  const isPanelOpen = useUIState((s) => s.isPanelOpen)

  const [isPauseOpen, setIsPauseOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  
  // ESC to pause
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading && !isPanelOpen) {
        if (isSettingsOpen) {
          setIsSettingsOpen(false)
        } else {
          setIsPauseOpen(prev => !prev)
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isLoading, isPanelOpen, isSettingsOpen])

  return (
    <MotionConfig reducedMotion="user">
      {/* Loading Screen Overlay */}
      <LoadingTransition />

      {/* Menus */}
      <PauseMenu
        isOpen={isPauseOpen && !isSettingsOpen}
        onResume={() => setIsPauseOpen(false)}
        onSettings={() => setIsSettingsOpen(true)}
        onQuit={() => window.location.reload()}
      />

      <SettingsMenu 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Respawn Fade */}
      <AnimatePresence>
        {isRespawning && (
          <motion.div
            className="fixed inset-0 bg-black z-[60] pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      {/* Main UI Overlay */}
      {!isLoading && (
        <div className="fixed inset-0 pointer-events-none z-30">
          
          {/* HUD Elements */}
          <Crosshair />
          <MiniMap />
          <InteractionPrompt />

          {/* Portfolio Modals */}
          <PanelRenderer />

          {/* HUD hint: ESC to pause */}
          {!isPanelOpen && !isPauseOpen && (
            <motion.div
              className="fixed bottom-4 right-4 z-20 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <kbd className="text-[10px] font-mono text-white/40 bg-white/5 border border-white/10 px-2 py-1 rounded">
                ESC Pause
              </kbd>
            </motion.div>
          )}
        </div>
      )}
    </MotionConfig>
  )
}

export default UIOverlay
