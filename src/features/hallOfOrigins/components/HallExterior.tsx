// ============================================================
// SUBASH UNIVERSITY — HALL OF ORIGINS EXTERIOR
// src/world/buildings/HallOfOrigins/components/HallExterior.tsx
//
// PRODUCTION REPLACEMENT — Modern university building.
// Features: recessed entrance, entrance staircase, glass
// curtain wall façade, structural columns, window rhythm,
// roof overhang, canopy, nameplate signage.
// ============================================================

'use client'

import { Text } from '@react-three/drei'

import { HALL_OF_ORIGINS_META } from '@/features/portfolio/data/hallOfOrigins'

import {
  concreteMat,
  darkConcreteMat,
  steelFrameMat,
  flatRoofMat,
  dadoMat,
  accentMat,
} from '@/world/modules/materials'
import { RectWindow } from '@/world/modules/architecture/RectWindow'
import { StructuralColumn } from '@/world/modules/architecture/StructuralColumn'
import { CurtainWall } from '@/world/modules/architecture/CurtainWall'
import { LampPost } from '@/world/modules/lighting/LampPost'

interface HallExteriorProps {
  onPlayerApproach?: () => void
}

export function HallExterior({ onPlayerApproach }: HallExteriorProps) {
  const { dimensions } = HALL_OF_ORIGINS_META
  const { width, depth, height } = dimensions // 44, 36, 10
  // worldCenter is [0, 0, 60]

  const halfW = width / 2   // 22
  const halfD = depth / 2   // 18
  const entranceRecess = 3  // how far the entrance is set back
  const entranceWidth = 14  // glass curtain wall width
  const canopyOverhang = 2  // canopy extends past entrance
  const roofOverhang = 1.5  // roof slab extends past walls

  return (
    <group position={[0, 0, 0]}>

      {/* ════════════════════════════════════════════════════════
          FOUNDATION / PLINTH — raised concrete platform (1m)
          ════════════════════════════════════════════════════════ */}
      <mesh position={[0, 0.5, 0]} material={concreteMat} receiveShadow castShadow>
        <boxGeometry args={[width + 1, 1.0, depth + 1]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          MAIN WALLS — concrete box with entrance cut-out
          South face (front, -Z) has a recessed entrance alcove.
          ════════════════════════════════════════════════════════ */}

      {/* ── Back wall (north, +Z) ────────────────────────────── */}
      <mesh position={[0, height / 2 + 1, halfD]} material={concreteMat} castShadow receiveShadow>
        <boxGeometry args={[width, height, 0.5]} />
      </mesh>

      {/* ── East wall (+X) ───────────────────────────────────── */}
      <mesh position={[halfW, height / 2 + 1, 0]} material={concreteMat} castShadow receiveShadow>
        <boxGeometry args={[0.5, height, depth]} />
      </mesh>

      {/* ── West wall (-X) ───────────────────────────────────── */}
      <mesh position={[-halfW, height / 2 + 1, 0]} material={concreteMat} castShadow receiveShadow>
        <boxGeometry args={[0.5, height, depth]} />
      </mesh>

      {/* ── Front wall — left solid panel ─────────────────────── */}
      <mesh
        position={[-(entranceWidth / 2 + (halfW - entranceWidth / 2) / 2), height / 2 + 1, -halfD]}
        material={concreteMat}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[halfW - entranceWidth / 2, height, 0.5]} />
      </mesh>

      {/* ── Front wall — right solid panel ────────────────────── */}
      <mesh
        position={[(entranceWidth / 2 + (halfW - entranceWidth / 2) / 2), height / 2 + 1, -halfD]}
        material={concreteMat}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[halfW - entranceWidth / 2, height, 0.5]} />
      </mesh>

      {/* ── Front wall — above entrance (transom) ─────────────── */}
      <mesh position={[0, height + 0.5, -halfD]} material={concreteMat} castShadow>
        <boxGeometry args={[entranceWidth + 0.5, 1, 0.5]} />
      </mesh>

      {/* ── Recessed entrance alcove walls ────────────────────── */}
      {/* Left alcove wall */}
      <mesh position={[-entranceWidth / 2 - 0.1, height / 2 + 1, -halfD + entranceRecess / 2]} material={concreteMat} castShadow>
        <boxGeometry args={[0.3, height, entranceRecess]} />
      </mesh>
      {/* Right alcove wall */}
      <mesh position={[entranceWidth / 2 + 0.1, height / 2 + 1, -halfD + entranceRecess / 2]} material={concreteMat} castShadow>
        <boxGeometry args={[0.3, height, entranceRecess]} />
      </mesh>
      {/* Alcove ceiling */}
      <mesh position={[0, height + 0.8, -halfD + entranceRecess / 2]} material={darkConcreteMat}>
        <boxGeometry args={[entranceWidth + 0.6, 0.3, entranceRecess + 0.5]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          GLASS CURTAIN WALL — entrance façade
          ════════════════════════════════════════════════════════ */}
      <CurtainWall
        position={[0, height / 2 + 1, -halfD + entranceRecess]}
        width={entranceWidth}
        height={height - 1}
        bays={7}
        rows={3}
      />

      {/* ════════════════════════════════════════════════════════
          STRUCTURAL COLUMNS — exposed on the entrance façade
          6 columns evenly spaced along the front
          ════════════════════════════════════════════════════════ */}
      {[-10, -6, -2, 2, 6, 10].map((x, i) => (
        <StructuralColumn
          key={`col_front_${i}`}
          position={[x, 1, -halfD - 0.5]}
          height={height}
          width={0.6}
        />
      ))}

      {/* ════════════════════════════════════════════════════════
          WINDOW RHYTHM — rectangular windows on side walls
          East and west walls: 5 windows per side, evenly spaced
          ════════════════════════════════════════════════════════ */}

      {/* East wall windows */}
      {[-12, -6, 0, 6, 12].map((z, i) => (
        <RectWindow
          key={`ew_${i}`}
          position={[halfW + 0.1, 6.5, z]}
          width={2.2}
          height={3.0}
          rotationY={-Math.PI / 2}
        />
      ))}

      {/* West wall windows */}
      {[-12, -6, 0, 6, 12].map((z, i) => (
        <RectWindow
          key={`ww_${i}`}
          position={[-halfW - 0.1, 6.5, z]}
          width={2.2}
          height={3.0}
          rotationY={Math.PI / 2}
        />
      ))}

      {/* Back wall windows */}
      {[-14, -7, 0, 7, 14].map((x, i) => (
        <RectWindow
          key={`bw_${i}`}
          position={[x, 6.5, halfD + 0.1]}
          width={2.0}
          height={2.5}
          rotationY={Math.PI}
        />
      ))}

      {/* ════════════════════════════════════════════════════════
          HORIZONTAL CONCRETE BRISE-SOLEIL (sun shelf)
          Runs across the entire front façade at mid-height
          ════════════════════════════════════════════════════════ */}
      <mesh position={[0, 6.5, -halfD - 0.8]} material={concreteMat} castShadow>
        <boxGeometry args={[width + 2, 0.2, 1.2]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          DADO BAND — lower concrete band around the building
          ════════════════════════════════════════════════════════ */}
      {/* Front dado — left */}
      <mesh position={[-(entranceWidth / 2 + (halfW - entranceWidth / 2) / 2), 2.0, -halfD - 0.1]} material={dadoMat} castShadow>
        <boxGeometry args={[halfW - entranceWidth / 2, 2.0, 0.15]} />
      </mesh>
      {/* Front dado — right */}
      <mesh position={[(entranceWidth / 2 + (halfW - entranceWidth / 2) / 2), 2.0, -halfD - 0.1]} material={dadoMat} castShadow>
        <boxGeometry args={[halfW - entranceWidth / 2, 2.0, 0.15]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          ROOF — flat slab with overhang + parapet
          ════════════════════════════════════════════════════════ */}
      {/* Main roof slab */}
      <mesh position={[0, height + 1.2, 0]} material={flatRoofMat} castShadow>
        <boxGeometry args={[width + roofOverhang * 2, 0.4, depth + roofOverhang * 2]} />
      </mesh>

      {/* Parapet — thin raised edge */}
      {/* Front parapet */}
      <mesh position={[0, height + 1.6, -(halfD + roofOverhang)]} material={concreteMat}>
        <boxGeometry args={[width + roofOverhang * 2, 0.4, 0.15]} />
      </mesh>
      {/* Back parapet */}
      <mesh position={[0, height + 1.6, halfD + roofOverhang]} material={concreteMat}>
        <boxGeometry args={[width + roofOverhang * 2, 0.4, 0.15]} />
      </mesh>
      {/* Left parapet */}
      <mesh position={[-(halfW + roofOverhang), height + 1.6, 0]} material={concreteMat}>
        <boxGeometry args={[0.15, 0.4, depth + roofOverhang * 2]} />
      </mesh>
      {/* Right parapet */}
      <mesh position={[halfW + roofOverhang, height + 1.6, 0]} material={concreteMat}>
        <boxGeometry args={[0.15, 0.4, depth + roofOverhang * 2]} />
      </mesh>

      {/* Mechanical penthouse silhouette (small rooftop box) */}
      <mesh position={[6, height + 2.5, 4]} material={darkConcreteMat} castShadow>
        <boxGeometry args={[5, 2, 4]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          ENTRANCE CANOPY — extends over the entrance steps
          ════════════════════════════════════════════════════════ */}
      <mesh position={[0, height + 0.3, -halfD - canopyOverhang / 2]} material={darkConcreteMat} castShadow>
        <boxGeometry args={[entranceWidth + 2, 0.25, canopyOverhang + entranceRecess]} />
      </mesh>

      {/* Canopy support beams */}
      <mesh position={[-entranceWidth / 2 - 0.5, height / 2 + 1, -halfD - canopyOverhang / 2]} material={steelFrameMat} castShadow>
        <boxGeometry args={[0.1, height - 1, 0.1]} />
      </mesh>
      <mesh position={[entranceWidth / 2 + 0.5, height / 2 + 1, -halfD - canopyOverhang / 2]} material={steelFrameMat} castShadow>
        <boxGeometry args={[0.1, height - 1, 0.1]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          ENTRANCE STAIRCASE — 5 wide steps
          ════════════════════════════════════════════════════════ */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={`step_${i}`}
          position={[0, 1.0 - i * 0.2, -halfD - 0.5 - i * 0.55]}
          material={concreteMat}
          receiveShadow
          castShadow
        >
          <boxGeometry args={[entranceWidth + 1 - i * 0.3, 0.2, 0.6]} />
        </mesh>
      ))}

      {/* Step side walls (cheek walls) */}
      <mesh position={[-entranceWidth / 2 - 0.8, 0.9, -halfD - 1.6]} material={concreteMat} castShadow>
        <boxGeometry args={[0.3, 1.0, 3.5]} />
      </mesh>
      <mesh position={[entranceWidth / 2 + 0.8, 0.9, -halfD - 1.6]} material={concreteMat} castShadow>
        <boxGeometry args={[0.3, 1.0, 3.5]} />
      </mesh>

      {/* ════════════════════════════════════════════════════════
          BUILDING NAMEPLATE — on canopy front
          ════════════════════════════════════════════════════════ */}
      <group position={[0, height + 0.5, -halfD - canopyOverhang - 0.15]}>
        {/* Nameplate backing */}
        <mesh material={accentMat} castShadow>
          <boxGeometry args={[12, 1.2, 0.08]} />
        </mesh>
        <Text
          position={[0, 0.12, 0.06]}
          fontSize={0.45}
          color="#F5E6C8"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          HALL OF ORIGINS
        </Text>
        <Text
          position={[0, -0.3, 0.06]}
          fontSize={0.16}
          color="#B8C4D0"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.14}
        >
          EST. 2022 · GNITC · HYDERABAD
        </Text>
      </group>

      {/* ════════════════════════════════════════════════════════
          LAMP POSTS — flanking the entrance
          ════════════════════════════════════════════════════════ */}
      {[-10, 10].map((x, i) => (
        <LampPost key={`lamp_${i}`} position={[x, 1, -halfD - 2.5]} />
      ))}

    </group>
  )
}
