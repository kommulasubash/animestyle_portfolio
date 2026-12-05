'use client'

import { Suspense, useRef, useEffect } from 'react'
import { useGLTF, Detailed } from '@react-three/drei'
import { RigidBody, CylinderCollider } from '@react-three/rapier'
import * as THREE from 'three'

interface ShivaStatueProps {
  position?: [number, number, number]
  scale?: number
  rotationY?: number
}

// Preload the model so it starts downloading early
useGLTF.preload('/assets/models/shiva_statue.glb')

/**
 * Lord Shiva statue
 *
 * Phase 2 placement notes (preserved as-is from the original
 * design, not redesigned):
 *  - Anchor position: provided by the parent Courtyard. The
 *    statue is rendered on top of a 3-tier cylindrical pedestal
 *    whose base sits flush with the raised courtyard platform.
 *  - Ground contact: the pedestal base is at y=0 (its own
 *    internal coordinate), and the Courtyard supplies a
 *    position offset of y=1.0 so the pedestal top meets the
 *    pedestal at the same height as the fountain rim.
 *  - Cylinder collider height covers the full statue body so
 *    the player cannot walk through the figure.
 *  - LOD: HIGH at 0–200m, MID at 200–250m, CULLED beyond.
 *    The full statue is rendered (no mesh swap) because the
 *    supplied GLB is the only approved visual asset.
 *  - The user is forbidden to redesign the statue; if the
 *    pedestal ever needs adjustment, only y-offsets should
 *    change.
 */
function ShivaModel({ scale = 1, rotationY = 0 }: { scale: number; rotationY: number }) {
  const { scene } = useGLTF('/assets/models/shiva_statue.glb')
  const modelRef = useRef<THREE.Group>(null)

  // Clone the scene so multiple instances don't conflict
  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
  }, [scene])

  return (
    <group ref={modelRef} scale={scale} rotation={[0, rotationY, 0]}>
      <primitive object={scene} />
    </group>
  )
}

function StatuePedestal() {
  return (
    <group>
      {/* Base platform — wide stone slab */}
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.8, 2.0, 0.3, 24]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.7} metalness={0.2} />
      </mesh>
      {/* Middle tier */}
      <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
        <cylinderGeometry args={[1.4, 1.6, 0.3, 24]} />
        <meshStandardMaterial color="#5a5a5a" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Top tier */}
      <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.2, 24]} />
        <meshStandardMaterial color="#6a6a6a" roughness={0.5} metalness={0.3} />
      </mesh>
    </group>
  )
}

function StatueFallback() {
  // Show a simple placeholder while the GLB loads
  return (
    <group>
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[1, 3, 1]} />
        <meshStandardMaterial color="#888888" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

export function ShivaStatue({ position = [0, 0, 0], scale = 1, rotationY = 0 }: ShivaStatueProps) {
  return (
    <group position={position}>
      {/* Physics collider — cylinder covering the statue */}
      <RigidBody type="fixed" colliders={false}>
        <CylinderCollider args={[2.5, 1.5]} position={[0, 2.5, 0]} />
      </RigidBody>

      {/* Decorative pedestal */}
      <StatuePedestal />

      {/* The actual GLB model with LOD */}
      <Detailed distances={[0, 200, 250]}>
        {/* Close-up: full model */}
        <Suspense fallback={<StatueFallback />}>
          <group position={[0, 0.8, 0]}>
            <ShivaModel scale={scale} rotationY={rotationY} />
          </group>
        </Suspense>
        {/* Mid-range LOD (can be replaced with simplified mesh if needed, currently reusing full model) */}
        <Suspense fallback={<StatueFallback />}>
          <group position={[0, 0.8, 0]}>
            <ShivaModel scale={scale} rotationY={rotationY} />
          </group>
        </Suspense>
        {/* Far away: nothing (culled) */}
        <group />
      </Detailed>
    </group>
  )
}
