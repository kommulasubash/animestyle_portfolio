// ============================================================
// SUBASH UNIVERSITY — ADAPTIVE PIXEL RATIO
// src/game/performance/AdaptivePixelRatio.ts
//
// Smoothly drives the renderer's effective pixel ratio. This is
// a SAFETY NET, not the primary optimization. The hysteresis
// band prevents oscillation, and clamps avoid the worst-case
// (ratio = 0.5 looks noticeably soft, ratio = 2 wastes fill).
// ============================================================

import { qualityManager } from './QualityManager';

interface AdaptiveConfig {
  /** Target FPS the controller tries to keep the device near. */
  targetFps: number;
  /** Below this FPS sustained, scale down. */
  lowerFps: number;
  /** Above this FPS sustained, scale up. */
  upperFps: number;
  /** Min clamp. Never go below this fraction of devicePixelRatio. */
  minScale: number;
  /** Max clamp. Never exceed this fraction of devicePixelRatio. */
  maxScale: number;
  /** Step size when scaling down. */
  downStep: number;
  /** Step size when scaling up. */
  upStep: number;
  /** How many consecutive samples must agree before changing scale. */
  hysteresisSamples: number;
  /** Minimum seconds between scale changes. */
  cooldownMs: number;
}

const DEFAULT_CONFIG: AdaptiveConfig = {
  targetFps: 58,        // chase 60 but allow a small budget
  lowerFps: 50,         // below this for several samples → scale down
  upperFps: 75,         // well above target → try scaling up
  minScale: 0.55,       // floor — anything lower looks like mud
  maxScale: 1.0,        // ceiling — never amplify beyond device pixel ratio
  downStep: 0.08,
  upStep: 0.05,
  hysteresisSamples: 90, // ~1.5s at 60Hz
  cooldownMs: 1500,
};

class AdaptivePixelRatioController {
  private config: AdaptiveConfig = { ...DEFAULT_CONFIG };
  private currentScale: number = 1.0;
  private baseDpr: number = 1.0;
  private lowCount = 0;
  private highCount = 0;
  private lastChangeAt = 0;
  private enabled = true;

  configure(overrides: Partial<AdaptiveConfig>): void {
    this.config = { ...this.config, ...overrides };
  }

  /** Set the device's native pixel ratio (1 on standard, 2 on retina). */
  setBaseDevicePixelRatio(dpr: number): void {
    this.baseDpr = Math.max(0.5, dpr);
    this.currentScale = Math.min(this.config.maxScale, this.currentScale);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  getScale(): number {
    return this.currentScale;
  }

  /** Returns the effective pixel ratio to apply this frame. */
  resolveEffectivePixelRatio(): number {
    return Math.max(0.5, this.baseDpr * this.currentScale);
  }

  /**
   * Call once per sampled frame. Pass the smoothed FPS from the
   * monitor. Returns the new scale if it changed, else null.
   */
  update(fps: number, nowMs: number): number | null {
    if (!this.enabled) return null;
    if (qualityManager.isForced()) return null;

    if (nowMs - this.lastChangeAt < this.config.cooldownMs) return null;

    // Apply the active quality level's scale as a base; the
    // adaptive controller is a refinement on top.
    const budgetScale = qualityManager.getBudget().pixelRatioScale;
    const target = Math.min(this.config.maxScale, budgetScale);
    if (this.currentScale < target - 0.001) {
      this.currentScale = Math.min(target, this.currentScale + 0.5 * this.config.upStep);
      this.lastChangeAt = nowMs;
      return this.currentScale;
    }
    if (this.currentScale > target + 0.001) {
      this.currentScale = Math.max(target, this.currentScale - 0.5 * this.config.downStep);
      this.lastChangeAt = nowMs;
      return this.currentScale;
    }

    if (fps < this.config.lowerFps) {
      this.lowCount++;
      this.highCount = 0;
      if (this.lowCount >= this.config.hysteresisSamples) {
        this.lowCount = 0;
        this.currentScale = Math.max(
          this.config.minScale,
          this.currentScale - this.config.downStep,
        );
        this.lastChangeAt = nowMs;
        return this.currentScale;
      }
    } else if (fps > this.config.upperFps) {
      this.highCount++;
      this.lowCount = 0;
      if (this.highCount >= this.config.hysteresisSamples) {
        this.highCount = 0;
        this.currentScale = Math.min(
          this.config.maxScale,
          this.currentScale + this.config.upStep,
        );
        this.lastChangeAt = nowMs;
        return this.currentScale;
      }
    } else {
      // Within target band → bleed both counters.
      this.lowCount = Math.max(0, this.lowCount - 1);
      this.highCount = Math.max(0, this.highCount - 1);
    }
    return null;
  }
}

export const adaptivePixelRatio = new AdaptivePixelRatioController();
