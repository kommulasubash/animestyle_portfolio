// ============================================================
// SUBASH UNIVERSITY — PERFORMANCE MODULE PUBLIC API
// src/game/performance/index.ts
// ============================================================

export { qualityManager } from './QualityManager';
export { adaptivePixelRatio } from './AdaptivePixelRatio';
export { performanceMonitor, nudgeQualityFromSnapshot } from './PerformanceMonitor';
export { gameLoop } from './GameLoop';
export {
  PerformanceController,
} from './PerformanceController';
export { Prewarm } from './Prewarm';
export {
  classifyDistance,
  classifyDistanceSq,
  classifyDistanceVec,
  DISTANCE_BANDS,
  isBeyondCullRadius,
} from './DistanceTiers';
export {
  getOrCreateMaterial,
  getMaterialCacheSize,
  clearMaterialCache,
} from './MaterialCache';
export type {
  PerformanceSnapshot,
  QualityLevel,
  DistanceBand,
  SystemBudget,
} from './types';
