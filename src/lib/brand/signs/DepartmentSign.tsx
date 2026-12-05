'use client'

import { Text, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

import { ZONE_COLORS } from '../tokens/BrandColors'
import { THREE_FONTS } from '../tokens/Typography'
import {
  SIGN_SPECS,
  SIGN_MATERIALS,
  type SignContent,
} from '../tokens/SignSystem'
import { getSignMaterial } from './SignShared'

// ─────────────────────────────────────────────────────────────
// DEPARTMENT SIGN
// Interior room identifier — above doorframes and alcoves
// ─────────────────────────────────────────────────────────────

interface DepartmentSignProps {
  content: SignContent
}

const spec = SIGN_SPECS.department_sign
const accentGeo = new THREE.BoxGeometry(0.06, spec.height * 0.7, spec.depth * 0.05)
const ruleGeo = new THREE.BoxGeometry(spec.width * 0.72, 0.003, 0.01)

// Cached accent-stripe and rule-line materials so we don't
// re-instantiate a MeshStandardMaterial per sign.
const accentMatCache = new Map<string, THREE.MeshStandardMaterial>();
function getAccentMat(color: string): THREE.MeshStandardMaterial {
  let m = accentMatCache.get(color);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.5,
    });
    accentMatCache.set(color, m);
  }
  return m;
}
const ruleMatCache = new Map<string, THREE.MeshStandardMaterial>();
function getRuleMat(color: string): THREE.MeshStandardMaterial {
  let m = ruleMatCache.get(color);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.4,
    });
    ruleMatCache.set(color, m);
  }
  return m;
}

export function DepartmentSign({ content }: DepartmentSignProps) {
  const matSpec = SIGN_MATERIALS[content.material]
  const bgMat = getSignMaterial(content.material)
  const zone = ZONE_COLORS[content.zone]

  return (
    <group
      position={[content.position[0], spec.mountHeight, content.position[2]]}
      rotation={[0, content.rotation, 0]}
    >
      {/* ── BODY ────────────────────────────────────────────── */}
      <RoundedBox
        args={[spec.width, spec.height, spec.depth]}
        radius={spec.borderRadius}
        smoothness={4}
        material={bgMat}
        castShadow
      />

      {/* ── LEFT ACCENT STRIPE ────────────────────────────── */}
      <mesh
        position={[-(spec.width / 2) + 0.08, 0, spec.depth * 0.5]}
        geometry={accentGeo}
        material={getAccentMat(zone.accent)}
      />

      {/* ── PRIMARY TEXT ──────────────────────────────────── */}
      <Text
        position={[0.1, spec.height * 0.14, spec.depth * 0.52]}
        fontSize={spec.primaryFontSize}
        font={THREE_FONTS.display}
        color={matSpec.primaryText}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.10}
        maxWidth={spec.width - 0.4}
      >
        {content.primary}
      </Text>

      {/* ── SECONDARY ─────────────────────────────────────── */}
      {content.secondary && (
        <Text
          position={[0.1, -(spec.height * 0.2), spec.depth * 0.52]}
          fontSize={spec.secondaryFontSize}
          font={THREE_FONTS.mono}
          color={matSpec.secondaryText}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.16}
        >
          {content.secondary}
        </Text>
      )}

      {/* ── RULE (single line between primary and secondary) ─ */}
      <mesh
        position={[0.1, 0, spec.depth * 0.52]}
        geometry={ruleGeo}
        material={getRuleMat(matSpec.rule)}
      />

    </group>
  )
}
