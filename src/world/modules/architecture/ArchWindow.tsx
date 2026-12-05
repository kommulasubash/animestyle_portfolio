'use client'


import { stoneTrimMat, glassMat, ironMat } from '../materials'

interface ArchWindowProps {
  position: [number, number, number]
}

/** Single arched window unit */
export function ArchWindow({ position }: ArchWindowProps) {
  return (
    <group position={position}>
      {/* Window frame */}
      <mesh material={stoneTrimMat} castShadow>
        <boxGeometry args={[2.2, 4.2, 0.25]} />
      </mesh>
      {/* Glass pane */}
      <mesh position={[0, 0, 0.1]} material={glassMat}>
        <boxGeometry args={[1.7, 3.6, 0.08]} />
      </mesh>
      {/* Arch keystone */}
      <mesh position={[0, 2.2, 0]} material={stoneTrimMat} castShadow>
        <cylinderGeometry args={[1.1, 1.1, 0.25, 12, 1, false, 0, Math.PI]} />
      </mesh>
      {/* Glazing bars — horizontal */}
      <mesh position={[0, 0.2, 0.12]} material={ironMat}>
        <boxGeometry args={[1.7, 0.06, 0.06]} />
      </mesh>
      {/* Glazing bars — vertical */}
      <mesh position={[0, 0.5, 0.12]} material={ironMat}>
        <boxGeometry args={[0.06, 3.6, 0.06]} />
      </mesh>
    </group>
  )
}
