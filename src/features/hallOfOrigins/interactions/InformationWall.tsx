// ============================================================
// SUBASH UNIVERSITY — HALL INFORMATION WALL
// src/world/buildings/HallOfOrigins/interactions/InformationWall.tsx
//
// Reusable 3D interactive display board. One instance per
// panel trigger. Implements the Interactable interface from
// CLAUDE.md: onEnter / onExit / onInteract.
// ============================================================

'use client'

import { useRef, useState, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { useHallStore } from '@/features/hallOfOrigins/stores/useHallStore'
import { useHallInteraction } from '../hooks/useHallInteraction'
import type { InteractionWallContent } from '@/features/portfolio/data/hallOfOrigins'


// ─────────────────────────────────────────────────────────────
// MATERIALS
// ─────────────────────────────────────────────────────────────

const frameMat = new THREE.MeshToonMaterial({
  color: '#3B1F14',
})



const brassTrimMat = new THREE.MeshToonMaterial({
  color: '#B5A642',
})

// ─────────────────────────────────────────────────────────────
// INTERACTIVE DISPLAY BOARD
// ─────────────────────────────────────────────────────────────

interface DisplayBoardProps {
  content: InteractionWallContent
}

export function DisplayBoard({ content }: DisplayBoardProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const glowRef = useRef<THREE.MeshStandardMaterial>(null!)

  const [isNear, setIsNear] = useState(false)

  const setHoveredDisplay = useHallStore((s) => s.setHoveredDisplay)
  const visitedDisplayIds = useHallStore((s) => s.visitedDisplayIds)


  const isVisited = visitedDisplayIds.has(content.id)

  // ── GLOW PULSE ─────────────────────────────────────────────
  const pulsePhase = useRef(Math.random() * Math.PI * 2)

  useFrame(({ clock }) => {
    if (!glowRef.current) return
    const t = clock.elapsedTime + pulsePhase.current
    const base = isNear ? 1.2 : 0.4
    const amp = isNear ? 0.4 : 0.12
    glowRef.current.emissiveIntensity = base + Math.sin(t * 1.8) * amp
  })

  // ── FLOAT ANIMATION ────────────────────────────────────────
  const floatPhase = useRef(Math.random() * Math.PI * 2)
  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.elapsedTime * 0.5 + floatPhase.current
    groupRef.current.position.y =
      content.worldPosition[1] + Math.sin(t) * 0.03
  })

  // ── SENSOR EVENTS ──────────────────────────────────────────

  const onEnter = useCallback(() => {
    setIsNear(true)
    setHoveredDisplay(content.id)
  }, [content.id, setHoveredDisplay])

  const onExit = useCallback(() => {
    setIsNear(false)
    setHoveredDisplay(null)
  }, [setHoveredDisplay])



  // ── COLOR BASED ON VISIT STATE ────────────────────────────
  const accentColor = isVisited ? '#4A9A6A' : '#C4A052'  // green if visited, gold if not
  const glowColor = isNear ? '#FFE088' : accentColor

  const { worldCenter } = HALL_OF_ORIGINS_META
  const [cx, cy, cz] = worldCenter
  const [px, py, pz] = content.worldPosition

  return (
    <group
      ref={groupRef}
      position={[px - cx, py - cy - 1, pz - cz]}
      rotation={[0, content.worldRotation, 0]}
    >
      {/* ── BOARD FRAME ───────────────────────────────────── */}
      <mesh material={frameMat} castShadow>
        <boxGeometry args={[2.4, 3.2, 0.12]} />
      </mesh>

      {/* ── SCREEN SURFACE ────────────────────────────────── */}
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[2.0, 2.8, 0.04]} />
        <meshStandardMaterial
          ref={glowRef}
          color="#0A0804"
          emissive={glowColor}
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>

      {/* ── BRASS CORNER ACCENTS ──────────────────────────── */}
      {[[-0.9, 1.2], [0.9, 1.2], [-0.9, -1.2], [0.9, -1.2]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.1]} material={brassTrimMat} castShadow>
          <boxGeometry args={[0.3, 0.06, 0.06]} />
        </mesh>
      ))}

      {/* ── LABEL ─────────────────────────────────────────── */}
      <Text
        position={[0, 0.7, 0.12]}
        fontSize={0.22}
        color="#F5E6C8"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
      >
        {content.label}
      </Text>

      {/* ── DESCRIPTION ───────────────────────────────────── */}
      <Text
        position={[0, 0.1, 0.12]}
        fontSize={0.13}
        color="#B8A480"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.8}
        textAlign="center"
        lineHeight={1.4}
      >
        {content.description}
      </Text>

      {/* ── INTERACTION CUE ───────────────────────────────── */}
      {isNear && (
        <>
          <Text
            position={[0, -0.65, 0.14]}
            fontSize={0.16}
            color="#FFE088"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.12}
          >
            [E] OPEN
          </Text>
          {/* Pulsing border glow */}
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[2.5, 3.3, 0.01]} />
            <meshStandardMaterial
              color="#FFE088"
              emissive="#FFE088"
              emissiveIntensity={0.6}
              transparent
              opacity={0.15}
            />
          </mesh>
        </>
      )}

      {/* Visited indicator */}
      {isVisited && (
        <mesh position={[0.9, 1.2, 0.14]}>
          <circleGeometry args={[0.08, 16]} />
          <meshStandardMaterial color="#4A9A6A" emissive="#4A9A6A" emissiveIntensity={1} />
        </mesh>
      )}

      {/* ── PHYSICS TRIGGER ───────────────────────────────── */}
      {/* Sensor-only collider — triggers onEnter/onExit events */}
      <RigidBody type="fixed" sensor>
        <CuboidCollider
          args={[2.5, 2, 2.5]}
          position={[0, 0, 1.5]}
          onIntersectionEnter={onEnter}
          onIntersectionExit={onExit}
        />
      </RigidBody>

      {/* ── KEYBOARD LISTENER ─────────────────────────────── */}
      {/* 
        [E] interaction is handled by the global InteractionSystem
        which reads useHallStore.hoveredDisplayId and calls onInteract.
        This component exposes onInteract via the data content.id
        which InteractionSystem looks up in the interaction registry.
      */}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// INFORMATION WALL ASSEMBLY
// Renders all display boards for the Hall of Origins
import { INTERACTION_DISPLAYS, HALL_OF_ORIGINS_META } from '@/features/portfolio/data/hallOfOrigins'

export function InformationWall() {
  useHallInteraction(); // Enables [E] to interact with these displays
  
  return (
    <group name="hall-information-wall">
      {INTERACTION_DISPLAYS.map((display) => (
        <DisplayBoard key={display.id} content={display} />
      ))}
    </group>
  )
}
