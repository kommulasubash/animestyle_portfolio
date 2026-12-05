// ============================================================
// SUBASH UNIVERSITY — PERFORMANCE MONITOR
// src/game/performance/PerformanceMonitor.ts
//
// Lightweight, dev-only performance instrumentation. Tracks
// frame timing, draw calls, triangle counts, geometry/texture
// usage, animation mixers, active physics bodies, lights, and
// shadow maps. Publishes a throttled snapshot to subscribers.
//
// Disabled by default in production. Enable with
// `enablePerformanceMonitor()` or `?perf=1` in the URL.
// ============================================================

import { PerformanceSnapshot } from './types';
import { qualityManager } from './QualityManager';

const SAMPLE_WINDOW_MS = 500;
const MAX_SAMPLES = 480; // ~8s at 60Hz

class PerformanceMonitor {
  private frameTimes: number[] = [];
  private lastSnapshotAt = 0;
  private listeners = new Set<(s: PerformanceSnapshot) => void>();
  private enabled = false;
  private cachedSnapshot: PerformanceSnapshot | null = null;

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
    this.frameTimes.length = 0;
    this.cachedSnapshot = null;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  /** Call every frame with the raw frame time in ms. */
  recordFrame(frameTimeMs: number): void {
    if (!this.enabled) return;
    this.frameTimes.push(frameTimeMs);
    if (this.frameTimes.length > MAX_SAMPLES) {
      this.frameTimes.splice(0, this.frameTimes.length - MAX_SAMPLES);
    }
  }

  /**
   * Aggregate stats from the three.js renderer. Call once per
   * sampling window (e.g. every 500ms), not every frame.
   */
  publish(snapshot: Omit<PerformanceSnapshot, 'fps' | 'frameTimeMs' | 'p95FrameTimeMs' | 'bottleneck' | 'sampleWindowMs'>): void {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastSnapshotAt < SAMPLE_WINDOW_MS && this.cachedSnapshot) {
      // Still emit to subscribers using cached frame metrics so the
      // live numbers (draw calls, etc.) update at full cadence.
    } else {
      this.lastSnapshotAt = now;
    }

    const fps = this.computeFps();
    const frameTime = this.computeAvg();
    const p95 = this.computeP95();
    const bottleneck = this.classifyBottleneck(fps, snapshot);

    const final: PerformanceSnapshot = {
      fps,
      frameTimeMs: frameTime,
      p95FrameTimeMs: p95,
      ...snapshot,
      bottleneck,
      sampleWindowMs: SAMPLE_WINDOW_MS,
    };
    this.cachedSnapshot = final;
    this.listeners.forEach((fn) => fn(final));
  }

  getSnapshot(): PerformanceSnapshot | null {
    return this.cachedSnapshot;
  }

  subscribe(fn: (s: PerformanceSnapshot) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  // -- Internals ---------------------------------------------------------

  private computeFps(): number {
    if (this.frameTimes.length === 0) return 0;
    const avg = this.computeAvg();
    if (avg <= 0.001) return 0;
    return 1000 / avg;
  }

  private computeAvg(): number {
    if (this.frameTimes.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.frameTimes.length; i++) sum += this.frameTimes[i];
    return sum / this.frameTimes.length;
  }

  private computeP95(): number {
    if (this.frameTimes.length === 0) return 0;
    const sorted = [...this.frameTimes].sort((a, b) => a - b);
    const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
    return sorted[idx];
  }

  private classifyBottleneck(
    fps: number,
    snap: { drawCalls: number; triangles: number; pixelRatio: number },
  ): 'CPU' | 'GPU' | 'BALANCED' | 'UNKNOWN' {
    if (fps <= 0) return 'UNKNOWN';
    // Heuristic: if frame time is OK but draw calls / triangles are very
    // high, we lean GPU. If frame time is bad but draws are low, CPU.
    const projectedPx = snap.pixelRatio * snap.pixelRatio;
    const drawLoad = snap.drawCalls + snap.triangles / 10000;
    if (fps < 45) {
      if (drawLoad > 300) return 'GPU';
      if (projectedPx > 1.2 && snap.drawCalls < 80) return 'GPU';
      return 'CPU';
    }
    if (fps > 58 && drawLoad < 120) return 'BALANCED';
    return 'BALANCED';
  }
}

export const performanceMonitor = new PerformanceMonitor();

/** Quality manager-aware level nudge based on the live snapshot.
 *  Tracks consecutive bad/good windows and only steps the level
 *  after a streak — a single 500ms window with high p95 isn't
 *  enough to call it; we want a sustained trend. */
let badStreak = 0;
let goodStreak = 0;
const BAD_P95_MS = 28;        // ~35 FPS sustained
const GOOD_P95_MS = 14;       // ~70 FPS sustained
const STREAK_TO_STEP = 3;     // 3 * 500ms = 1.5s sustained

export function nudgeQualityFromSnapshot(snap: PerformanceSnapshot): void {
  if (qualityManager.isForced()) return;
  if (snap.p95FrameTimeMs > BAD_P95_MS) {
    badStreak++;
    goodStreak = 0;
    if (badStreak >= STREAK_TO_STEP) {
      badStreak = 0;
      qualityManager.stepLevel('DOWN');
    }
    return;
  }
  if (snap.fps > 70 && snap.p95FrameTimeMs < GOOD_P95_MS) {
    goodStreak++;
    badStreak = 0;
    if (goodStreak >= STREAK_TO_STEP) {
      goodStreak = 0;
      qualityManager.stepLevel('UP');
    }
    return;
  }
  // Within the healthy band — bleed both counters.
  badStreak = Math.max(0, badStreak - 1);
  goodStreak = Math.max(0, goodStreak - 1);
}
