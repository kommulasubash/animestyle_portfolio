// ============================================================
// SUBASH UNIVERSITY — TYPOGRAPHY SYSTEM
// src/lib/brand/Typography.ts
//
// Three-typeface system:
//   DISPLAY  — Cormorant Garamond  (prestige, restraint, seals)
//   BODY     — Inter               (clarity, legibility, UI)
//   MONO     — Space Mono          (code, data, wayfinding codes)
//
// The signature detail: every heading uses the "certificate rule"
// — a pair of hairline rules above and below the text.
// This appears identically on 3D signs (Three.js) and DOM panels.
//
// Scale: classical proportional system (not modular scale).
// Named sizes rather than px values — context determines render unit.
// ============================================================

// ─────────────────────────────────────────────────────────────
// 1. FONT FAMILIES
// ─────────────────────────────────────────────────────────────

export const FONTS = {
  display: '"Cormorant Garamond", "Cormorant", Georgia, serif',
  body:    '"Inter", system-ui, -apple-system, sans-serif',
  mono:    '"Space Mono", "Fira Mono", "Courier New", monospace',
} as const

/** Font file paths — loaded via next/font or @font-face */
export const FONT_PATHS = {
  displayRegular:     '/fonts/CormorantGaramond-Regular.woff2',
  displayMedium:      '/fonts/CormorantGaramond-Medium.woff2',
  displaySemiBold:    '/fonts/CormorantGaramond-SemiBold.woff2',
  displayBold:        '/fonts/CormorantGaramond-Bold.woff2',
  displayItalic:      '/fonts/CormorantGaramond-Italic.woff2',
  displayBoldItalic:  '/fonts/CormorantGaramond-BoldItalic.woff2',
  bodyRegular:        '/fonts/Inter-Regular.woff2',
  bodyMedium:         '/fonts/Inter-Medium.woff2',
  bodySemiBold:       '/fonts/Inter-SemiBold.woff2',
  monoRegular:        '/fonts/SpaceMono-Regular.woff2',
  monoBold:           '/fonts/SpaceMono-Bold.woff2',
} as const

// ─────────────────────────────────────────────────────────────
// 2. SCALE
// Named steps — each has a px value for DOM and a unit value
// for 3D (Three.js Text fontSize, where 1 unit ≈ 1 world meter)
// ─────────────────────────────────────────────────────────────

export const TYPE_SCALE = {
  //              DOM (px)   3D (world units)
  '2xs':   { px: 10,   wu: 0.08  },
  'xs':    { px: 12,   wu: 0.10  },
  'sm':    { px: 14,   wu: 0.12  },
  'base':  { px: 16,   wu: 0.14  },
  'md':    { px: 18,   wu: 0.16  },
  'lg':    { px: 22,   wu: 0.22  },
  'xl':    { px: 28,   wu: 0.28  },
  '2xl':   { px: 36,   wu: 0.36  },
  '3xl':   { px: 48,   wu: 0.48  },
  '4xl':   { px: 60,   wu: 0.60  },
  '5xl':   { px: 80,   wu: 0.80  },
  /** Campus sign primary label — large and clear at 10m viewing */
  'sign':  { px: 52,   wu: 0.55  },
  /** Campus sign secondary label */
  'sign-sm': { px: 28, wu: 0.28  },
  /** Nameplate — mounted close, read at 2m */
  'plate': { px: 32,   wu: 0.32  },
} as const

export type TypeSize = keyof typeof TYPE_SCALE

// ─────────────────────────────────────────────────────────────
// 3. WEIGHTS
// ─────────────────────────────────────────────────────────────

export const WEIGHTS = {
  light:    300,
  regular:  400,
  medium:   500,
  semibold: 600,
  bold:     700,
} as const

// ─────────────────────────────────────────────────────────────
// 4. TRACKING (letter-spacing)
// Named values matching the campus aesthetic
// ─────────────────────────────────────────────────────────────

export const TRACKING = {
  /** Body text — default */
  normal:   '0em',
  /** Headings — slight breathing room */
  wide:     '0.04em',
  /** Sign labels, eyebrows — monospaced feel */
  wider:    '0.10em',
  /** All-caps badges and codes */
  widest:   '0.20em',
  /** Super-wide for large display text */
  ultra:    '0.30em',
} as const

// ─────────────────────────────────────────────────────────────
// 5. LINE HEIGHT
// ─────────────────────────────────────────────────────────────

export const LEADING = {
  tight:   1.1,
  snug:    1.25,
  normal:  1.5,
  relaxed: 1.7,
  loose:   2.0,
} as const

// ─────────────────────────────────────────────────────────────
// 6. TEXT ROLES
// Semantic bundles — use these in components, not raw values.
// ─────────────────────────────────────────────────────────────

export interface TextStyle {
  fontFamily:    string
  fontSize:      TypeSize
  fontWeight:    number
  letterSpacing: string
  lineHeight:    number
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none'
  fontStyle?:    'italic' | 'normal'
}

export const TEXT_STYLES: Record<string, TextStyle> = {

  // ── DISPLAY (Cormorant — used sparingly) ─────────────────

  /** Campus name, building hero titles */
  displayHero: {
    fontFamily:    FONTS.display,
    fontSize:      '5xl',
    fontWeight:    WEIGHTS.semibold,
    letterSpacing: TRACKING.wide,
    lineHeight:    LEADING.tight,
  },

  /** Panel headings, large section titles */
  displayH1: {
    fontFamily:    FONTS.display,
    fontSize:      '3xl',
    fontWeight:    WEIGHTS.semibold,
    letterSpacing: TRACKING.wide,
    lineHeight:    LEADING.tight,
  },

  displayH2: {
    fontFamily:    FONTS.display,
    fontSize:      '2xl',
    fontWeight:    WEIGHTS.medium,
    letterSpacing: TRACKING.wide,
    lineHeight:    LEADING.snug,
  },

  displayH3: {
    fontFamily:    FONTS.display,
    fontSize:      'xl',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.wide,
    lineHeight:    LEADING.snug,
  },

  /** Pull quotes and philosophy lines */
  displayQuote: {
    fontFamily:    FONTS.display,
    fontSize:      'lg',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.normal,
    lineHeight:    LEADING.relaxed,
    fontStyle:     'italic',
  },

  // ── BODY (Inter — workhorse) ──────────────────────────────

  bodyLarge: {
    fontFamily:    FONTS.body,
    fontSize:      'md',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.normal,
    lineHeight:    LEADING.relaxed,
  },

  bodyBase: {
    fontFamily:    FONTS.body,
    fontSize:      'base',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.normal,
    lineHeight:    LEADING.normal,
  },

  bodySmall: {
    fontFamily:    FONTS.body,
    fontSize:      'sm',
    fontWeight:    WEIGHTS.light,
    letterSpacing: TRACKING.normal,
    lineHeight:    LEADING.normal,
  },

  /** UI labels and metadata */
  label: {
    fontFamily:    FONTS.body,
    fontSize:      'xs',
    fontWeight:    WEIGHTS.medium,
    letterSpacing: TRACKING.wider,
    lineHeight:    LEADING.tight,
    textTransform: 'uppercase',
  },

  // ── MONO (Space Mono — codes, data, wayfinding) ───────────

  /** Panel eyebrows: "Hall of Origins · About" */
  eyebrow: {
    fontFamily:    FONTS.mono,
    fontSize:      'xs',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.widest,
    lineHeight:    LEADING.tight,
    textTransform: 'uppercase',
  },

  /** Sign codes: "HOO", "AIL" */
  zoneCode: {
    fontFamily:    FONTS.mono,
    fontSize:      'sm',
    fontWeight:    WEIGHTS.bold,
    letterSpacing: TRACKING.widest,
    lineHeight:    LEADING.tight,
    textTransform: 'uppercase',
  },

  /** Interaction prompts: "[E] OPEN" */
  prompt: {
    fontFamily:    FONTS.mono,
    fontSize:      'xs',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.wider,
    lineHeight:    LEADING.tight,
    textTransform: 'uppercase',
  },

  // ── SIGN SYSTEM (3D world) ────────────────────────────────

  /** Primary building name on 3D nameplate */
  signPrimary: {
    fontFamily:    FONTS.display,
    fontSize:      'sign',
    fontWeight:    WEIGHTS.semibold,
    letterSpacing: TRACKING.wider,
    lineHeight:    LEADING.tight,
    textTransform: 'uppercase',
  },

  /** Secondary subtitle on 3D sign */
  signSecondary: {
    fontFamily:    FONTS.mono,
    fontSize:      'sign-sm',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.widest,
    lineHeight:    LEADING.snug,
    textTransform: 'uppercase',
  },

  /** Wayfinding directional text */
  wayfinding: {
    fontFamily:    FONTS.mono,
    fontSize:      'sm',
    fontWeight:    WEIGHTS.regular,
    letterSpacing: TRACKING.wider,
    lineHeight:    LEADING.snug,
    textTransform: 'uppercase',
  },
} as const

// ─────────────────────────────────────────────────────────────
// 7. CERTIFICATE RULE SYSTEM
// The signature detail. A pair of hairline rules framing a title.
// Used identically in DOM (CSS) and 3D (SVG texture baked onto mesh).
// ─────────────────────────────────────────────────────────────

export const CERTIFICATE_RULE = {
  /** Thickness of the outer rule */
  outerWidth: 1.5,     // px in DOM, 0.003 world units in 3D
  /** Thickness of the inner rule (thinner) */
  innerWidth: 0.5,     // px in DOM, 0.001 world units in 3D
  /** Gap between outer and inner rule */
  gap: 3,              // px in DOM, 0.006 wu in 3D
  /** Gap between inner rule and text */
  textGap: 8,          // px in DOM, 0.016 wu in 3D
  /** Total vertical space consumed by one rule pair (top or bottom) */
  totalHeight: 16,     // px in DOM, 0.032 wu in 3D
} as const

/**
 * Returns a CSS string for the certificate rule as a
 * border-image or box-shadow, for use in DOM panels.
 *
 * Usage:
 *   <h2 style={certificateRuleCSS(BRAND.gold)}>Hall of Origins</h2>
 */
export function certificateRuleCSS(color: string): React.CSSProperties {
  return {
    borderTop: `${CERTIFICATE_RULE.outerWidth}px solid ${color}`,
    borderBottom: `${CERTIFICATE_RULE.outerWidth}px solid ${color}`,
    paddingTop: `${CERTIFICATE_RULE.textGap + CERTIFICATE_RULE.gap + CERTIFICATE_RULE.innerWidth}px`,
    paddingBottom: `${CERTIFICATE_RULE.textGap + CERTIFICATE_RULE.gap + CERTIFICATE_RULE.innerWidth}px`,
    position: 'relative' as const,
  }
}

/**
 * Returns className string for TailwindCSS certificate rule usage.
 * Requires the border colors to be present in the Tailwind config.
 */
export function certificateRuleClass(colorClass: string): string {
  return `border-t border-b ${colorClass} pt-3 pb-3`
}

// ─────────────────────────────────────────────────────────────
// 8. GOOGLE FONTS IMPORT STRING
// Paste into <head> or use next/font
// ─────────────────────────────────────────────────────────────

export const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap'

// ─────────────────────────────────────────────────────────────
// 9. THREE.JS FONT PATHS
// For use with Drei's <Text> component (troika-three-text)
// ─────────────────────────────────────────────────────────────

export const THREE_FONTS = {
  display:     undefined, // '/fonts/CormorantGaramond-SemiBold.woff',
  displayBold: undefined, // '/fonts/CormorantGaramond-Bold.woff',
  body:        undefined, // '/fonts/Inter-Regular.woff',
  bodyMedium:  undefined, // '/fonts/Inter-Medium.woff',
  mono:        undefined, // '/fonts/SpaceMono-Regular.woff',
  monoBold:    undefined, // '/fonts/SpaceMono-Bold.woff',
} as const
