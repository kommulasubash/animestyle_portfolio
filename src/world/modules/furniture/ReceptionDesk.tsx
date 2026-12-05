// ============================================================
// MODULAR FURNITURE — RECEPTION DESK
// src/world/modules/furniture/ReceptionDesk.tsx
//
// L-shaped reception counter for the Hall of Origins lobby.
// Walnut desk, frosted glass privacy panel, monitor prop.
// ============================================================

'use client'

import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { receptionDeskMat, steelFrameMat, accentMat } from '../materials'

interface ReceptionDeskProps {
  position: [number, number, number]
  rotationY?: number
}

const frostedGlassMat = new THREE.MeshStandardMaterial({
  color: '#D8E4EC',
  roughness: 0.3,
  metalness: 0.05,
  transparent: true,
  opacity: 0.45,
})

const screenMat = new THREE.MeshStandardMaterial({
  color: '#0A0A0A',
  emissive: '#1A3A5C',
  emissiveIntensity: 0.6,
  roughness: 0.2,
})

const mainCounterGeo = new THREE.BoxGeometry(5, 1.0, 1.0)
const returnWingGeo = new THREE.BoxGeometry(1.0, 1.0, 2.4)
const frostedGlassGeo = new THREE.BoxGeometry(5, 0.5, 0.06)
const topAccentGeo = new THREE.BoxGeometry(5.1, 0.04, 1.05)
const screenGeo = new THREE.BoxGeometry(0.8, 0.5, 0.04)
const standGeo = new THREE.BoxGeometry(0.06, 0.2, 0.06)
const baseGeo = new THREE.BoxGeometry(0.3, 0.04, 0.2)

export function ReceptionDesk({ position, rotationY = 0 }: ReceptionDeskProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* ── Main counter (front section) ─────────────────────── */}
      <mesh position={[0, 0.5, 0]} material={receptionDeskMat} castShadow receiveShadow geometry={mainCounterGeo} />

      {/* ── Return wing (L-shape side) ───────────────────────── */}
      <mesh position={[-2.0, 0.5, -1.2]} material={receptionDeskMat} castShadow receiveShadow geometry={returnWingGeo} />

      {/* ── Frosted glass privacy panel (front) ──────────────── */}
      <mesh position={[0, 1.25, 0.4]} material={frostedGlassMat} geometry={frostedGlassGeo} />

      {/* ── Counter top accent strip ─────────────────────────── */}
      <mesh position={[0, 1.02, 0]} material={accentMat} geometry={topAccentGeo} />

      {/* ── Monitor ──────────────────────────────────────────── */}
      <group position={[0.5, 1.0, -0.2]}>
        {/* Screen */}
        <mesh position={[0, 0.35, 0]} material={screenMat} castShadow geometry={screenGeo} />
        {/* Stand */}
        <mesh position={[0, 0.1, 0]} material={steelFrameMat} geometry={standGeo} />
        {/* Base */}
        <mesh position={[0, 0.02, 0]} material={steelFrameMat} geometry={baseGeo} />
      </group>

      {/* ── "WELCOME" text ───────────────────────────────────── */}
      <Text
        position={[0, 0.85, 0.55]}
        fontSize={0.12}
        color="#F5E6C8"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.15}
      >
        WELCOME
      </Text>
    </group>
  )
}
