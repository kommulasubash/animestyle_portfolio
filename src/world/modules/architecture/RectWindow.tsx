// ============================================================
// MODULAR ARCHITECTURE — RECTANGULAR WINDOW
// src/world/modules/architecture/RectWindow.tsx
//
// Modern rectangular window with steel frame and glass pane.
// Configurable dimensions. Used for the Hall of Origins.
// ============================================================

'use client'


import { steelFrameMat, curtainWallGlassMat } from '../materials'

interface RectWindowProps {
  position: [number, number, number]
  width?: number
  height?: number
  /** Rotation around Y axis (radians) */
  rotationY?: number
}

/** Modern rectangular window with steel frame and mullions */
export function RectWindow({ position, width = 2.0, height = 2.8, rotationY = 0 }: RectWindowProps) {
  const frameThickness = 0.08
  const frameDepth = 0.15
  const glassInset = 0.04

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Outer frame — top */}
      <mesh position={[0, height / 2 - frameThickness / 2, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[width, frameThickness, frameDepth]} />
      </mesh>
      {/* Outer frame — bottom */}
      <mesh position={[0, -height / 2 + frameThickness / 2, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[width, frameThickness, frameDepth]} />
      </mesh>
      {/* Outer frame — left */}
      <mesh position={[-width / 2 + frameThickness / 2, 0, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[frameThickness, height, frameDepth]} />
      </mesh>
      {/* Outer frame — right */}
      <mesh position={[width / 2 - frameThickness / 2, 0, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[frameThickness, height, frameDepth]} />
      </mesh>

      {/* Horizontal mullion */}
      <mesh position={[0, 0, glassInset]} material={steelFrameMat}>
        <boxGeometry args={[width - frameThickness * 2, 0.04, 0.04]} />
      </mesh>
      {/* Vertical mullion */}
      <mesh position={[0, 0, glassInset]} material={steelFrameMat}>
        <boxGeometry args={[0.04, height - frameThickness * 2, 0.04]} />
      </mesh>

      {/* Glass pane */}
      <mesh position={[0, 0, glassInset]} material={curtainWallGlassMat}>
        <boxGeometry args={[width - frameThickness * 2, height - frameThickness * 2, 0.03]} />
      </mesh>
    </group>
  )
}
