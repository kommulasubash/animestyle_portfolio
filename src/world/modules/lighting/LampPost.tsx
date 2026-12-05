'use client'


import * as THREE from 'three'
import { ironMat } from '../materials'
import { Detailed } from '@react-three/drei'

interface LampPostProps {
  position: [number, number, number]
}

const postGeo = new THREE.CylinderGeometry(0.06, 0.09, 5, 8)
const armGeo = new THREE.CylinderGeometry(0.04, 0.04, 1, 8)
const headGeo = new THREE.BoxGeometry(0.25, 0.4, 0.25)

/** Wrought iron exterior lamp post */
export function LampPost({ position }: LampPostProps) {
  return (
    <group position={position}>
      <Detailed distances={[0, 40]}>
        <group>
          {/* Post */}
          <mesh material={ironMat} castShadow geometry={postGeo} />
          {/* Arm */}
          <mesh position={[0.5, 2.3, 0]} rotation={[0, 0, Math.PI * 0.5]} material={ironMat} castShadow geometry={armGeo} />
          {/* Lamp head */}
          <mesh position={[1, 2.3, 0]} material={ironMat} castShadow geometry={headGeo} />
        </group>
        <group>
          {/* Low LOD: just the post */}
          <mesh material={ironMat} geometry={postGeo} />
        </group>
      </Detailed>
      {/* Emissive glow bulb instead of pointLight */}
      <mesh position={[1, 2.1, 0]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshBasicMaterial color="#FFD28A" />
      </mesh>
    </group>
  )
}
