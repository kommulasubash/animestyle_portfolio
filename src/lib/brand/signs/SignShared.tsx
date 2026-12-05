'use client'

import * as THREE from 'three'
import { SIGN_MATERIALS, type SignMaterial } from '../tokens/SignSystem'

// ─────────────────────────────────────────────────────────────
// MATERIAL FACTORY
// Cached per-material-type to avoid redundant THREE.js objects
// ─────────────────────────────────────────────────────────────

const materialCache = new Map<SignMaterial, THREE.MeshStandardMaterial>()

function parseColorProp(hex: string) {
  if (hex && hex.length === 9 && hex.startsWith('#')) {
    const color = hex.slice(0, 7)
    const opacity = parseInt(hex.slice(7, 9), 16) / 255
    return { color, opacity, transparent: opacity < 1 }
  }
  return { color: hex, opacity: 1, transparent: false }
}

export function getSignMaterial(materialKey: SignMaterial): THREE.MeshStandardMaterial {
  if (materialCache.has(materialKey)) return materialCache.get(materialKey)!
  const spec = SIGN_MATERIALS[materialKey]
  const mat = new THREE.MeshStandardMaterial({
    ...parseColorProp(spec.background),
    roughness: spec.roughness,
    metalness: spec.metalness,
  })
  materialCache.set(materialKey, mat)
  return mat
}

const frameMaterialCache = new Map<string, THREE.MeshStandardMaterial>()

export function getFrameMaterial(frameColor: string): THREE.MeshStandardMaterial {
  if (frameMaterialCache.has(frameColor)) return frameMaterialCache.get(frameColor)!
  const mat = new THREE.MeshStandardMaterial({
    ...parseColorProp(frameColor),
    roughness: 0.2,
    metalness: 0.9,
  })
  frameMaterialCache.set(frameColor, mat)
  return mat
}

const certRuleMaterialCache = new Map<string, THREE.MeshStandardMaterial>()

function getCertRuleMaterial(color: string): THREE.MeshStandardMaterial {
  if (certRuleMaterialCache.has(color)) return certRuleMaterialCache.get(color)!
  const { color: parsedColor, opacity, transparent } = parseColorProp(color)
  const mat = new THREE.MeshStandardMaterial({
    color: parsedColor,
    emissive: parsedColor,
    emissiveIntensity: 0.6,
    roughness: 0.1,
    metalness: 0.8,
    opacity,
    transparent,
  })
  certRuleMaterialCache.set(color, mat)
  return mat
}

const cornerAccentMaterialCache = new Map<string, THREE.MeshStandardMaterial>()

function getCornerAccentMaterial(color: string): THREE.MeshStandardMaterial {
  if (cornerAccentMaterialCache.has(color)) return cornerAccentMaterialCache.get(color)!
  const { color: parsedColor, opacity, transparent } = parseColorProp(color)
  const mat = new THREE.MeshStandardMaterial({
    color: parsedColor,
    roughness: 0.15,
    metalness: 0.95,
    opacity,
    transparent,
  })
  cornerAccentMaterialCache.set(color, mat)
  return mat
}

// ─────────────────────────────────────────────────────────────
// CERTIFICATE RULE — 3D version
// A pair of thin box-geometry lines above and below the title
// ─────────────────────────────────────────────────────────────

interface CertRuleProps {
  width: number
  yOffset: number    // positive = above, negative = below
  color: string
  zOffset?: number
}

export function CertRule({ width, yOffset, color, zOffset = 0 }: CertRuleProps) {
  const mat = getCertRuleMaterial(color)

  return (
    <group position={[0, yOffset, zOffset]}>
      {/* Outer (thick) rule */}
      <mesh material={mat}>
        <boxGeometry args={[width * 0.92, 0.006, 0.01]} />
      </mesh>
      {/* Inner (thin) rule — offset slightly */}
      <mesh material={mat} position={[0, -0.018, 0]}>
        <boxGeometry args={[width * 0.92, 0.002, 0.01]} />
      </mesh>
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// CORNER ACCENT
// Small L-bracket at each corner — the system's trim detail
// ─────────────────────────────────────────────────────────────

interface CornerAccentProps {
  w: number
  h: number
  size: number
  color: string
  zOffset?: number
}

export function CornerAccents({ w, h, size, color, zOffset = 0.01 }: CornerAccentProps) {
  const mat = getCornerAccentMaterial(color)

  const hw = w / 2
  const hh = h / 2

  return (
    <>
      {[[-hw, hh], [hw, hh], [-hw, -hh], [hw, -hh]].map(([x, y], i) => {
        const signX = x > 0 ? 1 : -1
        const signY = y > 0 ? 1 : -1
        return (
          <group key={i} position={[x, y, zOffset]}>
            {/* Horizontal arm */}
            <mesh material={mat} position={[signX * size * 0.25, 0, 0]}>
              <boxGeometry args={[size * 0.5, size * 0.06, 0.01]} />
            </mesh>
            {/* Vertical arm */}
            <mesh material={mat} position={[0, signY * size * 0.25, 0]}>
              <boxGeometry args={[size * 0.06, size * 0.5, 0.01]} />
            </mesh>
          </group>
        )
      })}
    </>
  )
}

