// ============================================================
// SUBASH UNIVERSITY — UNIVERSITY LOGO
// src/lib/brand/components/UniversityLogo.tsx
//
// Two exports:
//   <UniversityLogo3D />   — Three.js / R3F component (canvas)
//   <UniversityLogo2D />   — DOM SVG component (panels, loading)
//
// The logo is a wordmark + seal ring system.
// No imagery — purely typographic and geometric.
// This keeps it rendering perfectly at any scale.
// ============================================================

'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { BRAND } from '../tokens/BrandColors'
import { THREE_FONTS } from '../tokens/Typography'

// ─────────────────────────────────────────────────────────────
// SHARED DESIGN VALUES
// ─────────────────────────────────────────────────────────────

const LOGO = {
  /** Outer ring radius in world units / SVG user units */
  outerRadius: 1.0,
  innerRadius: 0.82,
  /** Gap ring (divider between outer text and inner mark) */
  gapRadius: 0.78,
  gapWidth: 0.02,
  /** The main "S" monogram size */
  monogramSize: 0.72,
  /** Ring text size */
  ringTextSize: 0.11,
  /** Wordmark size */
  wordmarkSize: 0.22,
  /** Sub-wordmark size */
  subWordmarkSize: 0.10,
} as const

// ─────────────────────────────────────────────────────────────
// 3D LOGO — R3F Canvas Component
// ─────────────────────────────────────────────────────────────

interface UniversityLogo3DProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  /** Scale multiplier (default 1) */
  scale?: number
  /** If true, the seal rotates slowly on Y */
  animate?: boolean
  /** 'seal' = circular seal only, 'wordmark' = text only, 'full' = both */
  variant?: 'seal' | 'wordmark' | 'full'
}

const sealMat = new THREE.MeshStandardMaterial({
  color: BRAND.gold,
  roughness: 0.2,
  metalness: 0.85,
})

const sealRingMat = new THREE.MeshStandardMaterial({
  color: BRAND.goldDim,
  roughness: 0.25,
  metalness: 0.9,
})

const sealBackMat = new THREE.MeshStandardMaterial({
  color: BRAND.inkRaised,
  roughness: 0.4,
  metalness: 0.05,
})

export function UniversityLogo3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  animate = false,
  variant = 'full',
}: UniversityLogo3DProps) {
  const groupRef = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {
    if (!animate || !groupRef.current) return
    groupRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.08
  })

  const r = LOGO.outerRadius * scale

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
    >
      {(variant === 'seal' || variant === 'full') && (
        <group>
          {/* ── OUTER RING ──────────────────────────────────── */}
          <mesh material={sealRingMat} castShadow>
            <torusGeometry args={[r * 0.91, r * 0.09, 8, 64]} />
          </mesh>

          {/* ── GAP RING (divider) ───────────────────────────── */}
          <mesh material={sealMat}>
            <torusGeometry args={[r * 0.78, r * 0.012, 6, 64]} />
          </mesh>

          {/* ── SEAL BACKING DISC ───────────────────────────── */}
          <mesh position={[0, 0, -0.02]} material={sealBackMat}>
            <circleGeometry args={[r * 0.76, 64]} />
          </mesh>

          {/* ── "S" MONOGRAM ────────────────────────────────── */}
          <Text
            position={[0, 0, 0.02]}
            fontSize={r * LOGO.monogramSize}
            font={THREE_FONTS.displayBold}
            color={BRAND.gold}
            anchorX="center"
            anchorY="middle"
            letterSpacing={-0.02}
          >
            S
          </Text>

          {/* ── RING TEXT: SUBASH UNIVERSITY ────────────────── */}
          {/* Approximated as static text positioned on top arc */}
          <Text
            position={[0, r * 0.91, 0.02]}
            fontSize={r * LOGO.ringTextSize}
            font={THREE_FONTS.mono}
            color={BRAND.parchmentDim}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.22}
          >
            SUBASH UNIVERSITY
          </Text>

          {/* ── RING TEXT: EST. 2022 ────────────────────────── */}
          <Text
            position={[0, -(r * 0.91), 0.02]}
            fontSize={r * LOGO.ringTextSize * 0.85}
            font={THREE_FONTS.mono}
            color={BRAND.parchmentDim}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.20}
            rotation={[0, 0, Math.PI]}
          >
            EST. 2022 · HYDERABAD
          </Text>

          {/* ── FOUR CORNER DOTS ────────────────────────────── */}
          {[0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].map((angle, i) => (
            <mesh
              key={i}
              position={[
                Math.sin(angle) * r * 0.84,
                Math.cos(angle) * r * 0.84,
                0.015,
              ]}
              material={sealMat}
            >
              <circleGeometry args={[r * 0.018, 8]} />
            </mesh>
          ))}
        </group>
      )}

      {(variant === 'wordmark' || variant === 'full') && (
        <group position={[0, variant === 'full' ? -(r * 1.5) : 0, 0]}>
          {/* ── WORDMARK ──────────────────────────────────────── */}
          <Text
            fontSize={r * LOGO.wordmarkSize}
            font={THREE_FONTS.display}
            color={BRAND.parchment}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.16}
          >
            SUBASH UNIVERSITY
          </Text>
          {/* Certificate rule above */}
          <mesh position={[0, r * 0.19, 0]} material={sealMat}>
            <boxGeometry args={[r * 3.8, r * 0.006, 0.01]} />
          </mesh>
          {/* Certificate rule below */}
          <mesh position={[0, -r * 0.19, 0]} material={sealMat}>
            <boxGeometry args={[r * 3.8, r * 0.006, 0.01]} />
          </mesh>
          {/* Sub-wordmark */}
          <Text
            position={[0, -(r * 0.36), 0]}
            fontSize={r * LOGO.subWordmarkSize}
            font={THREE_FONTS.mono}
            color={BRAND.parchmentDim}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.28}
          >
            HYDERABAD · INDIA
          </Text>
        </group>
      )}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// 2D LOGO — DOM SVG Component
// ─────────────────────────────────────────────────────────────

interface UniversityLogo2DProps {
  /** SVG width in pixels */
  size?: number
  /** 'seal' | 'wordmark' | 'full' | 'horizontal' */
  variant?: 'seal' | 'wordmark' | 'full' | 'horizontal'
  /** Primary color for gold elements */
  goldColor?: string
  /** Text color */
  textColor?: string
  /** Background color (transparent by default) */
  bgColor?: string
  className?: string
}

export function UniversityLogo2D({
  size = 120,
  variant = 'full',
  goldColor = BRAND.gold,
  textColor = BRAND.parchment,
  bgColor = 'transparent',
  className = '',
}: UniversityLogo2DProps) {
  const cx = size / 2
  const cy = size / 2
  const outerR = size * 0.44
  const innerR = size * 0.36
  const gapR = size * 0.34

  if (variant === 'wordmark') {
    return (
      <svg
        width={size * 3.5}
        height={size * 0.5}
        viewBox={`0 0 ${size * 3.5} ${size * 0.5}`}
        className={className}
      >
        <text
          x={size * 1.75}
          y={size * 0.3}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily='"Cormorant Garamond", Georgia, serif'
          fontSize={size * 0.22}
          fontWeight={600}
          fill={textColor}
          letterSpacing={size * 0.016}
        >
          SUBASH UNIVERSITY
        </text>
        {/* Certificate rules */}
        <line x1={size * 0.2} y1={size * 0.1} x2={size * 3.3} y2={size * 0.1}
          stroke={goldColor} strokeWidth={1.5} />
        <line x1={size * 0.2} y1={size * 0.13} x2={size * 3.3} y2={size * 0.13}
          stroke={goldColor} strokeWidth={0.5} />
        <line x1={size * 0.2} y1={size * 0.87} x2={size * 3.3} y2={size * 0.87}
          stroke={goldColor} strokeWidth={1.5} />
        <line x1={size * 0.2} y1={size * 0.84} x2={size * 3.3} y2={size * 0.84}
          stroke={goldColor} strokeWidth={0.5} />
      </svg>
    )
  }

  if (variant === 'horizontal') {
    return (
      <svg
        width={size * 4}
        height={size * 0.9}
        viewBox={`0 0 ${size * 4} ${size * 0.9}`}
        className={className}
      >
        {/* Seal — compact */}
        <circle cx={size * 0.45} cy={size * 0.45} r={size * 0.43}
          fill={BRAND.inkRaised} stroke={goldColor} strokeWidth={size * 0.025} />
        <circle cx={size * 0.45} cy={size * 0.45} r={size * 0.33}
          fill="none" stroke={goldColor} strokeWidth={size * 0.008} opacity={0.6} />
        <text
          x={size * 0.45}
          y={size * 0.52}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily='"Cormorant Garamond", Georgia, serif'
          fontSize={size * 0.44}
          fontWeight={700}
          fill={goldColor}
        >
          S
        </text>
        {/* Wordmark */}
        <text
          x={size * 1.05}
          y={size * 0.3}
          textAnchor="start"
          dominantBaseline="middle"
          fontFamily='"Cormorant Garamond", Georgia, serif'
          fontSize={size * 0.24}
          fontWeight={600}
          fill={textColor}
          letterSpacing={size * 0.012}
        >
          SUBASH UNIVERSITY
        </text>
        <text
          x={size * 1.05}
          y={size * 0.62}
          textAnchor="start"
          dominantBaseline="middle"
          fontFamily='"Space Mono", monospace'
          fontSize={size * 0.10}
          fill={BRAND.parchmentDim}
          letterSpacing={size * 0.018}
        >
          HYDERABAD · INDIA
        </text>
        {/* Divider */}
        <line x1={size * 1.05} y1={size * 0.44} x2={size * 3.85} y2={size * 0.44}
          stroke={goldColor} strokeWidth={1} opacity={0.5} />
      </svg>
    )
  }

  // seal or full
  const totalH = variant === 'full' ? size + size * 0.5 : size

  return (
    <svg
      width={size}
      height={totalH}
      viewBox={`0 0 ${size} ${totalH}`}
      className={className}
      style={{ background: bgColor }}
    >
      {/* ── OUTER RING ──────────────────────────────────────── */}
      <circle cx={cx} cy={cy} r={outerR}
        fill={BRAND.inkRaised} stroke={goldColor} strokeWidth={outerR - innerR} />

      {/* ── GAP RING ────────────────────────────────────────── */}
      <circle cx={cx} cy={cy} r={gapR}
        fill="none" stroke={goldColor} strokeWidth={size * 0.008} opacity={0.7} />

      {/* ── SEAL INNER DISC ─────────────────────────────────── */}
      <circle cx={cx} cy={cy} r={gapR - size * 0.01}
        fill={BRAND.inkRaised} />

      {/* ── "S" MONOGRAM ──────────────────────────────────────── */}
      <text
        x={cx}
        y={cy + size * 0.03}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily='"Cormorant Garamond", Georgia, serif'
        fontSize={size * 0.36}
        fontWeight={700}
        fill={goldColor}
      >
        S
      </text>

      {/* ── FOUR ORNAMENT DOTS ──────────────────────────────── */}
      {[0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].map((angle, i) => (
        <circle
          key={i}
          cx={cx + Math.sin(angle) * (outerR + innerR) * 0.5}
          cy={cy - Math.cos(angle) * (outerR + innerR) * 0.5}
          r={size * 0.015}
          fill={goldColor}
          opacity={0.8}
        />
      ))}

      {/* ── RING TEXT (approximated as path — arced) ─────────── */}
      <defs>
        <path
          id={`ring-top-${size}`}
          d={`M ${cx - outerR * 0.87}, ${cy}
              A ${outerR * 0.87} ${outerR * 0.87} 0 0 1 ${cx + outerR * 0.87} ${cy}`}
        />
        <path
          id={`ring-bot-${size}`}
          d={`M ${cx + outerR * 0.87}, ${cy}
              A ${outerR * 0.87} ${outerR * 0.87} 0 0 1 ${cx - outerR * 0.87} ${cy}`}
        />
      </defs>
      <text
        fontFamily='"Space Mono", monospace'
        fontSize={size * 0.065}
        fill={BRAND.parchmentDim}
        letterSpacing={size * 0.012}
      >
        <textPath href={`#ring-top-${size}`} startOffset="50%" textAnchor="middle">
          SUBASH UNIVERSITY
        </textPath>
      </text>
      <text
        fontFamily='"Space Mono", monospace'
        fontSize={size * 0.055}
        fill={BRAND.parchmentDim}
        letterSpacing={size * 0.010}
      >
        <textPath href={`#ring-bot-${size}`} startOffset="50%" textAnchor="middle">
          EST. 2022 · HYDERABAD
        </textPath>
      </text>

      {/* ── WORDMARK (only for 'full' variant) ─────────────── */}
      {variant === 'full' && (
        <g transform={`translate(${cx}, ${size + size * 0.18})`}>
          {/* Rule above */}
          <line x1={-size * 0.42} y1={-size * 0.10} x2={size * 0.42} y2={-size * 0.10}
            stroke={goldColor} strokeWidth={1.5} />
          <line x1={-size * 0.42} y1={-size * 0.07} x2={size * 0.42} y2={-size * 0.07}
            stroke={goldColor} strokeWidth={0.5} />
          {/* Name */}
          <text
            x={0}
            y={size * 0.04}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily='"Cormorant Garamond", Georgia, serif'
            fontSize={size * 0.14}
            fontWeight={600}
            fill={textColor}
            letterSpacing={size * 0.012}
          >
            SUBASH UNIVERSITY
          </text>
          {/* Rule below */}
          <line x1={-size * 0.42} y1={size * 0.12} x2={size * 0.42} y2={size * 0.12}
            stroke={goldColor} strokeWidth={0.5} />
          <line x1={-size * 0.42} y1={size * 0.15} x2={size * 0.42} y2={size * 0.15}
            stroke={goldColor} strokeWidth={1.5} />
          {/* Subtext */}
          <text
            x={0}
            y={size * 0.28}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily='"Space Mono", monospace'
            fontSize={size * 0.07}
            fill={BRAND.parchmentDim}
            letterSpacing={size * 0.018}
          >
            HYDERABAD · INDIA
          </text>
        </g>
      )}
    </svg>
  )
}
