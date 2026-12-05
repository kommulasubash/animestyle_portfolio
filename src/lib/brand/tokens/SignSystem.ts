// ============================================================
// SUBASH UNIVERSITY — SIGN SYSTEM
// src/lib/brand/SignSystem.ts
//
// Defines the physical sign language of the campus:
//   - dimensions for each sign type
//   - material specifications
//   - mounting rules
//   - copy guidelines
//
// The 3D sign components (BuildingNameplate, DepartmentSign,
// WayfindingSystem) consume this data to stay consistent.
// ============================================================

import { BRAND, type BuildingZone } from './BrandColors'


// ─────────────────────────────────────────────────────────────
// 1. SIGN TYPES
// ─────────────────────────────────────────────────────────────

export type SignType =
  | 'campus_banner'       // large hanging banner on main arch
  | 'building_nameplate'  // mounted on building facade at ~3m height
  | 'department_sign'     // interior room identifier
  | 'wayfinding_totem'    // freestanding directional post
  | 'wayfinding_arrow'    // small directional arrow on walls
  | 'door_sign'           // small sign beside a door
  | 'plaque'              // floor-mounted or wall lore plaque
  | 'info_board'          // large interactive information board

// ─────────────────────────────────────────────────────────────
// 2. PHYSICAL SPECIFICATIONS
// World units (1 unit ≈ 1 meter in campus coordinates)
// ─────────────────────────────────────────────────────────────

export interface SignSpec {
  type: SignType
  /** Width in world units */
  width: number
  /** Height in world units */
  height: number
  /** Depth (extrusion) in world units */
  depth: number
  /** Default mounting height from ground to sign center */
  mountHeight: number
  /** Backlight glow intensity (0 = none) */
  backlight: number
  /** Primary text world unit size */
  primaryFontSize: number
  /** Secondary text world unit size */
  secondaryFontSize: number
  /** Frame border radius (0 = sharp corners) */
  borderRadius: number
}

export const SIGN_SPECS: Record<SignType, SignSpec> = {
  campus_banner: {
    type: 'campus_banner',
    width: 16,
    height: 3,
    depth: 0.08,
    mountHeight: 8,           // hangs from arch at 8m
    backlight: 0.6,
    primaryFontSize: 0.55,
    secondaryFontSize: 0.24,
    borderRadius: 0.05,
  },
  building_nameplate: {
    type: 'building_nameplate',
    width: 12,
    height: 2.2,
    depth: 0.12,
    mountHeight: 7.5,         // facade, above main door
    backlight: 0.4,
    primaryFontSize: 0.46,
    secondaryFontSize: 0.18,
    borderRadius: 0.04,
  },
  department_sign: {
    type: 'department_sign',
    width: 6,
    height: 1.4,
    depth: 0.08,
    mountHeight: 2.8,         // above interior door frame
    backlight: 0.3,
    primaryFontSize: 0.28,
    secondaryFontSize: 0.14,
    borderRadius: 0.03,
  },
  wayfinding_totem: {
    type: 'wayfinding_totem',
    width: 0.6,
    height: 2.2,              // the face panel (pole is separate)
    depth: 0.1,
    mountHeight: 1.8,         // center of face panel
    backlight: 0.5,
    primaryFontSize: 0.14,
    secondaryFontSize: 0.10,
    borderRadius: 0.02,
  },
  wayfinding_arrow: {
    type: 'wayfinding_arrow',
    width: 2.0,
    height: 0.45,
    depth: 0.06,
    mountHeight: 2.4,
    backlight: 0.35,
    primaryFontSize: 0.13,
    secondaryFontSize: 0.09,
    borderRadius: 0.02,
  },
  door_sign: {
    type: 'door_sign',
    width: 1.6,
    height: 0.5,
    depth: 0.06,
    mountHeight: 2.2,
    backlight: 0.2,
    primaryFontSize: 0.14,
    secondaryFontSize: 0.09,
    borderRadius: 0.02,
  },
  plaque: {
    type: 'plaque',
    width: 5,
    height: 0.6,
    depth: 0.06,
    mountHeight: 1.2,
    backlight: 0,
    primaryFontSize: 0.13,
    secondaryFontSize: 0.10,
    borderRadius: 0.01,
  },
  info_board: {
    type: 'info_board',
    width: 2.4,
    height: 3.2,
    depth: 0.12,
    mountHeight: 1.6,
    backlight: 0.5,
    primaryFontSize: 0.22,
    secondaryFontSize: 0.13,
    borderRadius: 0.04,
  },
}

// ─────────────────────────────────────────────────────────────
// 3. MATERIAL VARIANTS
// A sign can use one of these visual treatments
// ─────────────────────────────────────────────────────────────

export type SignMaterial =
  | 'brass_engraved'   // gold on dark mahogany — prestige (Origins, entrance)
  | 'dark_glass'       // parchment on obsidian — premium (Founder, Achievement)
  | 'concrete_etched'  // light on concrete — modern (AI Lab, paths)
  | 'warm_oxide'       // parchment on crimson-tinted dark — interior Origin rooms
  | 'neon_wire'        // tech neon on dark — AI Lab interior only

export interface SignMaterialSpec {
  /** Background color hex */
  background: string
  /** Primary text color */
  primaryText: string
  /** Secondary text / subtitle color */
  secondaryText: string
  /** Frame / border color */
  frame: string
  /** Rule line color (certificate rule) */
  rule: string
  /** Emissive glow color (for backlit variants) */
  emissive: string
  /** Three.js material roughness */
  roughness: number
  /** Three.js material metalness */
  metalness: number
}

export const SIGN_MATERIALS: Record<SignMaterial, SignMaterialSpec> = {
  brass_engraved: {
    background:    BRAND.inkRaised,
    primaryText:   BRAND.parchment,
    secondaryText: BRAND.parchmentDim,
    frame:         BRAND.mat.brass,
    rule:          BRAND.gold,
    emissive:      BRAND.gold,
    roughness:     0.35,
    metalness:     0.08,
  },
  dark_glass: {
    background:    BRAND.zoneFounderBase,
    primaryText:   BRAND.parchment,
    secondaryText: BRAND.parchmentMuted,
    frame:         BRAND.border.goldStrong,
    rule:          BRAND.gold,
    emissive:      BRAND.goldHighlight,
    roughness:     0.05,
    metalness:     0.15,
  },
  concrete_etched: {
    background:    '#3A3228',
    primaryText:   BRAND.parchment,
    secondaryText: BRAND.parchmentMuted,
    frame:         '#5A5048',
    rule:          BRAND.gold,
    emissive:      BRAND.gold,
    roughness:     0.85,
    metalness:     0.0,
  },
  warm_oxide: {
    background:    BRAND.zoneOriginsDeep,
    primaryText:   BRAND.parchment,
    secondaryText: BRAND.zoneOriginsLight,
    frame:         BRAND.zoneOrigins,
    rule:          BRAND.zoneOriginsLight,
    emissive:      BRAND.zoneOrigins,
    roughness:     0.6,
    metalness:     0.05,
  },
  neon_wire: {
    background:    '#050810',
    primaryText:   BRAND.zoneAILab,
    secondaryText: BRAND.zoneAILabMid,
    frame:         BRAND.zoneAILab,
    rule:          BRAND.zoneAILab,
    emissive:      BRAND.zoneAILab,
    roughness:     0.1,
    metalness:     0.2,
  },
}

// ─────────────────────────────────────────────────────────────
// 4. ZONE → DEFAULT MATERIAL MAPPING
// ─────────────────────────────────────────────────────────────

export const ZONE_DEFAULT_MATERIAL: Record<BuildingZone, SignMaterial> = {
  main_entrance:      'brass_engraved',
  hall_of_origins:    'brass_engraved',
  central_courtyard:  'concrete_etched',
  ai_lab:             'concrete_etched',
  innovation_center:  'concrete_etched',
  achievement_center: 'dark_glass',
  founder_institute:  'dark_glass',
}

// ─────────────────────────────────────────────────────────────
// 5. SIGN CONTENT DEFINITIONS
// All text content for every sign in the campus.
// Structured data — never hardcode in 3D components.
// ─────────────────────────────────────────────────────────────

export interface SignContent {
  id: string
  type: SignType
  zone: BuildingZone
  material: SignMaterial
  /** Primary heading text — what the sign says loudest */
  primary: string
  /** Optional secondary subtitle */
  secondary?: string
  /** Optional three-letter zone code shown in corner */
  code?: string
  /** World position [x, y, z] — y is ignored, spec mountHeight used */
  position: [number, number, number]
  /** Y rotation in radians */
  rotation: number
}

export const CAMPUS_SIGNS: SignContent[] = [

  // ── MAIN ENTRANCE ─────────────────────────────────────────
  {
    id: 'sign_arch_banner',
    type: 'campus_banner',
    zone: 'main_entrance',
    material: 'brass_engraved',
    primary: 'SUBASH UNIVERSITY',
    secondary: 'EST. 2022 · HYDERABAD, INDIA',
    position: [0, 0, 0],
    rotation: 0,
  },

  // ── HALL OF ORIGINS ───────────────────────────────────────
  {
    id: 'sign_hall_nameplate',
    type: 'building_nameplate',
    zone: 'hall_of_origins',
    material: 'brass_engraved',
    primary: 'HALL OF ORIGINS',
    secondary: 'Background · Education · Journey',
    code: 'HOO',
    position: [0, 0, 40],
    rotation: 0,
  },
  {
    id: 'sign_hall_dept_timeline',
    type: 'department_sign',
    zone: 'hall_of_origins',
    material: 'warm_oxide',
    primary: 'JOURNEY TIMELINE',
    secondary: 'Interactive exhibit',
    position: [0, 0, 48],
    rotation: 0,
  },
  {
    id: 'sign_hall_dept_education',
    type: 'department_sign',
    zone: 'hall_of_origins',
    material: 'warm_oxide',
    primary: 'EDUCATION',
    secondary: 'B.Tech CSE · GNITC',
    position: [8, 0, 52],
    rotation: -Math.PI * 0.5,
  },
  {
    id: 'sign_hall_dept_about',
    type: 'department_sign',
    zone: 'hall_of_origins',
    material: 'warm_oxide',
    primary: 'ABOUT',
    secondary: 'The creator behind the campus',
    position: [-8, 0, 52],
    rotation: Math.PI * 0.5,
  },

  // ── COURTYARD WAYFINDING ───────────────────────────────────
  {
    id: 'sign_court_totem_center',
    type: 'wayfinding_totem',
    zone: 'central_courtyard',
    material: 'concrete_etched',
    primary: 'CAMPUS MAP',
    secondary: 'You are at the Courtyard',
    position: [25, 0, 100],
    rotation: 0,
  },

  // ── AI RESEARCH LAB ───────────────────────────────────────
  {
    id: 'sign_ailab_nameplate',
    type: 'building_nameplate',
    zone: 'ai_lab',
    material: 'concrete_etched',
    primary: 'AI RESEARCH LABORATORY',
    secondary: 'Machine Learning · NLP · Systems',
    code: 'AIL',
    position: [-45, 0, 78],
    rotation: 0,
  },
  {
    id: 'sign_ailab_dept_neural',
    type: 'department_sign',
    zone: 'ai_lab',
    material: 'neon_wire',
    primary: 'NEURAL CORE',
    secondary: 'Active training environment',
    position: [-45, 0, 100],
    rotation: 0,
  },

  // ── INNOVATION CENTER ──────────────────────────────────────
  {
    id: 'sign_inno_nameplate',
    type: 'building_nameplate',
    zone: 'innovation_center',
    material: 'concrete_etched',
    primary: 'INNOVATION CENTER',
    secondary: 'Projects · Startups · Design',
    code: 'INC',
    position: [50, 0, 80],
    rotation: 0,
  },
  {
    id: 'sign_inno_dept_vision',
    type: 'department_sign',
    zone: 'innovation_center',
    material: 'concrete_etched',
    primary: 'VISION WALL',
    secondary: 'Portfolio gallery',
    position: [60, 0, 110],
    rotation: Math.PI,
  },

  // ── ACHIEVEMENT CENTER ────────────────────────────────────
  {
    id: 'sign_ach_nameplate',
    type: 'building_nameplate',
    zone: 'achievement_center',
    material: 'dark_glass',
    primary: 'ACHIEVEMENT CENTER',
    secondary: 'Certifications · Awards · Milestones',
    code: 'ACH',
    position: [0, 0, 150],
    rotation: 0,
  },

  // ── FOUNDER INSTITUTE ─────────────────────────────────────
  {
    id: 'sign_founder_nameplate',
    type: 'building_nameplate',
    zone: 'founder_institute',
    material: 'dark_glass',
    primary: 'FOUNDER INSTITUTE',
    secondary: 'Vision · Contact · The Horizon',
    code: 'FDR',
    position: [0, 0, 200],
    rotation: 0,
  },
]

// ─────────────────────────────────────────────────────────────
// 6. WAYFINDING DIRECTIONS
// Each entry is one arrow pointing toward a destination
// ─────────────────────────────────────────────────────────────

export type WayfindingDirection = 'N' | 'S' | 'E' | 'W' | 'NE' | 'NW' | 'SE' | 'SW' | 'UP' | 'DOWN'

export interface WayfindingArrow {
  id: string
  /** Where this arrow sign is physically placed */
  position: [number, number, number]
  rotation: number
  /** Which direction the arrow points */
  direction: WayfindingDirection
  /** What destination this arrow leads to */
  destination: BuildingZone
  /** Distance label (e.g. "35m") */
  distance?: string
}

export const WAYFINDING_ARROWS: WayfindingArrow[] = [
  // From Hall of Origins north exit — toward Courtyard
  {
    id: 'wf_hall_to_court',
    position: [0, 0, 72],
    rotation: 0,
    direction: 'N',
    destination: 'central_courtyard',
    distance: '30m',
  },
  // From Courtyard — west toward AI Lab
  {
    id: 'wf_court_to_ailab',
    position: [-5, 0, 100],
    rotation: -Math.PI * 0.5,
    direction: 'W',
    destination: 'ai_lab',
    distance: '35m',
  },
  // From Courtyard — east toward Innovation
  {
    id: 'wf_court_to_inno',
    position: [5, 0, 100],
    rotation: Math.PI * 0.5,
    direction: 'E',
    destination: 'innovation_center',
    distance: '35m',
  },
  // From Courtyard — north toward Achievement / Founder
  {
    id: 'wf_court_to_ach',
    position: [0, 0, 120],
    rotation: 0,
    direction: 'N',
    destination: 'achievement_center',
    distance: '50m',
  },
  // From Achievement — north toward Founder
  {
    id: 'wf_ach_to_founder',
    position: [0, 0, 165],
    rotation: 0,
    direction: 'N',
    destination: 'founder_institute',
    distance: '40m',
  },
  // Return: from Courtyard south back to Hall
  {
    id: 'wf_court_to_hall',
    position: [0, 0, 80],
    rotation: Math.PI,
    direction: 'S',
    destination: 'hall_of_origins',
    distance: '40m',
  },
]
