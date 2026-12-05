// ============================================================
// MODULAR ARCHITECTURE — CURTAIN WALL
// src/world/modules/architecture/CurtainWall.tsx
//
// Full glass curtain wall panel with steel grid frame.
// Configurable bay count for modular composition.
// ============================================================

'use client'


import { steelFrameMat, curtainWallGlassMat } from '../materials'

interface CurtainWallProps {
  position: [number, number, number]
  /** Total width of the curtain wall */
  width?: number
  /** Total height of the curtain wall */
  height?: number
  /** Number of vertical bays */
  bays?: number
  /** Number of horizontal rows */
  rows?: number
  /** Y rotation for orienting the wall */
  rotationY?: number
}

/** Glass curtain wall with steel mullion grid */
export function CurtainWall({
  position,
  width = 14,
  height = 8,
  bays = 7,
  rows = 3,
  rotationY = 0,
}: CurtainWallProps) {
  const mullionSize = 0.06
  const frameDepth = 0.12
  const bayWidth = width / bays
  const rowHeight = height / rows
  const glassThickness = 0.03

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Outer frame */}
      {/* Top rail */}
      <mesh position={[0, height / 2, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[width + mullionSize, mullionSize * 1.5, frameDepth]} />
      </mesh>
      {/* Bottom rail */}
      <mesh position={[0, -height / 2, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[width + mullionSize, mullionSize * 1.5, frameDepth]} />
      </mesh>
      {/* Left stile */}
      <mesh position={[-width / 2, 0, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[mullionSize * 1.5, height, frameDepth]} />
      </mesh>
      {/* Right stile */}
      <mesh position={[width / 2, 0, 0]} material={steelFrameMat} castShadow>
        <boxGeometry args={[mullionSize * 1.5, height, frameDepth]} />
      </mesh>

      {/* Vertical mullions */}
      {Array.from({ length: bays - 1 }, (_, i) => {
        const x = -width / 2 + bayWidth * (i + 1)
        return (
          <mesh key={`vmul_${i}`} position={[x, 0, 0]} material={steelFrameMat}>
            <boxGeometry args={[mullionSize, height, frameDepth]} />
          </mesh>
        )
      })}

      {/* Horizontal transoms */}
      {Array.from({ length: rows - 1 }, (_, i) => {
        const y = -height / 2 + rowHeight * (i + 1)
        return (
          <mesh key={`hmul_${i}`} position={[0, y, 0]} material={steelFrameMat}>
            <boxGeometry args={[width, mullionSize, frameDepth]} />
          </mesh>
        )
      })}

      {/* Glass panes — one per bay × row cell */}
      {Array.from({ length: bays }, (_, bi) =>
        Array.from({ length: rows }, (_, ri) => {
          const x = -width / 2 + bayWidth * bi + bayWidth / 2
          const y = -height / 2 + rowHeight * ri + rowHeight / 2
          const gw = bayWidth - mullionSize * 2
          const gh = rowHeight - mullionSize * 2
          return (
            <mesh key={`glass_${bi}_${ri}`} position={[x, y, 0.02]} material={curtainWallGlassMat}>
              <boxGeometry args={[gw, gh, glassThickness]} />
            </mesh>
          )
        })
      )}
    </group>
  )
}
