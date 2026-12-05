// ============================================================
// SUBASH UNIVERSITY — HALL AUTOMATIC DOOR
// src/world/buildings/HallOfOrigins/components/HallDoor.tsx
//
// Sensor-driven automatic door. Detects player proximity via
// a Rapier sensor collider. Animates smoothly on useFrame.
// Manages open/close state through useHallStore.
// ============================================================

'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { useHallStore, selectDoorStatus } from '@/features/hallOfOrigins/stores/useHallStore'

// ─────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────

const DOOR_OPEN_X = 2.2      // how far each panel slides (meters)
const DOOR_OPEN_SPEED = 2.8  // lerp factor per frame
const DOOR_CLOSE_SPEED = 1.8

const doorMat = new THREE.MeshToonMaterial({
  color: '#3B1F14',
})

const doorGlassMat = new THREE.MeshStandardMaterial({
  color: '#C4D8E0',
  roughness: 0.05,
  metalness: 0.1,
  transparent: true,
  opacity: 0.3,
})

const doorFrameMat = new THREE.MeshToonMaterial({
  color: '#1A1A1A',
})

// ─────────────────────────────────────────────────────────────
// DOOR PANEL
// Left and right leaf, animated independently
// ─────────────────────────────────────────────────────────────

interface DoorPanelProps {
  side: 'left' | 'right'
  targetOffsetX: number
}

function DoorPanel({ side, targetOffsetX }: DoorPanelProps) {
  const ref = useRef<THREE.Group>(null!)
  const baseX = side === 'left' ? -1.05 : 1.05
  const currentX = useRef(baseX)
  const isOpen = targetOffsetX !== 0
  const speed = isOpen ? DOOR_OPEN_SPEED : DOOR_CLOSE_SPEED

  useFrame((_, delta) => {
    const target = baseX + (side === 'left' ? -targetOffsetX : targetOffsetX)
    currentX.current = THREE.MathUtils.damp(currentX.current, target, speed, delta)
    ref.current.position.x = currentX.current
  })

  return (
    <group ref={ref} position={[baseX, 4.5, 0]}>
      {/* Door panel body */}
      <mesh material={doorMat} castShadow>
        <boxGeometry args={[2.0, 9.0, 0.08]} />
      </mesh>
      {/* Glass inset */}
      <mesh position={[0, 1.5, 0.05]} material={doorGlassMat}>
        <boxGeometry args={[1.5, 5.0, 0.04]} />
      </mesh>
      {/* Bottom wood panel */}
      <mesh position={[0, -2.8, 0.04]} material={doorMat} castShadow>
        <boxGeometry args={[1.5, 2.4, 0.04]} />
      </mesh>
      {/* Door handle */}
      <mesh
        position={[side === 'left' ? 0.7 : -0.7, 0, 0.08]}
        material={doorFrameMat}
        castShadow
      >
        <cylinderGeometry args={[0.03, 0.03, 0.35, 8]} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────

interface HallDoorProps {
  /** World Z position of the entrance (south face of building) */
  entranceZ: number
}

export function HallDoor({ entranceZ }: HallDoorProps) {
  const doorStatus = useHallStore(selectDoorStatus)
  const setDoorStatus = useHallStore((s) => s.setDoorStatus)
  const playerEnterHall = useHallStore((s) => s.playerEnterHall)

  const isOpen = doorStatus === 'open' || doorStatus === 'opening'
  const targetOffset = isOpen ? DOOR_OPEN_X : 0

  // ── SENSOR EVENTS ──────────────────────────────────────────

  function onEnterSensor() {
    setDoorStatus('open')
    playerEnterHall()
  }

  function onExitSensor() {
    setDoorStatus('closed')
    // Note: playerExitHall is called by the north exit sensor, not here
  }

  return (
    <group position={[0, 0, entranceZ]}>

      {/* ── DOOR FRAME ──────────────────────────────────────── */}
      {/* Left jamb */}
      <mesh position={[-2.3, 4.5, 0]} material={doorFrameMat} castShadow>
        <boxGeometry args={[0.2, 9.0, 0.25]} />
      </mesh>
      {/* Right jamb */}
      <mesh position={[2.3, 4.5, 0]} material={doorFrameMat} castShadow>
        <boxGeometry args={[0.2, 9.0, 0.25]} />
      </mesh>
      {/* Top transom */}
      <mesh position={[0, 9.05, 0]} material={doorFrameMat} castShadow>
        <boxGeometry args={[4.8, 0.18, 0.25]} />
      </mesh>
      {/* Threshold */}
      <mesh position={[0, 0.04, 0]} material={doorFrameMat} receiveShadow>
        <boxGeometry args={[4.6, 0.08, 0.3]} />
      </mesh>

      {/* ── DOOR PANELS ─────────────────────────────────────── */}
      <DoorPanel side="left" targetOffsetX={targetOffset} />
      <DoorPanel side="right" targetOffsetX={targetOffset} />

      {/* ── ENTRANCE SENSOR ─────────────────────────────────── */}
      {/* A sensor-only Rapier collider — no physics response, just events */}
      <RigidBody type="fixed">
        <CuboidCollider
          sensor
          args={[3, 4, 3]}
          position={[0, 4, 0]}
          onIntersectionEnter={onEnterSensor}
          onIntersectionExit={onExitSensor}
        />
      </RigidBody>

      {/* ── PHOTOCELL INDICATOR LIGHTS ───────────────────────── */}
      <mesh position={[-2.1, 1, 0.15]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial
          color={isOpen ? '#00FF88' : '#FF4444'}
          emissive={isOpen ? '#00FF88' : '#FF4444'}
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh position={[2.1, 1, 0.15]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial
          color={isOpen ? '#00FF88' : '#FF4444'}
          emissive={isOpen ? '#00FF88' : '#FF4444'}
          emissiveIntensity={1.5}
        />
      </mesh>

    </group>
  )
}
