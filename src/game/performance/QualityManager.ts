// ============================================================
// SUBASH UNIVERSITY — QUALITY MANAGER
// src/game/performance/QualityManager.ts
//
// Runtime quality controller. Holds a single source of truth for
// the active quality level and the per-system budgets derived
// from it. The level is updated by the AdaptiveQualityController
// based on smoothed frame time, with hysteresis to prevent
// oscillation.
// ============================================================

import { QualityLevel, SystemBudget } from './types';

interface LevelProfile {
  level: QualityLevel;
  pixelRatioScale: number;
  drawCallTarget: number;
  shadowResolutionScale: number;
  maxShadowCasters: number;
  useContactShadows: boolean;
  usePostprocessing: boolean;
  maxFarTrees: number;
  enableTreeWind: boolean;
  npcUpdateHz: { NEAR: number; MID: number; FAR: number };
  particleQuality: 'FULL' | 'REDUCED' | 'MINIMAL';
  interiorStreamRadius: number;
  enableAmbientParticles: boolean;
}

// Pre-baked level profiles. The system never invents a new
// level at runtime; we only step through these.
const PROFILES: Record<QualityLevel, LevelProfile> = {
  ULTRA: {
    level: 'ULTRA',
    pixelRatioScale: 1.0,
    drawCallTarget: 400,
    shadowResolutionScale: 1.0,
    maxShadowCasters: 60,
    useContactShadows: true,
    usePostprocessing: true,
    maxFarTrees: 80,
    enableTreeWind: true,
    npcUpdateHz: { NEAR: 60, MID: 30, FAR: 10 },
    particleQuality: 'FULL',
    interiorStreamRadius: 60,
    enableAmbientParticles: true,
  },
  HIGH: {
    level: 'HIGH',
    pixelRatioScale: 0.9,
    drawCallTarget: 300,
    shadowResolutionScale: 0.75,
    maxShadowCasters: 40,
    useContactShadows: true,
    usePostprocessing: true,
    maxFarTrees: 60,
    enableTreeWind: true,
    npcUpdateHz: { NEAR: 60, MID: 24, FAR: 6 },
    particleQuality: 'FULL',
    interiorStreamRadius: 45,
    enableAmbientParticles: true,
  },
  MEDIUM: {
    level: 'MEDIUM',
    pixelRatioScale: 0.78,
    drawCallTarget: 220,
    shadowResolutionScale: 0.5,
    maxShadowCasters: 24,
    useContactShadows: true,
    usePostprocessing: false,
    maxFarTrees: 36,
    enableTreeWind: false,
    npcUpdateHz: { NEAR: 60, MID: 15, FAR: 3 },
    particleQuality: 'REDUCED',
    interiorStreamRadius: 35,
    enableAmbientParticles: true,
  },
  LOW: {
    level: 'LOW',
    pixelRatioScale: 0.62,
    drawCallTarget: 150,
    shadowResolutionScale: 0.4,
    maxShadowCasters: 12,
    useContactShadows: false,
    usePostprocessing: false,
    maxFarTrees: 18,
    enableTreeWind: false,
    npcUpdateHz: { NEAR: 45, MID: 10, FAR: 1 },
    particleQuality: 'MINIMAL',
    interiorStreamRadius: 25,
    enableAmbientParticles: false,
  },
};

const ORDER: QualityLevel[] = ['ULTRA', 'HIGH', 'MEDIUM', 'LOW'];

class QualityManager {
  private current: QualityLevel = 'HIGH';
  private listeners = new Set<(budget: SystemBudget) => void>();
  private forced: QualityLevel | null = null;

  getLevel(): QualityLevel {
    return this.current;
  }

  /** Returns a derived budget for the active level. Stable reference
   *  per level; consumers can use `===` equality to short-circuit. */
  getBudget(): SystemBudget {
    const p = PROFILES[this.current];
    return {
      quality: p.level,
      pixelRatioScale: p.pixelRatioScale,
      drawCallTarget: p.drawCallTarget,
      shadowResolutionScale: p.shadowResolutionScale,
      maxShadowCasters: p.maxShadowCasters,
      useContactShadows: p.useContactShadows,
      usePostprocessing: p.usePostprocessing,
      maxFarTrees: p.maxFarTrees,
      enableTreeWind: p.enableTreeWind,
      npcUpdateHz: p.npcUpdateHz,
      particleQuality: p.particleQuality,
      interiorStreamRadius: p.interiorStreamRadius,
      enableAmbientParticles: p.enableAmbientParticles,
    };
  }

  /** Step the level up (toward ULTRA) or down (toward LOW). */
  stepLevel(direction: 'UP' | 'DOWN'): boolean {
    const idx = ORDER.indexOf(this.current);
    const next = direction === 'UP'
      ? ORDER[Math.max(0, idx - 1)]
      : ORDER[Math.min(ORDER.length - 1, idx + 1)];
    if (next === this.current) return false;
    this.current = next;
    this.notify();
    return true;
  }

  setLevel(level: QualityLevel): void {
    if (this.current === level) return;
    this.current = level;
    this.notify();
  }

  /** Pin a specific level (e.g. user choice from settings). */
  forceLevel(level: QualityLevel | null): void {
    this.forced = level;
    if (level) this.setLevel(level);
  }

  isForced(): boolean {
    return this.forced !== null;
  }

  subscribe(fn: (budget: SystemBudget) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify(): void {
    const b = this.getBudget();
    this.listeners.forEach((fn) => fn(b));
  }
}

export const qualityManager = new QualityManager();
