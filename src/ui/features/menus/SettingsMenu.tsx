'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { GlassPanel } from '@/ui/components/GlassPanel'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

interface SettingsMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsMenu({ isOpen, onClose }: SettingsMenuProps) {
  const [activeTab, setActiveTab] = useState<'graphics' | 'audio' | 'controls'>('graphics')

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center pointer-events-auto bg-black/60 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <motion.div
            className="w-full max-w-2xl px-4"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <GlassPanel className="flex flex-col h-[70vh] max-h-[600px] p-0 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
                <h2 className="text-xl font-display text-white tracking-widest">SETTINGS</h2>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <div className="w-48 border-r border-white/10 flex flex-col p-4 gap-2 bg-black/20">
                  <Button
                    onClick={() => setActiveTab('graphics')}
                    variant={activeTab === 'graphics' ? 'secondary' : 'ghost'}
                    className={`justify-start ${activeTab === 'graphics' ? 'bg-[#FFB300]/20 text-[#FFB300] hover:bg-[#FFB300]/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                  >
                    Graphics
                  </Button>
                  <Button
                    onClick={() => setActiveTab('audio')}
                    variant={activeTab === 'audio' ? 'secondary' : 'ghost'}
                    className={`justify-start ${activeTab === 'audio' ? 'bg-[#FFB300]/20 text-[#FFB300] hover:bg-[#FFB300]/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                  >
                    Audio
                  </Button>
                  <Button
                    onClick={() => setActiveTab('controls')}
                    variant={activeTab === 'controls' ? 'secondary' : 'ghost'}
                    className={`justify-start ${activeTab === 'controls' ? 'bg-[#FFB300]/20 text-[#FFB300] hover:bg-[#FFB300]/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                  >
                    Controls
                  </Button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full p-6">
                    {activeTab === 'graphics' && (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <h3 className="text-sm font-semibold text-white">Quality Preset</h3>
                          <div className="flex gap-2">
                            <Button variant="outline" className="flex-1 bg-white/5 border-white/10">Low</Button>
                            <Button variant="outline" className="flex-1 bg-[#FFB300]/20 text-[#FFB300] border-[#FFB300]/50">Medium</Button>
                            <Button variant="outline" className="flex-1 bg-white/5 border-white/10">High</Button>
                          </div>
                        </div>
                        <Separator className="bg-white/10" />
                        <div className="space-y-2">
                          <h3 className="text-sm font-semibold text-white">Post Processing</h3>
                          <div className="flex gap-2">
                            <Button variant="outline" className="flex-1 bg-[#FFB300]/20 text-[#FFB300] border-[#FFB300]/50">Enabled</Button>
                            <Button variant="outline" className="flex-1 bg-white/5 border-white/10">Disabled</Button>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {activeTab === 'audio' && (
                      <div className="space-y-6">
                        <p className="text-white/50 text-sm">Audio settings coming soon...</p>
                      </div>
                    )}

                    {activeTab === 'controls' && (
                      <div className="space-y-6">
                        <div className="space-y-3">
                          {[
                            { label: 'Move Forward', key: 'W' },
                            { label: 'Move Backward', key: 'S' },
                            { label: 'Move Left', key: 'A' },
                            { label: 'Move Right', key: 'D' },
                            { label: 'Jump', key: 'SPACE' },
                            { label: 'Interact', key: 'E' },
                            { label: 'Sprint', key: 'SHIFT' },
                          ].map(ctrl => (
                            <div key={ctrl.label} className="flex items-center justify-between">
                              <span className="text-sm text-white/80">{ctrl.label}</span>
                              <kbd className="px-3 py-1 bg-white/10 border border-white/20 rounded font-mono text-xs text-white">
                                {ctrl.key}
                              </kbd>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </ScrollArea>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
