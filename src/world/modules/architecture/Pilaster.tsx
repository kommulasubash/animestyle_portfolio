'use client'


import { stoneTrimMat } from '../materials'

interface PilasterProps {
  position: [number, number, number]
}

/** Brick pilaster decorative column */
export function Pilaster({ position }: PilasterProps) {
  return (
    <group position={position}>
      {/* Shaft */}
      <mesh material={stoneTrimMat} castShadow>
        <boxGeometry args={[0.5, 10, 0.5]} />
      </mesh>
      {/* Capital */}
      <mesh position={[0, 5.3, 0]} material={stoneTrimMat} castShadow>
        <boxGeometry args={[0.8, 0.6, 0.8]} />
      </mesh>
      {/* Base */}
      <mesh position={[0, -5.3, 0]} material={stoneTrimMat} castShadow>
        <boxGeometry args={[0.8, 0.6, 0.8]} />
      </mesh>
    </group>
  )
}
