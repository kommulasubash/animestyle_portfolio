// ============================================================
// MODULAR FURNITURE — TIMELINE DISPLAY
// src/world/modules/furniture/TimelineDisplay.tsx
//
// Wall-mounted horizontal timeline rail with year nodes.
// Glowing node for each entry. Used in the Hall of Origins.
// ============================================================

'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { steelFrameMat, accentMat } from '../materials'

interface TimelineNode {
  year: string
  title: string
  trackPosition: number
  type: 'milestone' | 'education' | 'project' | 'realization'
}

interface TimelineDisplayProps {
  position: [number, number, number]
  rotationY?: number
  entries: TimelineNode[]
  /** Total width of the timeline rail */
  railWidth?: number
}

const TYPE_COLORS: Record<string, string> = {
  milestone: '#FFB347',     // warm amber
  education: '#5DADE2',     // sky blue
  project: '#58D68D',       // green
  realization: '#AF7AC5',   // purple
}

const backPanelMat = new THREE.MeshToonMaterial({
  color: '#2A2D30',
})

const nodeSphereGeo = new THREE.SphereGeometry(0.15, 16, 16)
const endCapGeo = new THREE.BoxGeometry(0.1, 0.2, 0.08)

function GlowingNode({ x, year, title, type }: { x: number; year: string; title: string; type: string }) {
  const glowRef = useRef<THREE.MeshStandardMaterial>(null!)
  const nodeColor = TYPE_COLORS[type] || '#FFB347'

  useFrame(({ clock }) => {
    if (!glowRef.current) return
    glowRef.current.emissiveIntensity = 0.8 + Math.sin(clock.elapsedTime * 2 + x) * 0.3
  })

  return (
    <group position={[x, 0, 0]}>
      {/* Node sphere */}
      <mesh castShadow geometry={nodeSphereGeo}>
        <meshStandardMaterial
          ref={glowRef}
          color={nodeColor}
          emissive={nodeColor}
          emissiveIntensity={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Year label */}
      <Text
        position={[0, -0.5, 0.05]}
        fontSize={0.15}
        color="#F5E6C8"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
      >
        {year}
      </Text>

      {/* Title label */}
      <Text
        position={[0, 0.45, 0.05]}
        fontSize={0.1}
        color="#B8A480"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.2}
        textAlign="center"
        lineHeight={1.2}
      >
        {title}
      </Text>
    </group>
  )
}

export function TimelineDisplay({ position, rotationY = 0, entries, railWidth = 18 }: TimelineDisplayProps) {
  const backPanelGeo = useMemo(() => new THREE.BoxGeometry(railWidth + 1, 2.4, 0.1), [railWidth])
  const trackGeo = useMemo(() => new THREE.BoxGeometry(railWidth, 0.04, 0.06), [railWidth])

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* ── Back panel ───────────────────────────────────────── */}
      <mesh position={[0, 0, -0.08]} material={backPanelMat} castShadow geometry={backPanelGeo} />

      {/* ── Horizontal track rail ────────────────────────────── */}
      <mesh material={steelFrameMat} geometry={trackGeo} />

      {/* ── Track end caps ───────────────────────────────────── */}
      <mesh position={[-railWidth / 2, 0, 0]} material={accentMat} geometry={endCapGeo} />
      <mesh position={[railWidth / 2, 0, 0]} material={accentMat} geometry={endCapGeo} />

      {/* ── Timeline nodes ───────────────────────────────────── */}
      {entries.map((entry) => {
        const x = -railWidth / 2 + entry.trackPosition * railWidth
        return (
          <GlowingNode
            key={entry.year}
            x={x}
            year={entry.year}
            title={entry.title}
            type={entry.type}
          />
        )
      })}

      {/* ── Title ────────────────────────────────────────────── */}
      <Text
        position={[0, 1.5, 0.05]}
        fontSize={0.22}
        color="#F5E6C8"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        THE JOURNEY
      </Text>
    </group>
  )
}
