'use client'

import { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIState } from '@/stores/ui/useUIState'
import { GlassPanel } from '@/ui/components/GlassPanel'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'

export interface PortfolioModalProps {
  title: string
  subtitle?: string
  icon?: ReactNode
  children: ReactNode
  isOpen: boolean
  onClose?: () => void
  width?: string
}

export function PortfolioModal({
  title,
  subtitle,
  icon,
  children,
  isOpen,
  onClose,
  width = "max-w-2xl"
}: PortfolioModalProps) {
  const closePanel = useUIState((s) => s.closePanel)
  const handleClose = onClose ?? closePanel

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center pointer-events-auto p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* Custom Backdrop without DialogOverlay to keep 3D scene visible */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            onClick={handleClose}
          />
          
          <motion.div
            className={`w-full ${width} relative z-10 flex flex-col max-h-[85vh]`}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <GlassPanel className="flex flex-col h-full overflow-hidden p-0">
              
              {/* Header */}
              <div className="flex items-start justify-between p-6 border-b border-white/10 bg-black/20 shrink-0">
                <div className="flex items-center gap-4">
                  {icon && (
                    <div className="w-12 h-12 rounded-xl bg-[#FFB300]/20 text-[#FFB300] flex items-center justify-center border border-[#FFB300]/30 shadow-[0_0_15px_rgba(255,179,0,0.1)] text-2xl">
                      {icon}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl font-display text-white tracking-wide">{title}</h2>
                    {subtitle && (
                      <p className="text-sm text-white/50 mt-1 font-body">{subtitle}</p>
                    )}
                  </div>
                </div>
                
                <Button 
                  onClick={handleClose} 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-full text-white/50 hover:text-white hover:bg-white/10"
                >
                  ✕
                </Button>
              </div>

              {/* Content area with scroll */}
              <ScrollArea className="flex-1 p-6 text-white/80">
                {children}
              </ScrollArea>
              
            </GlassPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ── Shared UI Sub-components for Portfolio ─────────────────────────

export function SectionHeading({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <h3 className={`text-xs font-bold text-[#FFB300] uppercase tracking-widest mb-4 flex items-center gap-2 ${className}`}>
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-[#FFB300]/30 to-transparent" />
    </h3>
  )
}
