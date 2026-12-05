// ============================================================
// MODULAR ARCHITECTURE — STRUCTURAL COLUMN
// src/world/modules/architecture/StructuralColumn.tsx
//
// Exposed structural concrete column with base and capital.
// Modern university building aesthetic.
// ============================================================

'use client'


import { darkConcreteMat, concreteMat } from '../materials'

interface StructuralColumnProps {
  position: [number, number, number]
  height?: number
  width?: number
}

/** Square-section exposed concrete structural column */
export function StructuralColumn({ position, height = 10, width = 0.8 }: StructuralColumnProps) {
  return (
    <group position={position}>
      {/* Main shaft */}
      <mesh position={[0, height / 2, 0]} material={darkConcreteMat} castShadow receiveShadow>
        <boxGeometry args={[width, height, width]} />
      </mesh>
      {/* Capital — wider top plate */}
      <mesh position={[0, height + 0.1, 0]} material={concreteMat} castShadow>
        <boxGeometry args={[width + 0.3, 0.2, width + 0.3]} />
      </mesh>
      {/* Base plate */}
      <mesh position={[0, 0.1, 0]} material={concreteMat} receiveShadow>
        <boxGeometry args={[width + 0.3, 0.2, width + 0.3]} />
      </mesh>
    </group>
  )
}
