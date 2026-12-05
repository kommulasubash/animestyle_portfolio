// ============================================================
// SUBASH UNIVERSITY — HALL OF ORIGINS INTERIOR
// src/world/buildings/HallOfOrigins/components/HallInterior.tsx
//
// PRODUCTION REPLACEMENT — Fully furnished modern interior.
// Zones (south→north): Lobby → Hallway → Exhibition
// Includes: reception, lobby, timeline wall, about-me area,
// interactive display, hallway, ceiling, floor, lighting.
// ============================================================

'use client'

import { Text, Sparkles } from '@react-three/drei'

import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { HALL_OF_ORIGINS_META, TIMELINE_ENTRIES, LORE_PLAQUES } from '@/features/portfolio/data/hallOfOrigins'
import { useHallStore } from '@/features/hallOfOrigins/stores/useHallStore'

import {
  terrazzoFloorMat,
  carpetMat,
  ceilingTileMat,
  modernWallMat,
  dadoMat,
  darkConcreteMat,
  accentMat,
  steelFrameMat,
  plaqueMat,
} from '@/world/modules/materials'
import { ReceptionDesk } from '@/world/modules/furniture/ReceptionDesk'
import { TimelineDisplay } from '@/world/modules/furniture/TimelineDisplay'
import { InfoKiosk } from '@/world/modules/furniture/InfoKiosk'
import { DisplayCase } from '@/world/modules/furniture/DisplayCase'
import { Bookshelf } from '@/world/modules/furniture/Bookshelf'
import { WallSconce } from '@/world/modules/lighting/WallSconce'
import { InformationWall } from '../interactions/InformationWall'

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────

export function HallInterior() {
  const { worldCenter, dimensions } = HALL_OF_ORIGINS_META
  const { width, depth, height } = dimensions // 44, 36, 10
  const [cx, cy, cz] = worldCenter             // 0, 0, 60

  const halfW = width / 2  // 22
  const halfD = depth / 2  // 18
  const interiorW = width - 1.5   // clearance from walls
  const interiorD = depth - 1.5

  // Zone boundaries (relative to building center)
  const lobbyDepth = 10     // lobby takes the southern 10m
  const hallwayWidth = 3.5  // central corridor width
  const lobbyZ = -halfD + lobbyDepth / 2  // lobby center Z

  const playerEnterHall = useHallStore((s) => s.playerEnterHall)
  const playerExitHall = useHallStore((s) => s.playerExitHall)

  return (
    <group position={[0, 1, 0]}>
      {/* ════════════════════════════════════════════════════════
          INTERIOR SCENE SENSOR (PORTAL)
          ════════════════════════════════════════════════════════ */}
      <RigidBody type="fixed">
        <CuboidCollider
          sensor
          args={[interiorW / 2, height / 2, interiorD / 2]}
          position={[0, height / 2, 0]}
          onIntersectionEnter={playerEnterHall}
          onIntersectionExit={playerExitHall}
        />
      </RigidBody>

      {/* ════════════════════════════════════════════════════════
          FLOOR
          ════════════════════════════════════════════════════════ */}

      {/* Lobby floor — polished terrazzo (southern zone) */}
      <mesh position={[0, 0.05, -halfD + lobbyDepth / 2]} receiveShadow material={terrazzoFloorMat}>
        <boxGeometry args={[interiorW, 0.1, lobbyDepth]} />
      </mesh>

      {/* Exhibition floor — dark carpet (northern zone) */}
      <mesh position={[0, 0.05, -halfD + lobbyDepth + (interiorD - lobbyDepth) / 2]} receiveShadow material={carpetMat}>
        <boxGeometry args={[interiorW, 0.1, interiorD - lobbyDepth]} />
      </mesh>

      {/* Floor transition strip (lobby → exhibition) */}
      <mesh position={[0, 0.08, -halfD + lobbyDepth]} material={steelFrameMat}>
        <boxGeometry args={[interiorW, 0.04, 0.15]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          CEILING
          ════════════════════════════════════════════════════════ */}

      {/* Main ceiling plane */}
      <mesh position={[0, height - 0.1, 0]} material={ceilingTileMat}>
        <boxGeometry args={[interiorW, 0.2, interiorD]} />
      </mesh>

      {/* Ceiling grid lines (decorative coffers) — longitudinal */}
      {[-14, -7, 0, 7, 14].map((x) => (
        <mesh key={`cgrid_x_${x}`} position={[x, height - 0.25, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.06, 0.06, interiorD]} />
        </mesh>
      ))}

      {/* Ceiling grid lines — transverse */}
      {[-12, -6, 0, 6, 12].map((z) => (
        <mesh key={`cgrid_z_${z}`} position={[0, height - 0.25, z]} material={steelFrameMat}>
          <boxGeometry args={[interiorW, 0.06, 0.06]} />
        </mesh>
      ))}

      {/* ════════════════════════════════════════════════════════
          INTERIOR WALLS — dado (lower) + modern wall (upper)
          ════════════════════════════════════════════════════════ */}

      {/* ── Back (north) interior wall ───────────────────────── */}
      {/* Dado band */}
      <mesh position={[0, 1.0, halfD - 0.4]} material={dadoMat} castShadow>
        <boxGeometry args={[interiorW, 2.0, 0.15]} />
      </mesh>
      {/* Upper wall */}
      <mesh position={[0, height / 2 + 1, halfD - 0.4]} material={modernWallMat}>
        <boxGeometry args={[interiorW, height - 2, 0.15]} />
      </mesh>

      {/* ── East interior wall ───────────────────────────────── */}
      <mesh position={[halfW - 0.4, 1.0, 0]} material={dadoMat} castShadow>
        <boxGeometry args={[0.15, 2.0, interiorD]} />
      </mesh>
      <mesh position={[halfW - 0.4, height / 2 + 1, 0]} material={modernWallMat}>
        <boxGeometry args={[0.15, height - 2, interiorD]} />
      </mesh>

      {/* ── West interior wall ───────────────────────────────── */}
      <mesh position={[-halfW + 0.4, 1.0, 0]} material={dadoMat} castShadow>
        <boxGeometry args={[0.15, 2.0, interiorD]} />
      </mesh>
      <mesh position={[-halfW + 0.4, height / 2 + 1, 0]} material={modernWallMat}>
        <boxGeometry args={[0.15, height - 2, interiorD]} />
      </mesh>

      {/* ── Front (south) interior wall — sides of entrance ──── */}
      <mesh position={[-13, height / 2 + 0.5, -halfD + 0.4]} material={modernWallMat}>
        <boxGeometry args={[8, height - 1, 0.15]} />
      </mesh>
      <mesh position={[13, height / 2 + 0.5, -halfD + 0.4]} material={modernWallMat}>
        <boxGeometry args={[8, height - 1, 0.15]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          LOBBY ZONE — southern section
          ════════════════════════════════════════════════════════ */}

      {/* ── Reception desk (left side of lobby) ──────────────── */}
      <ReceptionDesk position={[-8, 0, lobbyZ]} rotationY={0} />

      {/* ── Lobby seating (right side) — two benches ─────────── */}
      <group position={[8, 0, lobbyZ - 1]}>
        {/* Bench 1 */}
        <mesh position={[0, 0.4, 0]} material={darkConcreteMat} castShadow receiveShadow>
          <boxGeometry args={[3, 0.12, 0.8]} />
        </mesh>
        <mesh position={[-1.2, 0.18, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.08, 0.36, 0.7]} />
        </mesh>
        <mesh position={[1.2, 0.18, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.08, 0.36, 0.7]} />
        </mesh>
      </group>
      <group position={[8, 0, lobbyZ + 2]}>
        {/* Bench 2 */}
        <mesh position={[0, 0.4, 0]} material={darkConcreteMat} castShadow receiveShadow>
          <boxGeometry args={[3, 0.12, 0.8]} />
        </mesh>
        <mesh position={[-1.2, 0.18, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.08, 0.36, 0.7]} />
        </mesh>
        <mesh position={[1.2, 0.18, 0]} material={steelFrameMat}>
          <boxGeometry args={[0.08, 0.36, 0.7]} />
        </mesh>
      </group>

      {/* ── Lobby welcome mural (above entrance) ─────────────── */}
      <mesh position={[0, 7, -halfD + 0.5]} material={accentMat}>
        <boxGeometry args={[14, 2, 0.1]} />
      </mesh>
      <Text
        position={[0, 7.2, -halfD + 0.62]}
        fontSize={0.45}
        color="#F5E6C8"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        "Growth through Iteration"
      </Text>
      <Text
        position={[0, 6.5, -halfD + 0.62]}
        fontSize={0.18}
        color="#B8C4D0"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        — The founding philosophy of Subash University
      </Text>

      {/* ── Lobby directory sign (freestanding) ───────────────── */}
      <group position={[0, 0, lobbyZ + 3]}>
        <mesh position={[0, 1.2, 0]} material={steelFrameMat} castShadow>
          <boxGeometry args={[0.06, 2.4, 0.06]} />
        </mesh>
        <mesh position={[0, 2.4, 0]} material={accentMat} castShadow>
          <boxGeometry args={[1.8, 0.8, 0.06]} />
        </mesh>
        <Text
          position={[0, 2.55, 0.05]}
          fontSize={0.1}
          color="#F5E6C8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          ← TIMELINE
        </Text>
        <Text
          position={[0, 2.35, 0.05]}
          fontSize={0.1}
          color="#F5E6C8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          EXHIBITION →
        </Text>
      </group>

      {/* ════════════════════════════════════════════════════════
          HALLWAY CORRIDOR — central spine
          ════════════════════════════════════════════════════════ */}

      {/* Center aisle runner — carpet strip along main path */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <boxGeometry args={[hallwayWidth, 0.02, interiorD - 2]} />
        <meshToonMaterial color="#2C3340" />
      </mesh>

      {/* Hallway accent lighting strips (floor level) */}
      <mesh position={[-hallwayWidth / 2, 0.13, 0]}>
        <boxGeometry args={[0.06, 0.02, interiorD - 4]} />
        <meshStandardMaterial color="#8BBDD9" emissive="#8BBDD9" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[hallwayWidth / 2, 0.13, 0]}>
        <boxGeometry args={[0.06, 0.02, interiorD - 4]} />
        <meshStandardMaterial color="#8BBDD9" emissive="#8BBDD9" emissiveIntensity={0.4} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          TIMELINE WALL — west wall, exhibition zone
          ════════════════════════════════════════════════════════ */}
      <TimelineDisplay
        position={[-halfW + 1.2, 4.5, 4]}
        rotationY={Math.PI * 0.5}
        entries={TIMELINE_ENTRIES.map(e => ({
          year: e.year,
          title: e.title,
          trackPosition: e.trackPosition,
          type: e.type,
        }))}
        railWidth={16}
      />

      {/* ════════════════════════════════════════════════════════
          ABOUT ME AREA — north-west corner
          ════════════════════════════════════════════════════════ */}
      <group position={[-12, 0, halfD - 4]}>
        {/* About me back panel */}
        <mesh position={[0, 4, 2]} material={accentMat}>
          <boxGeometry args={[10, 5, 0.1]} />
        </mesh>
        <Text
          position={[0, 5.5, 2.08]}
          fontSize={0.35}
          color="#F5E6C8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          ABOUT THE FOUNDER
        </Text>
        <Text
          position={[0, 4.5, 2.08]}
          fontSize={0.14}
          color="#B8C4D0"
          anchorX="center"
          anchorY="middle"
          maxWidth={8}
          textAlign="center"
          lineHeight={1.5}
        >
          Full Stack AI Engineer · Systems Architect · Builder
        </Text>
        <Text
          position={[0, 3.2, 2.08]}
          fontSize={0.11}
          color="#9AA0A8"
          anchorX="center"
          anchorY="middle"
          maxWidth={8}
          textAlign="center"
          lineHeight={1.6}
        >
          I build at the intersection of AI, Full Stack development, and product strategy. Every structure in this campus began as a problem I found fascinating.
        </Text>

        {/* Reading desk */}
        <mesh position={[0, 0.4, 0]} material={darkConcreteMat} castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.8, 1.2]} />
        </mesh>
      </group>

      {/* ════════════════════════════════════════════════════════
          INTERACTIVE DISPLAY — center of exhibition
          ════════════════════════════════════════════════════════ */}
      <InfoKiosk position={[0, 0, 4]} label="EXPLORE" />

      {/* ════════════════════════════════════════════════════════
          DISPLAY CASES — east side exhibition
          ════════════════════════════════════════════════════════ */}
      <DisplayCase position={[14, 0.82, 0]} label="The First Server" />
      <DisplayCase position={[14, 0.82, 6]} label="Python v2.7 Manual" />
      <DisplayCase position={[14, 0.82, 12]} label="First Python Script" />

      {/* ════════════════════════════════════════════════════════
          BOOKSHELVES — east side, deeper in
          ════════════════════════════════════════════════════════ */}
      <Bookshelf position={[halfW - 1.5, 2.75, -6]} rotation={[0, Math.PI * 0.5, 0]} />
      <Bookshelf position={[halfW - 1.5, 2.75, -2]} rotation={[0, Math.PI * 0.5, 0]} />

      {/* ════════════════════════════════════════════════════════
          CAREER GOALS WALL — north wall center
          ════════════════════════════════════════════════════════ */}
      <group position={[0, 0, halfD - 1]}>
        <mesh position={[0, 5, 0]} material={darkConcreteMat}>
          <boxGeometry args={[16, 6, 0.1]} />
        </mesh>
        <Text
          position={[0, 7.5, 0.08]}
          fontSize={0.3}
          color="#F5E6C8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.1}
        >
          CAREER VISION
        </Text>

        {/* Three goal panels side by side */}
        {[
          { x: -5, label: '0–1 YEAR', title: 'Ship Production AI' },
          { x: 0, label: '1–3 YEARS', title: 'Lead Engineering Pod' },
          { x: 5, label: '3–5 YEARS', title: 'Build from Zero' },
        ].map((goal) => (
          <group key={goal.label} position={[goal.x, 5, 0.08]}>
            <mesh material={accentMat}>
              <boxGeometry args={[4.5, 3.5, 0.05]} />
            </mesh>
            <Text
              position={[0, 1.2, 0.04]}
              fontSize={0.12}
              color="#8BBDD9"
              anchorX="center"
              anchorY="middle"
              letterSpacing={0.1}
            >
              {goal.label}
            </Text>
            <Text
              position={[0, 0.4, 0.04]}
              fontSize={0.16}
              color="#F5E6C8"
              anchorX="center"
              anchorY="middle"
              maxWidth={3.5}
              textAlign="center"
            >
              {goal.title}
            </Text>
          </group>
        ))}
      </group>

      {/* ════════════════════════════════════════════════════════
          EDUCATION AREA — north-east corner
          ════════════════════════════════════════════════════════ */}
      <group position={[12, 0, halfD - 4]}>
        <mesh position={[0, 4, 2]} material={accentMat}>
          <boxGeometry args={[8, 4, 0.1]} />
        </mesh>
        <Text
          position={[0, 5.5, 2.08]}
          fontSize={0.25}
          color="#F5E6C8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.08}
        >
          EDUCATION
        </Text>
        <Text
          position={[0, 4.6, 2.08]}
          fontSize={0.12}
          color="#B8C4D0"
          anchorX="center"
          anchorY="middle"
          maxWidth={7}
          textAlign="center"
          lineHeight={1.5}
        >
          B.Tech CSE · GNITC · 2022–2026
        </Text>
        <Text
          position={[0, 3.6, 2.08]}
          fontSize={0.1}
          color="#9AA0A8"
          anchorX="center"
          anchorY="middle"
          maxWidth={7}
          textAlign="center"
          lineHeight={1.5}
        >
          Compiler Design · Blockchain · DSA · Deep Learning · Team Leadership
        </Text>
        {/* Info kiosk for education */}
        <InfoKiosk position={[0, 0, 0]} label="EDUCATION" />
      </group>

      {/* ════════════════════════════════════════════════════════
          INTERACTIVE DISPLAY BOARDS
          ════════════════════════════════════════════════════════ */}
      <InformationWall />

      {/* ════════════════════════════════════════════════════════
          LORE PLAQUES — wall mounted
          ════════════════════════════════════════════════════════ */}
      {LORE_PLAQUES.map((plaque) => {
        const [px, py, pz] = plaque.worldPosition
        return (
          <group key={plaque.id} position={[px - cx, py - cy - 1, pz - cz]}>
            <mesh material={plaqueMat} castShadow>
              <boxGeometry args={[5, 0.6, 0.08]} />
            </mesh>
            <Text
              position={[0, 0, 0.06]}
              fontSize={0.12}
              color="#1A0F00"
              anchorX="center"
              anchorY="middle"
              maxWidth={4.5}
              textAlign="center"
              letterSpacing={0.04}
            >
              {plaque.text}
            </Text>
          </group>
        )
      })}

      {/* ════════════════════════════════════════════════════════
          LIGHTING — Single ambient fill for interior
          ════════════════════════════════════════════════════════ */}

      {/* Wall sconces — corridor (purely decorative, no point lights) */}
      {[-14, -7, 7, 14].map((x) => (
        <WallSconce key={`sconce_n_${x}`} position={[x, 4.5, halfD - 0.8]} />
      ))}
      {[-14, -7, 7, 14].map((x) => (
        <WallSconce key={`sconce_s_${x}`} position={[x, 4.5, -halfD + 0.8]} />
      ))}

      {/* Ambient fill — boosted to compensate for removed spot/point lights */}
      <ambientLight color="#E8E4DF" intensity={0.6} />

      {/* ════════════════════════════════════════════════════════
          VOLUMETRIC ATMOSPHERE — sparkle dust
          ════════════════════════════════════════════════════════ */}
      <Sparkles
        position={[0, 5, 0]}
        count={60}
        scale={[interiorW - 2, 8, interiorD - 2]}
        size={0.6}
        speed={0.03}
        opacity={0.08}
        color="#FFE5A0"
      />

      {/* ════════════════════════════════════════════════════════
          EASTER EGG: Midnight Oil Lamp
          ════════════════════════════════════════════════════════ */}
      <group position={[-18, 0, 10]}>
        <mesh material={darkConcreteMat} castShadow>
          <boxGeometry args={[0.8, 0.75, 0.8]} />
        </mesh>
        <mesh position={[0, 0.47, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.15, 0.18, 12]} />
          <meshToonMaterial color="#B5A642" />
        </mesh>
        <mesh position={[0, 0.65, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.08, 0.3, 12, 1, true]} />
          <meshStandardMaterial color="#C8DDE8" transparent opacity={0.25} roughness={0.05} />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#FFAA22" emissive="#FFAA22" emissiveIntensity={3} />
        </mesh>
      </group>
    </group>
  )
}
