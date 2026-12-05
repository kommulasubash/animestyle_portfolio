'use client'


import { brassMat } from '../materials'

interface WallSconceProps {
  position: [number, number, number]
}

/** Brass wall sconce light fixture */
export function WallSconce({ position }: WallSconceProps) {
  return (
    <group position={position}>
      <mesh material={brassMat} castShadow>
        <boxGeometry args={[0.06, 0.3, 0.2]} />
      </mesh>
      <mesh position={[0, 0.18, 0.12]} material={brassMat} castShadow>
        <coneGeometry args={[0.1, 0.2, 8, 1, true]} />
      </mesh>
      <mesh position={[0, 0.15, 0.15]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#FFE5A0" />
      </mesh>
    </group>
  )
}
