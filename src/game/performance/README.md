# `src/game/performance/` — Runtime Performance System

Phase 2 of the Subash University performance work. Same campus,
adaptive runtime. See [`/PHASE2-PERFORMANCE-REPORT.md`](../../../PHASE2-PERFORMANCE-REPORT.md)
for the full architecture document.

## What's in here

| File | Purpose |
| --- | --- |
| `types.ts`                  | Shared type definitions (`QualityLevel`, `DistanceBand`, `SystemBudget`, `PerformanceSnapshot`) |
| `QualityManager.ts`         | 4-level static controller (`ULTRA` → `HIGH` → `MEDIUM` → `LOW`); subscribers are notified on level change |
| `AdaptivePixelRatio.ts`     | Smooth, hysteresis-protected pixel-ratio controller. Only ever calls `gl.setPixelRatio`, never `setSize`. |
| `PerformanceMonitor.ts`     | Dev-only sampling. Tracks smoothed FPS, p95, draw calls, triangle count, geometry/texture counts, animation mixers, physics bodies, lights & shadow maps. |
| `PerformanceController.tsx` | The R3F component mounted in the Canvas. Wires the monitor → quality manager → renderer. |
| `PerformanceHud.tsx`        | Dev-only on-screen overlay. Auto-hides in production. |
| `DistanceTiers.ts`          | NEAR / MID / FAR / CULLED classification. Used by NPC, building, and tree code. |
| `GameLoop.ts`               | Optional fixed-timestep tick accumulator. Provides the framework for Phase-14 decoupled subsystems. |
| `MaterialCache.ts`          | Centralized material factory for new code. Existing module-scope materials are kept as-is. |
| `Prewarm.tsx`               | Mounts once and precompiles the scene's shaders after the first frame, hiding the compile stutter. |
| `index.ts`                  | Public API barrel. |

## How to use

```ts
import {
  qualityManager,
  adaptivePixelRatio,
  classifyDistance,
  gameLoop,
  PerformanceController,
  Prewarm,
  type SystemBudget,
} from '@/game/performance';
```

Mount `PerformanceController` and `Prewarm` once in `<Canvas>`. The
monitor will auto-enable in dev; force-enable with `?perf=1` in URL.

## Why a separate module

Three rules guided the layout:

1. The performance system never owns scene state. It only *observes*
   the renderer + scene + Zustand stores and publishes *budgets*.
2. Every consumer subscribes to budgets explicitly. There is no
   global side-channel.
3. Default behavior is invisible. If you don't import anything from
   this folder, the app works exactly as before.
