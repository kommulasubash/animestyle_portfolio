// ============================================================
// MODULAR FURNITURE — INFO KIOSK
// src/world/modules/furniture/InfoKiosk.tsx
//
// Freestanding interactive display pedestal with angled screen.
// Steel frame, emissive glow when active. Used in exhibitions.
// ============================================================

'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { steelFrameMat, darkConcreteMat } from '../materials'

interface InfoKioskProps {
  position: [number, number, number]
  rotationY?: number
  label?: string
}

export function InfoKiosk({ position, rotationY = 0, label = 'INTERACTIVE' }: InfoKioskProps) {
  const glowRef = useRef<THREE.MeshStandardMaterial>(null!)

  useFrame(({ clock }) => {
    if (!glowRef.current) return
    glowRef.current.emissiveIntensity = 0.4 + Math.sin(clock.elapsedTime * 1.5) * 0.15
  })

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* ── Base pedestal ────────────────────────────────────── */}
      <mesh position={[0, 0.4, 0]} material={darkConcreteMat} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.8, 0.6]} />
      </mesh>

      {/* ── Steel neck ───────────────────────────────────────── */}
      <mesh position={[0, 0.9, -0.1]} material={steelFrameMat} castShadow>
        <boxGeometry args={[0.12, 0.2, 0.12]} />
      </mesh>

      {/* ── Angled screen (tilted 25° backward) ──────────────── */}
      <group position={[0, 1.15, 0]} rotation={[-0.44, 0, 0]}>
        {/* Screen surface */}
        <mesh castShadow>
          <boxGeometry args={[1.0, 0.7, 0.05]} />
          <meshStandardMaterial
            ref={glowRef}
            color="#0A0A0A"
            emissive="#1A5276"
            emissiveIntensity={0.5}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>

        {/* Screen bezel */}
        <mesh position={[0, 0, -0.03]} material={steelFrameMat}>
          <boxGeometry args={[1.08, 0.78, 0.02]} />
        </mesh>

        {/* Label text */}
        <Text
          position={[0, 0, 0.04]}
          fontSize={0.08}
          color="#8BBDD9"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          {label}
        </Text>
      </group>
    </group>
  )
}
