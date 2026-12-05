// ============================================================
// SUBASH UNIVERSITY — PERFORMANCE TYPES
// src/game/performance/types.ts
//
// Central type definitions for the runtime adaptive rendering
// system. Used by the QualityManager, PerformanceMonitor, and
// the per-system subscribers (NPC, trees, shadows, …).
// ============================================================

/** Discrete quality levels. The system stays deliberately small. */
export type QualityLevel = 'ULTRA' | 'HIGH' | 'MEDIUM' | 'LOW';

/** Coarse distance bands for LOD/streaming decisions. */
export type DistanceBand = 'NEAR' | 'MID' | 'FAR' | 'CULLED';

/** Aggregated performance snapshot, refreshed once per ~250ms. */
export interface PerformanceSnapshot {
  /** Smoothed FPS over the sampling window. */
  fps: number;
  /** Average frame time in ms. */
  frameTimeMs: number;
  /** 95th percentile frame time in ms (jitter detector). */
  p95FrameTimeMs: number;
  /** Total draw calls in the most recent frame. */
  drawCalls: number;
  /** Total triangles rendered in the most recent frame. */
  triangles: number;
  /** Number of THREE.Geometry / BufferGeometry currently instantiated. */
  geometries: number;
  /** Number of THREE.Texture objects currently instantiated. */
  textures: number;
  /** Estimated texture memory in MB (rough). */
  textureMemoryMB: number;
  /** Number of active AnimationMixer instances. */
  activeAnimations: number;
  /** Number of objects currently visible. */
  visibleObjects: number;
  /** Number of objects currently frustum culled. */
  culledObjects: number;
  /** Active Rapier rigid bodies. */
  physicsBodies: number;
  /** Active light sources (excluding ambient/hemi). */
  lights: number;
  /** Number of dynamic shadow maps currently active. */
  shadowMaps: number;
  /** Current renderer pixel ratio. */
  pixelRatio: number;
  /** Current resolved quality level. */
  qualityLevel: QualityLevel;
  /** CPU-bound or GPU-bound classification, computed each sampling window. */
  bottleneck: 'CPU' | 'GPU' | 'BALANCED' | 'UNKNOWN';
  /** Sample window duration in ms. */
  sampleWindowMs: number;
}

/** Per-system configuration that flows out of the QualityManager. */
export interface SystemBudget {
  quality: QualityLevel;
  /** Multiplier applied to renderer.setPixelRatio (0.5 → 1.0). */
  pixelRatioScale: number;
  /** Maximum draw calls we allow before clamping. Soft target. */
  drawCallTarget: number;
  /** Shadow map resolution multiplier (1 = full 1024, 0.5 = 512). */
  shadowResolutionScale: number;
  /** Cap on active real-time shadow casters. */
  maxShadowCasters: number;
  /** Whether ContactShadows and similar expensive effects are enabled. */
  useContactShadows: boolean;
  /** Whether postprocessing (DoF) is enabled. */
  usePostprocessing: boolean;
  /** Cap on trees in the far band before they switch to billboards. */
  maxFarTrees: number;
  /** Whether trees use procedural shader wind (off in lower quality). */
  enableTreeWind: boolean;
  /** Update frequencies in Hz for NPCs at each band. */
  npcUpdateHz: { NEAR: number; MID: number; FAR: number };
  /** Whether particle systems run full simulation. */
  particleQuality: 'FULL' | 'REDUCED' | 'MINIMAL';
  /** Active interior streaming radius. */
  interiorStreamRadius: number;
  /** Whether ambient particle (cherry blossom) updates can run. */
  enableAmbientParticles: boolean;
}
