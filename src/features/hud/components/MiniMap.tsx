'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { globalPlayerPosition } from '@/stores/game/playerState'

export function MiniMap() {
  const coordRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let lastCoordinate = ''
    const updateCoordinates = () => {
      const coordinate = `${globalPlayerPosition.x.toFixed(0)}, ${globalPlayerPosition.z.toFixed(0)}`
      if (coordRef.current && coordinate !== lastCoordinate) {
        coordRef.current.textContent = coordinate
        lastCoordinate = coordinate
      }
    }
    updateCoordinates()
    const interval = window.setInterval(updateCoordinates, 200)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <motion.div 
      className="fixed top-6 right-6 z-20 pointer-events-none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="relative w-32 h-32 rounded-full bg-slate-900/60 backdrop-blur-md border-2 border-white/10 shadow-lg overflow-hidden flex items-center justify-center">
        {/* Radar grids */}
        <div className="absolute inset-0 border border-white/5 rounded-full m-4" />
        <div className="absolute inset-0 border border-white/5 rounded-full m-8" />
        
        {/* North Indicator */}
        <div className="absolute top-1 text-[9px] font-bold text-white/50">N</div>
        
        {/* Player Blip */}
        <div 
          className="w-3 h-3 bg-[#FFB300] rounded-full shadow-[0_0_8px_#FFB300] relative"
        >
          {/* Direction triangle */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[4px] border-b-white" />
        </div>
        
        {/* Scan line animation */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent animate-spin-slow opacity-50" />
      </div>
      
      {/* Coordinates */}
      <div 
        ref={coordRef}
        className="mt-2 text-center text-[10px] font-mono text-white/60 bg-slate-900/40 backdrop-blur-sm rounded-full px-2 py-0.5 border border-white/5"
      >
        {globalPlayerPosition.x.toFixed(0)}, {globalPlayerPosition.z.toFixed(0)}
      </div>
      
    </motion.div>
  )
}
