// ============================================================
// SUBASH UNIVERSITY — BRAND COLORS
// src/lib/brand/BrandColors.ts
//
// Single source of truth for every color used across:
//   - 3D world-space materials (Three.js hex strings)
//   - DOM UI panels (CSS custom properties)
//   - TailwindCSS config (via the exported TOKEN map)
//   - Campus signs and nameplates
//
// Architecture: values are plain hex strings so they work
// in both Three.js (new THREE.Color(hex)) and CSS.
// Never hardcode a color anywhere in the codebase.
// Always import from here.
// ============================================================

// ─────────────────────────────────────────────────────────────
// 1. PRIMITIVE PALETTE
// The raw color values before semantic assignment.
// These should not be used directly in components.
// ─────────────────────────────────────────────────────────────

const PRIMITIVE = {
  // Warms
  inkDeep:        '#1A0F06',   // warm near-black — the campus soul
  inkMid:         '#2E1A0E',   // raised-from-black mahogany
  inkLight:       '#4A2D1A',   // mid brown for secondary surfaces

  parchmentDark:  '#C4A882',   // aged vellum shadow
  parchmentMid:   '#E8D5B7',   // warm academic paper
  parchmentLight: '#F2E4D0',   // light cream — primary light surface
  parchmentGhost: '#FAF4EC',   // near-white with warmth

  goldDeep:       '#8A6A1E',   // shadowed gold
  goldMid:        '#C4A052',   // institutional gold — campus accent
  goldBright:     '#F0C860',   // highlight gold
  goldGhost:      '#F0C86014', // translucent gold tint

  // Crimson zone (Hall of Origins, south campus — foundational)
  crimsonDeep:    '#5A1A0F',
  crimsonMid:     '#8A3324',   // hall of origins zone color
  crimsonLight:   '#C45A40',
  crimsonGhost:   '#8A332415', // translucent crimson

  // Teal zone (AI Lab, north campus — future)
  tealDeep:       '#004A52',
  tealMid:        '#007A8A',
  tealBright:     '#00BFCC',   // neural core / AI accent
  tealGhost:      '#00BFCC14', // translucent teal

  // Innovation zone (Innovation Center, east — projects)
  orangeDeep:     '#8A3D00',
  orangeMid:      '#C45A00',
  orangeBright:   '#FF7A2A',   // innovation center accent
  orangeGhost:    '#FF7A2A12',

  // Achievement zone (Achievement Center — gallery white)
  marbleWhite:    '#F8F4EE',
  marbleVein:     '#DDD0BB',
  marbleFloor:    '#EDE5D8',

  // Founder zone (penthouse — premium black)
  obsidian:       '#0A0604',
  obsidianRaised: '#140C06',

  // UI neutrals
  glassLight:     'rgba(242, 228, 208, 0.06)',
  glassMid:       'rgba(242, 228, 208, 0.10)',
  glassDark:      'rgba(26, 15, 6, 0.80)',
  glassFrost:     'rgba(26, 15, 6, 0.92)',

  // Semantic
  success:        '#4A9A6A',
  successGhost:   '#4A9A6A18',
  warning:        '#C4A052',
  error:          '#C44A3A',
  errorGhost:     '#C44A3A15',
} as const

// ─────────────────────────────────────────────────────────────
// 2. SEMANTIC TOKENS
// What colors *mean* in context. Use these in components.
// ─────────────────────────────────────────────────────────────

export const BRAND = {

  // ── CAMPUS-WIDE ─────────────────────────────────────────

  /** Primary brand accent — gold on every campus sign and panel header */
  gold:               PRIMITIVE.goldMid,
  goldDim:            PRIMITIVE.goldDeep,
  goldHighlight:      PRIMITIVE.goldBright,
  goldSurface:        PRIMITIVE.goldGhost,

  /** Primary background for dark panels, overlays, interiors */
  ink:                PRIMITIVE.inkDeep,
  inkRaised:          PRIMITIVE.inkMid,
  inkElevated:        PRIMITIVE.inkLight,

  /** Light text and surface (used on dark backgrounds) */
  parchment:          PRIMITIVE.parchmentLight,
  parchmentMuted:     PRIMITIVE.parchmentMid,
  parchmentDim:       PRIMITIVE.parchmentDark,
  parchmentSurface:   PRIMITIVE.parchmentGhost,

  // ── ZONE ACCENTS ──────────────────────────────────────────
  // Each zone has one accent color. Used on:
  //   - zone building nameplate underline
  //   - interaction panel eyebrow
  //   - wayfinding directional arrow

  /** Hall of Origins — south campus, foundational */
  zoneOrigins:        PRIMITIVE.crimsonMid,
  zoneOriginsDeep:    PRIMITIVE.crimsonDeep,
  zoneOriginsLight:   PRIMITIVE.crimsonLight,
  zoneOriginsSurface: PRIMITIVE.crimsonGhost,

  /** AI Research Lab — west campus, technical */
  zoneAILab:          PRIMITIVE.tealBright,
  zoneAILabDeep:      PRIMITIVE.tealDeep,
  zoneAILabMid:       PRIMITIVE.tealMid,
  zoneAILabSurface:   PRIMITIVE.tealGhost,

  /** Innovation Center — east campus, creative */
  zoneInnovation:     PRIMITIVE.orangeBright,
  zoneInnovationDeep: PRIMITIVE.orangeDeep,
  zoneInnovationMid:  PRIMITIVE.orangeMid,
  zoneInnovationSurface: PRIMITIVE.orangeGhost,

  /** Achievement Center — marble gallery */
  zoneAchievement:    PRIMITIVE.goldMid,
  zoneAchievementBase: PRIMITIVE.marbleWhite,
  zoneAchievementFloor: PRIMITIVE.marbleFloor,

  /** Founder Institute — north campus, premium */
  zoneFounder:        PRIMITIVE.goldBright,
  zoneFounderBase:    PRIMITIVE.obsidian,
  zoneFounderRaised:  PRIMITIVE.obsidianRaised,

  // ── GLASS SURFACES ────────────────────────────────────────
  /** For glassmorphism panels and HUD overlays */
  glassLight:         PRIMITIVE.glassLight,
  glassMid:           PRIMITIVE.glassMid,
  glassDark:          PRIMITIVE.glassDark,
  glassFrost:         PRIMITIVE.glassFrost,

  // ── 3D WORLD MATERIALS ────────────────────────────────────
  /** Three.js MeshStandardMaterial color values */
  mat: {
    brick:            '#7B3F2A',
    brickMortar:      '#C4A882',
    stoneTrim:        '#C4A882',
    mahogany:         '#3B1F14',
    mahoganyDark:     '#2A1208',
    brass:            '#B5A642',
    brassDark:        '#8A7A28',
    wroughtIron:      '#1A1A1A',
    warmGlass:        '#C4D8E0',
    marbleWhite:      PRIMITIVE.marbleWhite,
    concreteLight:    '#D4C8B8',
    concreteDark:     '#8A7A68',
    neonCyan:         '#00BFCC',
    neonPurple:       '#8A00CC',
    goldLeaf:         '#C4A052',
    signBackground:   '#1A0F06',
    signLetters:      '#F2E4D0',
  },

  // ── LIGHT ─────────────────────────────────────────────────
  light: {
    sunriseWarm:      '#FFD28A',
    midday:           '#FFF5E0',
    twilight:         '#FF8C42',
    lampIncandescent: '#FFE5A0',
    lampGreen:        '#CCFF99',
    neonCyan:         '#00FFEE',
    neonPurple:       '#BB44FF',
    moonCool:         '#C8D8F0',
  },

  // ── UI STATE ──────────────────────────────────────────────
  state: {
    interactive:      PRIMITIVE.goldMid,
    interactiveHover: PRIMITIVE.goldBright,
    visited:          PRIMITIVE.success,
    visitedSurface:   PRIMITIVE.successGhost,
    disabled:         PRIMITIVE.parchmentDark,
    error:            PRIMITIVE.error,
    errorSurface:     PRIMITIVE.errorGhost,
  },

  // ── BORDER ────────────────────────────────────────────────
  border: {
    gold:             `${PRIMITIVE.goldMid}4D`,   // 30% opacity
    goldStrong:       `${PRIMITIVE.goldMid}80`,   // 50% opacity
    goldSubtle:       `${PRIMITIVE.goldMid}26`,   // 15% opacity
    parchment:        `${PRIMITIVE.parchmentMid}20`,
    parchmentSubtle:  `${PRIMITIVE.parchmentMid}12`,
    ink:              `${PRIMITIVE.inkLight}60`,
  },

} as const

// ─────────────────────────────────────────────────────────────
// 3. ZONE COLOR MAP
// Quick lookup: building ID → zone accent color
// ─────────────────────────────────────────────────────────────

export type BuildingZone =
  | 'main_entrance'
  | 'hall_of_origins'
  | 'central_courtyard'
  | 'ai_lab'
  | 'innovation_center'
  | 'achievement_center'
  | 'founder_institute'

export const ZONE_COLORS: Record<BuildingZone, {
  accent: string
  accentDeep: string
  accentSurface: string
  /** The label shown on wayfinding signs */
  label: string
  /** Short 2–3 letter code for wayfinding arrows */
  code: string
}> = {
  main_entrance: {
    accent:        BRAND.gold,
    accentDeep:    BRAND.goldDim,
    accentSurface: BRAND.goldSurface,
    label:         'Main Entrance',
    code:          'ENT',
  },
  hall_of_origins: {
    accent:        BRAND.zoneOrigins,
    accentDeep:    BRAND.zoneOriginsDeep,
    accentSurface: BRAND.zoneOriginsSurface,
    label:         'Hall of Origins',
    code:          'HOO',
  },
  central_courtyard: {
    accent:        BRAND.gold,
    accentDeep:    BRAND.goldDim,
    accentSurface: BRAND.goldSurface,
    label:         'Central Courtyard',
    code:          'CTY',
  },
  ai_lab: {
    accent:        BRAND.zoneAILab,
    accentDeep:    BRAND.zoneAILabDeep,
    accentSurface: BRAND.zoneAILabSurface,
    label:         'AI Research Laboratory',
    code:          'AIL',
  },
  innovation_center: {
    accent:        BRAND.zoneInnovation,
    accentDeep:    BRAND.zoneInnovationDeep,
    accentSurface: BRAND.zoneInnovationSurface,
    label:         'Innovation Center',
    code:          'INC',
  },
  achievement_center: {
    accent:        BRAND.zoneAchievement,
    accentDeep:    BRAND.goldDim,
    accentSurface: BRAND.goldSurface,
    label:         'Achievement Center',
    code:          'ACH',
  },
  founder_institute: {
    accent:        BRAND.zoneFounder,
    accentDeep:    BRAND.goldDim,
    accentSurface: BRAND.goldSurface,
    label:         'Founder Institute',
    code:          'FDR',
  },
}

// ─────────────────────────────────────────────────────────────
// 4. CSS CUSTOM PROPERTIES
// Call injectBrandCSS() once in the root layout.
// All panels and UI components can then use var(--su-*)
// ─────────────────────────────────────────────────────────────

export function injectBrandCSS(): string {
  return `
    :root {
      /* Campus-wide */
      --su-gold:               ${BRAND.gold};
      --su-gold-dim:           ${BRAND.goldDim};
      --su-gold-highlight:     ${BRAND.goldHighlight};
      --su-gold-surface:       ${BRAND.goldSurface};
      --su-ink:                ${BRAND.ink};
      --su-ink-raised:         ${BRAND.inkRaised};
      --su-ink-elevated:       ${BRAND.inkElevated};
      --su-parchment:          ${BRAND.parchment};
      --su-parchment-muted:    ${BRAND.parchmentMuted};
      --su-parchment-dim:      ${BRAND.parchmentDim};
      --su-parchment-surface:  ${BRAND.parchmentSurface};

      /* Zone accents */
      --su-zone-origins:       ${BRAND.zoneOrigins};
      --su-zone-ai-lab:        ${BRAND.zoneAILab};
      --su-zone-innovation:    ${BRAND.zoneInnovation};
      --su-zone-achievement:   ${BRAND.zoneAchievement};
      --su-zone-founder:       ${BRAND.zoneFounder};

      /* Glass */
      --su-glass-light:        ${BRAND.glassLight};
      --su-glass-mid:          ${BRAND.glassMid};
      --su-glass-dark:         ${BRAND.glassDark};
      --su-glass-frost:        ${BRAND.glassFrost};

      /* Borders */
      --su-border-gold:        ${BRAND.border.gold};
      --su-border-gold-strong: ${BRAND.border.goldStrong};
      --su-border-subtle:      ${BRAND.border.goldSubtle};

      /* State */
      --su-visited:            ${BRAND.state.visited};
      --su-error:              ${BRAND.state.error};
    }
  `
}

// ─────────────────────────────────────────────────────────────
// 5. TAILWIND EXTENSION CONFIG
// Paste into tailwind.config.ts under theme.extend.colors
// ─────────────────────────────────────────────────────────────

export const TAILWIND_BRAND_COLORS = {
  'su-gold':            BRAND.gold,
  'su-gold-dim':        BRAND.goldDim,
  'su-gold-hi':         BRAND.goldHighlight,
  'su-ink':             BRAND.ink,
  'su-ink-raised':      BRAND.inkRaised,
  'su-parchment':       BRAND.parchment,
  'su-parchment-muted': BRAND.parchmentMuted,
  'su-parchment-dim':   BRAND.parchmentDim,
  'su-origins':         BRAND.zoneOrigins,
  'su-ailab':           BRAND.zoneAILab,
  'su-innovation':      BRAND.zoneInnovation,
  'su-achievement':     BRAND.zoneAchievement,
  'su-founder':         BRAND.zoneFounder,
  'su-visited':         BRAND.state.visited,
  'su-error':           BRAND.state.error,
} as const
