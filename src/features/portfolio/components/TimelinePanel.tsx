'use client'

import { useUIState } from '@/stores/ui/useUIState'
import { TIMELINE_ENTRIES, TimelineEntry } from '@/features/portfolio/data/hallOfOrigins'
import { PortfolioModal } from './PortfolioModal'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TYPE_COLORS: Record<TimelineEntry['type'], string> = {
  milestone: '#FFB300',
  education: '#34D399',
  project: '#60A5FA',
  realization: '#F59E0B',
}

const TYPE_LABELS: Record<TimelineEntry['type'], string> = {
  milestone: 'Milestone',
  education: 'Education',
  project: 'Project',
  realization: 'Moment',
}

export function TimelinePanel() {
  const activePanel = useUIState((s) => s.activePanelType)
  const isVisible = activePanel === 'timeline'

  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <PortfolioModal
      isOpen={isVisible}
      title="The Journey"
      subtitle="From curiosity to capability — every inflection point."
      icon="⏳"
      width="max-w-3xl"
    >
      <div className="relative">
        {/* Navigation / Progress */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div className="text-sm font-mono text-white/50">
            {activeIndex + 1} / {TIMELINE_ENTRIES.length}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveIndex(Math.max(activeIndex - 1, 0))}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/70 disabled:opacity-30 border border-white/10"
              disabled={activeIndex === 0}
            >
              ←
            </button>
            <button
              onClick={() => setActiveIndex(Math.min(activeIndex + 1, TIMELINE_ENTRIES.length - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/70 disabled:opacity-30 border border-white/10"
              disabled={activeIndex === TIMELINE_ENTRIES.length - 1}
            >
              →
            </button>
          </div>
        </div>

        {/* Timeline View */}
        <div className="relative">
          {/* Central spine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/10" />

          <div className="space-y-12">
            {TIMELINE_ENTRIES.map((entry, index) => {
              const isActive = index === activeIndex
              const color = TYPE_COLORS[entry.type]
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={entry.id}
                  className={`relative flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'} cursor-pointer group`}
                  onClick={() => setActiveIndex(index)}
                  animate={{ opacity: isActive ? 1 : 0.4 }}
                  whileHover={{ opacity: isActive ? 1 : 0.7 }}
                >
                  {/* Content Card */}
                  <div className={`w-[calc(50%-2rem)] ${isLeft ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className={`flex flex-col ${isLeft ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        {isLeft && <span className="text-xs text-white/40 font-mono">{entry.year}</span>}
                        <span
                          className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold"
                          style={{
                            color,
                            backgroundColor: `${color}15`,
                            border: `1px solid ${color}30`,
                          }}
                        >
                          {TYPE_LABELS[entry.type]}
                        </span>
                        {!isLeft && <span className="text-xs text-white/40 font-mono">{entry.year}</span>}
                      </div>

                      <h3 className="text-lg font-display text-white mb-1" style={{ color: isActive ? color : 'white' }}>
                        {entry.title}
                      </h3>
                      <p className="text-sm text-white/60 mb-3">{entry.subtitle}</p>
                      
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="text-sm text-slate-300 mb-4">{entry.description}</p>
                            <div className={`flex flex-wrap gap-2 ${isLeft ? 'justify-end' : 'justify-start'}`}>
                              {entry.tags.map(tag => (
                                <span key={tag} className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 text-white/60">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Node Dot */}
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 flex items-center justify-center w-8 h-8">
                    <div 
                      className="w-3 h-3 rounded-full bg-[#0f1115] border-2 z-10 transition-colors"
                      style={{ 
                        borderColor: isActive ? color : 'rgba(255,255,255,0.2)',
                        boxShadow: isActive ? `0 0 10px ${color}` : 'none'
                      }}
                    />
                  </div>

                  {/* Empty space for balance */}
                  <div className="w-[calc(50%-2rem)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </PortfolioModal>
  )
}
