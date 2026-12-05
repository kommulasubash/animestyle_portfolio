'use client'

import { motion } from 'framer-motion'
import { useWorldState } from '@/stores/world/useWorldState'

export function Crosshair() {
  const nearestInteractionId = useWorldState((s) => s.nearestInteractionId)
  
  const isActive = !!nearestInteractionId
  const color = '#FFFFFF'
  const scale = 1

  const size = 4 * scale
  const gap = 6 * scale
  const lineLength = 8 * scale
  const lineThickness = 1.5 * scale

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-20">
      <motion.div
        className="relative"
        animate={{
          scale: isActive ? 1.3 : 1,
          opacity: isActive ? 1 : 0.6,
        }}
        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Center dot */}
        <div
          className="absolute top-1/2 left-1/2 rounded-full"
          style={{
            width: size,
            height: size,
            backgroundColor: color,
            transform: 'translate(-50%, -50%)',
            boxShadow: isActive ? `0 0 ${8 * scale}px ${color}` : 'none',
          }}
        />

        {/* Top line */}
        <div
          className="absolute"
          style={{
            width: lineThickness,
            height: lineLength,
            backgroundColor: color,
            top: `calc(50% - ${gap + lineLength}px * ${scale})`,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />

        {/* Bottom line */}
        <div
          className="absolute"
          style={{
            width: lineThickness,
            height: lineLength,
            backgroundColor: color,
            bottom: `calc(50% - ${gap + lineLength}px * ${scale})`,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />

        {/* Left line */}
        <div
          className="absolute"
          style={{
            height: lineThickness,
            width: lineLength,
            backgroundColor: color,
            left: `calc(50% - ${gap + lineLength}px * ${scale})`,
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        />

        {/* Right line */}
        <div
          className="absolute"
          style={{
            height: lineThickness,
            width: lineLength,
            backgroundColor: color,
            right: `calc(50% - ${gap + lineLength}px * ${scale})`,
            top: '50%',
            transform: 'translateY(-50%)',
          }}
        />

        {/* Outer ring when active */}
        {isActive && (
          <motion.div
            className="absolute rounded-full border"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            exit={{ scale: 1.2, opacity: 0 }}
            style={{
              width: (gap + lineLength + 12) * 2 * scale,
              height: (gap + lineLength + 12) * 2 * scale,
              borderColor: color,
              borderWidth: 1,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}
      </motion.div>
    </div>
  )
}
