'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { useWorldState } from '@/stores/world/useWorldState'
import { useGameState } from '@/stores/game/useGameState'
import { useUIState } from '@/stores/ui/useUIState'

const promptVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', damping: 20, stiffness: 300 }
  },
  exit: { 
    opacity: 0, 
    y: 10, 
    scale: 0.95,
    transition: { duration: 0.15 }
  }
}

interface InteractableTarget {
  id: string
  title: string
  promptText?: string
  icon?: React.ReactNode
  category?: 'building' | 'object' | 'npc' | 'portal' | 'info'
  distance?: number
}

interface InteractionPromptProps {
  target?: InteractableTarget | null
  keyHint?: string
  showDistance?: boolean
  autoDismiss?: number
}

const CATEGORY_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  building: { icon: '🏛️', color: '#FFB300', label: 'Building' }, // Warm amber
  object:   { icon: '📦', color: '#A78BFA', label: 'Object' },
  npc:      { icon: '👤', color: '#34D399', label: 'Character' },
  portal:   { icon: '✨', color: '#FBBF24', label: 'Portal' },
  info:     { icon: '📋', color: '#60A5FA', label: 'Info' },
}

export function InteractionPrompt({
  target,
  keyHint = 'E',
  showDistance = false,
  autoDismiss = 0,
}: InteractionPromptProps) {
  const nearestInteractionId = useWorldState((s) => s.nearestInteractionId)
  const interactionZones = useWorldState((s) => s.interactionZones)
  const isPlayerFrozen = useGameState((s) => s.isPlayerFrozen)
  const isPanelOpen = useUIState((s) => s.isPanelOpen)

  const [isVisible, setIsVisible] = useState(false)

  // Resolve target
  const rawTarget = target ?? (nearestInteractionId
    ? interactionZones.find(z => z.id === nearestInteractionId)
    : null)
    
  const resolvedTarget = rawTarget ? {
    id: rawTarget.id,
    title: 'title' in rawTarget ? rawTarget.title : (rawTarget as any).label || 'Interactable',
    promptText: 'promptText' in rawTarget ? rawTarget.promptText : 'Interact',
    icon: 'icon' in rawTarget ? rawTarget.icon : undefined,
    category: 'category' in rawTarget ? rawTarget.category : 'building',
    distance: 'distance' in rawTarget ? rawTarget.distance : undefined,
  } as InteractableTarget : null

  // Visibility logic
  useEffect(() => {
    if (resolvedTarget && !isPlayerFrozen && !isPanelOpen) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }, [resolvedTarget, isPlayerFrozen, isPanelOpen])

  // Auto-dismiss
  useEffect(() => {
    if (autoDismiss <= 0 || !resolvedTarget) return
    const timer = setTimeout(() => setIsVisible(false), autoDismiss)
    return () => clearTimeout(timer)
  }, [autoDismiss, resolvedTarget])

  const categoryConfig = CATEGORY_CONFIG[resolvedTarget?.category ?? 'object']
  const promptText = resolvedTarget?.promptText ?? 'Interact'

  return (
    <AnimatePresence>
      {isVisible && resolvedTarget && (
        <motion.div
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
          variants={promptVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div
            className="
              flex items-center gap-4
              pl-3 pr-4 py-3
              bg-slate-900/80
              backdrop-blur-xl
              border border-white/10
              rounded-2xl
              shadow-2xl
            "
          >
            {/* Category icon */}
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-base flex-shrink-0"
              style={{ backgroundColor: `${categoryConfig.color}20` }}
            >
              {resolvedTarget.icon ?? categoryConfig.icon}
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-100 truncate max-w-[160px]">
                  {resolvedTarget.title}
                </span>

                {/* Key hint */}
                <div className="flex items-center gap-1.5">
                  <motion.kbd
                    className="
                      px-2 py-0.5 text-[11px] font-bold font-mono
                      bg-white/10 text-white/70
                      border border-white/20
                      rounded-md shadow-sm
                    "
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {keyHint}
                  </motion.kbd>
                  <span className="text-xs text-white/40 font-medium">
                    {promptText}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom accent line */}
            <div
              className="absolute bottom-0 left-8 right-8 h-[2px] opacity-40"
              style={{
                background: `linear-gradient(90deg, transparent, ${categoryConfig.color}, transparent)`,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
