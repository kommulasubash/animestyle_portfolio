// ============================================================
// SUBASH UNIVERSITY — WAYFINDING SYSTEM
// src/lib/brand/signs/WayfindingSystem.tsx
//
// Two components:
//   <WayfindingTotem />   — freestanding multi-directional post
//   <WayfindingArrow />   — wall-mounted single arrow sign
//   <WayfindingSystem />  — renders all arrows from SignSystem data
//   <CampusMapTotem />    — special full-campus map totem
// ============================================================

'use client'

import { Text, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { BRAND, ZONE_COLORS, type BuildingZone } from '../tokens/BrandColors'
import { THREE_FONTS } from '../tokens/Typography'
import {
  SIGN_SPECS,

  WAYFINDING_ARROWS,
  type WayfindingArrow as WayfindingArrowData,
  type WayfindingDirection,
} from '../tokens/SignSystem'

// Shared geometries for WayfindingArrow
const specArrow = SIGN_SPECS.wayfinding_arrow
const accentEdgeGeo = new THREE.BoxGeometry(0.04, specArrow.height * 0.8, specArrow.depth * 0.05)
const ruleLineGeo = new THREE.BoxGeometry(specArrow.width * 0.88, 0.003, 0.01)

// Shared geometries for WayfindingTotem
const poleHeight = 3.2
const plinthGeo = new THREE.BoxGeometry(0.5, 0.3, 0.5)
const plinthTrimGeo = new THREE.BoxGeometry(0.52, 0.04, 0.52)
const poleGeo = new THREE.CylinderGeometry(0.03, 0.04, poleHeight, 12)
const topCapGeo = new THREE.SphereGeometry(0.07, 12, 8)
const zoneStripeGeo = new THREE.BoxGeometry(0.04, 0.38, 0.03)
const totemDividerGeo = new THREE.BoxGeometry(0.8, 0.002, 0.005)

// ─────────────────────────────────────────────────────────────
// ARROW GEOMETRY FACTORY
// Returns a custom arrow shape (chevron, not a basic cone)
// Defined once and shared across all arrow instances
// ─────────────────────────────────────────────────────────────

function createArrowShape(size: number): THREE.Shape {
  const s = size
  const shape = new THREE.Shape()
  // Chevron pointing right →
  shape.moveTo(s * 0.5, 0)
  shape.lineTo(0, s * 0.5)
  shape.lineTo(0, s * 0.2)
  shape.lineTo(-s * 0.5, s * 0.2)
  shape.lineTo(-s * 0.5, -s * 0.2)
  shape.lineTo(0, -s * 0.2)
  shape.lineTo(0, -s * 0.5)
  shape.closePath()
  return shape
}

const ARROW_SHAPE = createArrowShape(0.22)
const ARROW_GEOMETRY = new THREE.ExtrudeGeometry(ARROW_SHAPE, {
  depth: 0.04,
  bevelEnabled: true,
  bevelThickness: 0.008,
  bevelSize: 0.008,
  bevelSegments: 3,
})

// Direction → Z rotation in radians (chevron points right by default)
const DIRECTION_ROTATION: Record<WayfindingDirection, number> = {
  N:   Math.PI * 0.5,   // up
  S:  -Math.PI * 0.5,   // down
  E:   0,               // right
  W:   Math.PI,         // left
  NE:  Math.PI * 0.25,
  NW:  Math.PI * 0.75,
  SE: -Math.PI * 0.25,
  SW: -Math.PI * 0.75,
  UP:  Math.PI * 0.5,
  DOWN:-Math.PI * 0.5,
}

// ─────────────────────────────────────────────────────────────
// MATERIAL CACHES
// ─────────────────────────────────────────────────────────────

const wayfindingBgMat = new THREE.MeshStandardMaterial({
  color: BRAND.inkRaised,
  roughness: 0.4,
  metalness: 0.08,
})

const totemFaceBgMat = new THREE.MeshStandardMaterial({
  color: BRAND.inkRaised,
  roughness: 0.4,
  metalness: 0.05,
})

const totemPlinthTrimMat = new THREE.MeshStandardMaterial({
  color: BRAND.gold,
  roughness: 0.2,
  metalness: 0.9,
})

const totemTitleBgMat = new THREE.MeshStandardMaterial({
  color: BRAND.gold,
  roughness: 0.2,
  metalness: 0.8,
})

const arrowMatCache = new Map<string, THREE.MeshStandardMaterial>()
function getArrowMat(accent: string) {
  if (arrowMatCache.has(accent)) return arrowMatCache.get(accent)!
  const mat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.5,
    roughness: 0.15,
    metalness: 0.6,
  })
  arrowMatCache.set(accent, mat)
  return mat
}

const frameMatCache = new Map<string, THREE.MeshStandardMaterial>()
function getFrameMat(accent: string) {
  if (frameMatCache.has(accent)) return frameMatCache.get(accent)!
  const mat = new THREE.MeshStandardMaterial({
    color: accent,
    roughness: 0.2,
    metalness: 0.9,
  })
  frameMatCache.set(accent, mat)
  return mat
}

const totemStripeMatCache = new Map<string, THREE.MeshStandardMaterial>()
function getTotemStripeMat(accent: string) {
  if (totemStripeMatCache.has(accent)) return totemStripeMatCache.get(accent)!
  const mat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.7,
  })
  totemStripeMatCache.set(accent, mat)
  return mat
}

const totemArrowMatCache = new Map<string, THREE.MeshStandardMaterial>()
function getTotemArrowMat(accent: string) {
  if (totemArrowMatCache.has(accent)) return totemArrowMatCache.get(accent)!
  const mat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.5,
  })
  totemArrowMatCache.set(accent, mat)
  return mat
}

const totemDividerMatCache = new Map<string, THREE.MeshStandardMaterial>()
function getTotemDividerMat(accent: string) {
  if (totemDividerMatCache.has(accent)) return totemDividerMatCache.get(accent)!
  const mat = new THREE.MeshStandardMaterial({
    color: accent,
    opacity: 0.4,
    transparent: true,
  })
  totemDividerMatCache.set(accent, mat)
  return mat
}

const ruleLineMatCache = new Map<string, THREE.MeshStandardMaterial>()
function getRuleLineMat(accent: string) {
  if (ruleLineMatCache.has(accent)) return ruleLineMatCache.get(accent)!
  const mat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.3,
  })
  ruleLineMatCache.set(accent, mat)
  return mat
}

// ─────────────────────────────────────────────────────────────
// WAYFINDING ARROW — wall or totem-mounted
// ─────────────────────────────────────────────────────────────

interface WayfindingArrowProps {
  data: WayfindingArrowData
}

export function WayfindingArrow({ data }: WayfindingArrowProps) {
  const spec = SIGN_SPECS.wayfinding_arrow
  const zone = ZONE_COLORS[data.destination]
  const arrowRotation = DIRECTION_ROTATION[data.direction]

  const arrowMat = getArrowMat(zone.accent)
  const frameMat = getFrameMat(zone.accent)

  return (
    <group
      position={[data.position[0], spec.mountHeight, data.position[2]]}
      rotation={[0, data.rotation, 0]}
    >
      {/* ── SIGN BODY ─────────────────────────────────────── */}
      <RoundedBox
        args={[spec.width, spec.height, spec.depth]}
        radius={spec.borderRadius}
        smoothness={3}
        material={wayfindingBgMat}
        castShadow
      />

      {/* ── ZONE ACCENT LEFT EDGE ─────────────────────────── */}
      <mesh
        position={[-(spec.width / 2) + 0.04, 0, spec.depth * 0.5]}
        material={frameMat}
        geometry={accentEdgeGeo}
      />

      {/* ── DESTINATION LABEL ─────────────────────────────── */}
      <Text
        position={[0.04, spec.height * 0.12, spec.depth * 0.52]}
        fontSize={spec.primaryFontSize}
        font={THREE_FONTS.mono}
        color={BRAND.parchment}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
        maxWidth={spec.width - 0.5}
      >
        {zone.label.toUpperCase()}
      </Text>

      {/* ── DISTANCE LABEL ────────────────────────────────── */}
      {data.distance && (
        <Text
          position={[0.04, -(spec.height * 0.18), spec.depth * 0.52]}
          fontSize={spec.secondaryFontSize}
          font={THREE_FONTS.mono}
          color={zone.accent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.14}
        >
          {data.distance}
        </Text>
      )}

      {/* ── DIRECTION ARROW ───────────────────────────────── */}
      <mesh
        geometry={ARROW_GEOMETRY}
        material={arrowMat}
        position={[spec.width * 0.38, 0, spec.depth * 0.52]}
        rotation={[Math.PI * 0.5, 0, arrowRotation - Math.PI * 0.5]}
        scale={0.85}
        castShadow
      />

      {/* ── RULE LINE ─────────────────────────────────────── */}
      <mesh position={[0, 0, spec.depth * 0.52]} geometry={ruleLineGeo} material={getRuleLineMat(zone.accent)} />
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// WAYFINDING TOTEM
// Freestanding post with multiple directional faces
// ─────────────────────────────────────────────────────────────

interface TotemEntry {
  destination: BuildingZone
  direction: WayfindingDirection
  distance?: string
}

interface WayfindingTotemProps {
  position: [number, number, number]
  entries: TotemEntry[]
  /** Sign title shown at top (e.g. "CAMPUS MAP") */
  title?: string
}

const POLE_MAT = new THREE.MeshStandardMaterial({
  color: BRAND.mat.brass,
  roughness: 0.25,
  metalness: 0.9,
})

const TOTEM_BASE_MAT = new THREE.MeshStandardMaterial({
  color: BRAND.inkRaised,
  roughness: 0.5,
  metalness: 0.1,
})

export function WayfindingTotem({
  position,
  entries,
  title = 'CAMPUS MAP',
}: WayfindingTotemProps) {
  return (
    <group position={position}>

      {/* ── BASE PLINTH ─────────────────────────────────────── */}
      <mesh position={[0, 0.15, 0]} material={TOTEM_BASE_MAT} castShadow receiveShadow geometry={plinthGeo} />
      {/* Plinth trim ring */}
      <mesh position={[0, 0.31, 0]} geometry={plinthTrimGeo} material={totemPlinthTrimMat} />

      {/* ── POLE ────────────────────────────────────────────── */}
      <mesh
        position={[0, poleHeight / 2 + 0.3, 0]}
        material={POLE_MAT}
        castShadow
        geometry={poleGeo}
      />

      {/* ── TOP CAP ─────────────────────────────────────────── */}
      <mesh position={[0, poleHeight + 0.3, 0]} material={POLE_MAT} castShadow geometry={topCapGeo} />

      {/* ── TITLE SIGN (topmost face) ───────────────────────── */}
      <group position={[0, poleHeight - 0.1, 0]}>
        <RoundedBox
          args={[0.9, 0.45, 0.08]}
          radius={0.02}
          smoothness={3}
          castShadow
          material={totemTitleBgMat}
        />
        <Text
          position={[0, 0.02, 0.05]}
          fontSize={0.11}
          font={THREE_FONTS.display}
          color={BRAND.ink}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.18}
        >
          {title}
        </Text>
      </group>

      {/* ── DIRECTION FACES ─────────────────────────────────── */}
      {entries.map((entry, i) => {
        const zone = ZONE_COLORS[entry.destination]
        const arrowRot = DIRECTION_ROTATION[entry.direction]
        const yPos = poleHeight - 0.7 - i * 0.55

        return (
          <group key={entry.destination} position={[0, yPos, 0]}>
            {/* Face background */}
            <RoundedBox
              args={[0.9, 0.45, 0.07]}
              radius={0.015}
              smoothness={3}
              castShadow
              material={totemFaceBgMat}
            />

            {/* Zone color left stripe */}
            <mesh
              position={[-(0.9 / 2) + 0.04, 0, 0.04]}
              geometry={zoneStripeGeo}
              material={getTotemStripeMat(zone.accent)}
            />

            {/* Label */}
            <Text
              position={[0.02, 0.06, 0.05]}
              fontSize={0.085}
              font={THREE_FONTS.mono}
              color={BRAND.parchment}
              anchorX="center"
              anchorY="middle"
              letterSpacing={0.10}
            >
              {zone.label.toUpperCase()}
            </Text>

            {/* Code + distance */}
            <Text
              position={[0.02, -0.08, 0.05]}
              fontSize={0.065}
              font={THREE_FONTS.mono}
              color={zone.accent}
              anchorX="center"
              anchorY="middle"
              letterSpacing={0.14}
            >
              {zone.code}{entry.distance ? `  ·  ${entry.distance}` : ''}
            </Text>

            {/* Arrow */}
            <mesh
              geometry={ARROW_GEOMETRY}
              position={[0.36, 0, 0.05]}
              rotation={[Math.PI * 0.5, 0, arrowRot - Math.PI * 0.5]}
              scale={0.7}
              castShadow
              material={getTotemArrowMat(zone.accent)}
            />

            {/* Divider rule */}
            <mesh
              position={[0.02, -0.2, 0.04]}
              geometry={totemDividerGeo}
              material={getTotemDividerMat(zone.accent)}
            />
          </group>
        )
      })}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// WAYFINDING SYSTEM — renders all arrows from SignSystem data
// Drop into the scene once; it places everything automatically
// ─────────────────────────────────────────────────────────────

export function WayfindingSystem() {
  return (
    <group name="wayfinding-system">
      {WAYFINDING_ARROWS.map((arrow) => (
        <WayfindingArrow key={arrow.id} data={arrow} />
      ))}

      {/* ── COURTYARD TOTEM ─────────────────────────────────── */}
      <WayfindingTotem
        position={[25, 0, 100]}
        title="CAMPUS DIRECTORY"
        entries={[
          { destination: 'hall_of_origins',    direction: 'S',  distance: '40m' },
          { destination: 'ai_lab',             direction: 'W',  distance: '35m' },
          { destination: 'innovation_center',  direction: 'E',  distance: '35m' },
          { destination: 'achievement_center', direction: 'N',  distance: '50m' },
          { destination: 'founder_institute',  direction: 'N',  distance: '90m' },
        ]}
      />
    </group>
  )
}
