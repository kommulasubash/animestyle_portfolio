'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { THREE_FONTS } from '../tokens/Typography'
import {
  SIGN_SPECS,
  SIGN_MATERIALS,
  type SignContent,
} from '../tokens/SignSystem'
import { CertRule, CornerAccents, getSignMaterial, getFrameMaterial } from './SignShared'

// ─────────────────────────────────────────────────────────────
// CAMPUS BANNER
// Large horizontal sign, typically mounted on the main arch
// ─────────────────────────────────────────────────────────────

interface CampusBannerProps {
  content: SignContent
  /** If true, banner sways gently */
  animate?: boolean
}

const spec = SIGN_SPECS.campus_banner
const chainGeo = new THREE.CylinderGeometry(0.02, 0.02, spec.height * 0.5, 6)
const frameGeo = new THREE.BoxGeometry(spec.width + 0.08, spec.height + 0.08, spec.depth * 0.2)
const bgGeo = new THREE.BoxGeometry(spec.width - 0.04, spec.height - 0.04, spec.depth * 0.25)

export function CampusBanner({ content, animate = true }: CampusBannerProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const matSpec = SIGN_MATERIALS[content.material]
  const bgMat = getSignMaterial(content.material)
  const frameMat = getFrameMaterial(matSpec.frame)

  useFrame(({ clock }) => {
    if (!animate || !groupRef.current) return
    groupRef.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 0.005
  })

  return (
    <group
      ref={groupRef}
      position={[content.position[0], spec.mountHeight, content.position[2]]}
      rotation={[0, content.rotation, 0]}
    >
      {/* ── MOUNTING CHAINS ─────────────────────────────────── */}
      {[-spec.width * 0.4, 0, spec.width * 0.4].map((x, i) => (
        <mesh key={i} position={[x, spec.height * 0.6, 0]}
          material={frameMat} castShadow geometry={chainGeo} />
      ))}

      {/* ── BANNER BODY ─────────────────────────────────────── */}
      <RoundedBox
        args={[spec.width, spec.height, spec.depth]}
        radius={spec.borderRadius}
        smoothness={4}
        material={bgMat}
        castShadow
      />

      {/* ── FRAME BORDER ──────────────────────────────────────  */}
      <mesh position={[0, 0, spec.depth * 0.4]} material={frameMat} castShadow geometry={frameGeo} />
      <mesh position={[0, 0, spec.depth * 0.45]} material={bgMat} geometry={bgGeo} />

      {/* ── CERTIFICATE RULES ─────────────────────────────────── */}
      <CertRule
        width={spec.width}
        yOffset={spec.height * 0.22}
        color={matSpec.rule}
        zOffset={spec.depth * 0.52}
      />
      <CertRule
        width={spec.width}
        yOffset={-spec.height * 0.22}
        color={matSpec.rule}
        zOffset={spec.depth * 0.52}
      />

      {/* ── PRIMARY TEXT ──────────────────────────────────────── */}
      <Text
        position={[0, spec.height * 0.06, spec.depth * 0.52]}
        fontSize={spec.primaryFontSize}
        font={THREE_FONTS.display}
        color={matSpec.primaryText}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.18}
        castShadow
      >
        {content.primary}
      </Text>

      {/* ── SECONDARY TEXT ────────────────────────────────────── */}
      {content.secondary && (
        <Text
          position={[0, -spec.height * 0.2, spec.depth * 0.52]}
          fontSize={spec.secondaryFontSize}
          font={THREE_FONTS.mono}
          color={matSpec.secondaryText}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.22}
        >
          {content.secondary}
        </Text>
      )}

      {/* ── CORNER ACCENTS ────────────────────────────────────── */}
      <CornerAccents
        w={spec.width - 0.1}
        h={spec.height - 0.1}
        size={0.3}
        color={matSpec.frame}
        zOffset={spec.depth * 0.52}
      />

    </group>
  )
}
