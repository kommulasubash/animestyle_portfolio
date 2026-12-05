// ============================================================
// SUBASH UNIVERSITY — CAMPUS BANNER (DOM)
// src/lib/brand/components/CampusBannerDOM.tsx
//
// HTML/CSS version of the campus banner for use in:
//   - Loading screen header
//   - Panel headers
//   - Error fallback screens
//   - Welcome overlay
//
// Implements the certificate rule signature detail in CSS.
// ============================================================

'use client'

import React, { forwardRef } from 'react'
import { BRAND } from '../tokens/BrandColors'
import { UniversityLogo2D } from './UniversityLogo'

// ─────────────────────────────────────────────────────────────
// CAMPUS BANNER — full width, loading/splash use
// ─────────────────────────────────────────────────────────────

interface CampusBannerProps {
  /** 'splash' = large centered hero, 'header' = compact top bar */
  variant?: 'splash' | 'header' | 'minimal'
  subtitle?: string
  className?: string
}

export function CampusBanner({
  variant = 'splash',
  subtitle,
  className = '',
}: CampusBannerProps) {

  if (variant === 'header') {
    return (
      <div
        className={`flex items-center gap-4 px-6 py-3
          border-b border-[#C4A052]/20 bg-[#1A0F06]/95 backdrop-blur-xl ${className}`}
      >
        <UniversityLogo2D size={32} variant="seal" />
        <div className="flex items-center gap-3">
          <span
            className="font-serif font-semibold tracking-widest text-sm"
            style={{ color: BRAND.parchment, fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          >
            SUBASH UNIVERSITY
          </span>
          <span
            className="w-px h-4 opacity-30"
            style={{ backgroundColor: BRAND.gold }}
          />
          {subtitle && (
            <span
              className="font-mono tracking-widest text-xs uppercase"
              style={{ color: BRAND.parchmentDim, fontFamily: '"Space Mono", monospace' }}
            >
              {subtitle}
            </span>
          )}
        </div>
      </div>
    )
  }

  if (variant === 'minimal') {
    return (
      <div className={`flex flex-col items-center gap-1 ${className}`}>
        <p
          className="font-mono tracking-[0.3em] text-xs uppercase"
          style={{ color: BRAND.gold, fontFamily: '"Space Mono", monospace' }}
        >
          Subash University
        </p>
      </div>
    )
  }

  // splash
  return (
    <div className={`flex flex-col items-center gap-8 ${className}`}>
      {/* Seal */}
      <UniversityLogo2D size={140} variant="full" />

      {/* Certificate rule headline */}
      <div className="flex flex-col items-center gap-0 w-full max-w-sm">
        {/* Top rules */}
        <div className="w-full flex flex-col gap-[3px] mb-3">
          <div className="w-full h-[1.5px]" style={{ backgroundColor: BRAND.gold }} />
          <div className="w-full h-[0.5px]" style={{ backgroundColor: BRAND.gold, opacity: 0.6 }} />
        </div>

        <h1
          className="text-center tracking-[0.2em] text-lg"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 600,
            color: BRAND.parchment,
          }}
        >
          SUBASH UNIVERSITY
        </h1>

        {/* Bottom rules */}
        <div className="w-full flex flex-col gap-[3px] mt-3">
          <div className="w-full h-[0.5px]" style={{ backgroundColor: BRAND.gold, opacity: 0.6 }} />
          <div className="w-full h-[1.5px]" style={{ backgroundColor: BRAND.gold }} />
        </div>

        {subtitle && (
          <p
            className="mt-4 tracking-[0.25em] text-xs"
            style={{
              fontFamily: '"Space Mono", monospace',
              color: BRAND.parchmentDim,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// PANEL EYEBROW — used in all UI panels
// Implements the "Hall of Origins · About" eyebrow pattern
// ─────────────────────────────────────────────────────────────

interface PanelEyebrowProps {
  /** e.g. "Hall of Origins" */
  zone: string
  /** e.g. "About" */
  section: string
  /** Zone accent color from BrandColors */
  accentColor?: string
  className?: string
}

export function PanelEyebrow({
  zone,
  section,
  accentColor = BRAND.gold,
  className = '',
}: PanelEyebrowProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Zone dot */}
      <div
        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: accentColor }}
      />
      <p
        className="text-xs tracking-[0.22em] uppercase"
        style={{
          fontFamily: '"Space Mono", monospace',
          color: accentColor,
        }}
      >
        {zone}
      </p>
      <span style={{ color: accentColor, opacity: 0.4 }}>·</span>
      <p
        className="text-xs tracking-[0.22em] uppercase"
        style={{
          fontFamily: '"Space Mono", monospace',
          color: BRAND.parchmentDim,
        }}
      >
        {section}
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// PANEL HEADING — certified ruled heading for all panels
// ─────────────────────────────────────────────────────────────

interface PanelHeadingProps {
  title: string
  subtitle?: string
  accentColor?: string
  className?: string
}

export function PanelHeading({
  title,
  subtitle,
  accentColor = BRAND.gold,
  className = '',
}: PanelHeadingProps) {
  return (
    <div className={`flex flex-col gap-0 ${className}`}>
      {/* Rule above */}
      <div className="flex flex-col gap-[3px] mb-3">
        <div className="h-[1.5px] w-full" style={{ backgroundColor: accentColor }} />
        <div className="h-[0.5px] w-full" style={{ backgroundColor: accentColor, opacity: 0.5 }} />
      </div>

      <h2
        className="tracking-[0.08em] leading-tight"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
          fontWeight: 600,
          color: BRAND.parchment,
        }}
      >
        {title}
      </h2>

      {/* Rule below */}
      <div className="flex flex-col gap-[3px] mt-3">
        <div className="h-[0.5px] w-full" style={{ backgroundColor: accentColor, opacity: 0.5 }} />
        <div className="h-[1.5px] w-full" style={{ backgroundColor: accentColor }} />
      </div>

      {subtitle && (
        <p
          className="mt-3 tracking-wide text-sm font-light leading-relaxed"
          style={{
            fontFamily: '"Inter", system-ui, sans-serif',
            color: BRAND.parchmentDim,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────
// ZONE BADGE — small colored tag for zone identification
// ─────────────────────────────────────────────────────────────

interface ZoneBadgeProps {
  label: string
  accentColor: string
  className?: string
}

export function ZoneBadge({ label, accentColor, className = '' }: ZoneBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs tracking-widest uppercase ${className}`}
      style={{
        fontFamily: '"Space Mono", monospace',
        color: accentColor,
        backgroundColor: `${accentColor}18`,
        border: `1px solid ${accentColor}40`,
      }}
    >
      {label}
    </span>
  )
}

// ─────────────────────────────────────────────────────────────
// BRAND PANEL SHELL — the standard glassmorphism container
// used by all interaction panels
// ─────────────────────────────────────────────────────────────

interface BrandPanelProps {
  children: React.ReactNode
  width?: string
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}

export const BrandPanel = forwardRef<HTMLDivElement, BrandPanelProps>(function BrandPanel(
  { children, width = 'w-[480px]', className = '', style, onClick },
  ref
) {
  return (
    <div
      ref={ref}
      className={`${width} max-h-[85vh] overflow-y-auto
        rounded-2xl border
        backdrop-blur-xl
        shadow-[0_24px_80px_rgba(0,0,0,0.65),0_0_0_1px_rgba(196,160,82,0.08)]
        ${className}`}
      style={{
        backgroundColor: BRAND.glassFrost,
        borderColor: BRAND.border.gold,
        ...style
      }}
      onClick={onClick}
    >
      {children}
    </div>
  )
})

// ─────────────────────────────────────────────────────────────
// INTERACTION PROMPT — [E] INTERACT prompt used in HUD
// ─────────────────────────────────────────────────────────────

interface InteractionPromptBadgeProps {
  label?: string
  className?: string
}

export function InteractionPromptBadge({
  label = 'INTERACT',
  className = '',
}: InteractionPromptBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full
        border backdrop-blur-md ${className}`}
      style={{
        borderColor: BRAND.border.goldStrong,
        backgroundColor: `${BRAND.ink}CC`,
      }}
    >
      <kbd
        className="px-2 py-0.5 rounded text-xs font-bold"
        style={{
          fontFamily: '"Space Mono", monospace',
          color: BRAND.ink,
          backgroundColor: BRAND.gold,
          letterSpacing: '0.05em',
        }}
      >
        E
      </kbd>
      <span
        className="text-xs tracking-widest uppercase"
        style={{
          fontFamily: '"Space Mono", monospace',
          color: BRAND.parchmentMuted,
        }}
      >
        {label}
      </span>
    </div>
  )
}
