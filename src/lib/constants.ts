// Camera constants
export const CAMERA_CONFIG = {
  OFFSET: { x: 0, y: 2.5, z: 6 },
  DAMPING: 0.08,
  LOOK_AHEAD_Y: 1.5,
  MIN_ZOOM: 3,
  MAX_ZOOM: 12,
  DEFAULT_FOV: 50,
} as const

// Player constants
export const PLAYER_CONFIG = {
  HEIGHT: 1.8,
  SPEED: 5,
  RUN_MULTIPLIER: 1.8,
  JUMP_FORCE: 5,
  COLLIDER_RADIUS: 0.3,
  COLLIDER_HEIGHT: 1,
} as const

// Interaction constants
export const INTERACTION_CONFIG = {
  TRIGGER_RADIUS: 3,
  PROMPT_FADE_DELAY: 200,
  PROMPT_DISPLAY_DURATION: 2000,
} as const

// Animation timing
export const ANIMATION_TIMING = {
  INSTANT: 100,
  FAST: 150,
  NORMAL: 250,
  SLOW: 350,
  DRAMATIC: 500,
  CINEMATIC: 800,
  EPIC: 1200,
} as const

// Easing presets (for GSAP)
export const EASING = {
  SMOOTH: 'power2.inOut',
  ENTER: 'power2.out',
  EXIT: 'power2.in',
  SPRING: 'back.out(1.4)',
  BOUNCE: 'elastic.out(1, 0.3)',
} as const

// Campus dimensions
export const CAMPUS_CONFIG = {
  GROUND_SIZE: 200,
  PATHWAY_WIDTH: 8,
  BUILDING_SPACING: 25,
  GATE_POSITION: [0, 0, 30] as [number, number, number],
  COURTYARD_CENTER: [0, 0, 0] as [number, number, number],
} as const

// Lighting presets
export const LIGHTING_CONFIG = {
  AMBIENT_INTENSITY: 0.4,
  DIRECTIONAL_INTENSITY: 1.2,
  SHADOW_MAP_SIZE: 2048,
  CONTACT_SHADOW_OPACITY: 0.6,
} as const

// Colors
export const COLORS = {
  PRIMARY: '#0a0f1a',
  SECONDARY: '#151c2c',
  ACCENT_CYAN: '#00d4ff',
  ACCENT_GOLD: '#ffd60a',
  TEXT_PRIMARY: '#f1f5f9',
  TEXT_SECONDARY: '#94a3b8',
  GLASS: 'rgba(15, 23, 42, 0.85)',
  GLASS_BORDER: 'rgba(255, 255, 255, 0.08)',
} as const
