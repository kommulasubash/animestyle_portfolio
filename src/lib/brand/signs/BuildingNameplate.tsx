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
import { CertRule, CornerAccents, getSignMaterial, getFrameMaterial } from './SignShared'

// ─────────────────────────────────────────────────────────────
// BUILDING NAMEPLATE
// Mounted on the facade above the main entrance door
// ─────────────────────────────────────────────────────────────

interface BuildingNameplateProps {
  content: SignContent
}

const spec = SIGN_SPECS.building_nameplate
const frameGeo = new THREE.BoxGeometry(spec.width + 0.06, spec.height + 0.06, spec.depth * 0.12)
const bgGeo = new THREE.BoxGeometry(spec.width - 0.03, spec.height - 0.03, spec.depth * 0.15)
const zoneColorGeo = new THREE.BoxGeometry(spec.width * 0.7, 0.12, spec.depth * 0.1)

// Cached emissive-accent material — one per zone color.
const zoneAccentMatCache = new Map<string, THREE.MeshStandardMaterial>();
function getZoneAccentMaterial(color: string): THREE.MeshStandardMaterial {
  let m = zoneAccentMatCache.get(color);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.6,
    });
    zoneAccentMatCache.set(color, m);
  }
  return m;
}

export function BuildingNameplate({ content }: BuildingNameplateProps) {
  const matSpec = SIGN_MATERIALS[content.material]
  const bgMat = getSignMaterial(content.material)
  const frameMat = getFrameMaterial(matSpec.frame)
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
        receiveShadow
      />

      {/* ── FRAME ───────────────────────────────────────────── */}
      <mesh position={[0, 0, spec.depth * 0.45]} material={frameMat} castShadow geometry={frameGeo} />
      <mesh position={[0, 0, spec.depth * 0.5]} material={bgMat} geometry={bgGeo} />

      {/* ── ZONE COLOR BAR (bottom edge) ──────────────────── */}
      <mesh
        position={[0, -(spec.height / 2) + 0.06, spec.depth * 0.5]}
        castShadow
        geometry={zoneColorGeo}
        material={getZoneAccentMaterial(zone.accent)}
      />

      {/* ── CERTIFICATE RULES ─────────────────────────────── */}
      <CertRule
        width={spec.width}
        yOffset={spec.height * 0.2}
        color={matSpec.rule}
        zOffset={spec.depth * 0.52}
      />
      <CertRule
        width={spec.width}
        yOffset={-spec.height * 0.08}
        color={matSpec.rule}
        zOffset={spec.depth * 0.52}
      />

      {/* ── CODE (top-left corner) ────────────────────────── */}
      {content.code && (
        <Text
          position={[-(spec.width / 2) + 0.45, spec.height * 0.3, spec.depth * 0.52]}
          fontSize={spec.secondaryFontSize * 0.6}
          font={THREE_FONTS.mono}
          color={zone.accent}
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.25}
        >
          {content.code}
        </Text>
      )}

      {/* ── PRIMARY NAME ──────────────────────────────────── */}
      <Text
        position={[0, spec.height * 0.12, spec.depth * 0.52]}
        fontSize={spec.primaryFontSize}
        font={THREE_FONTS.display}
        color={matSpec.primaryText}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.12}
        maxWidth={spec.width - 0.5}
      >
        {content.primary}
      </Text>

      {/* ── SECONDARY ─────────────────────────────────────── */}
      {content.secondary && (
        <Text
          position={[0, -(spec.height * 0.2), spec.depth * 0.52]}
          fontSize={spec.secondaryFontSize}
          font={THREE_FONTS.mono}
          color={matSpec.secondaryText}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.18}
        >
          {content.secondary}
        </Text>
      )}

      {/* ── CORNER ACCENTS ────────────────────────────────── */}
      <CornerAccents
        w={spec.width - 0.15}
        h={spec.height - 0.15}
        size={0.22}
        color={matSpec.frame}
        zOffset={spec.depth * 0.52}
      />

    </group>
  )
}
