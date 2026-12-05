// ============================================================
// SUBASH UNIVERSITY — DISTANCE TIERS
// src/game/performance/DistanceTiers.ts
//
// Coarse 3-band distance classification shared by NPCs, trees,
// interior streaming, and shadow budget. Bands are calibrated
// against the campus scale (≈ 240m × 360m playable area).
//
// NEAR : 0 – 25m   full quality, full animation
// MID  : 25 – 60m  reduced quality, throttled animation
// FAR  : 60m +     minimal cost (or fully culled)
// ============================================================

import * as THREE from 'three';
import { DistanceBand } from './types';

export const DISTANCE_BANDS = {
  NEAR_MAX_SQ: 25 * 25,     // 625
  MID_MAX_SQ: 60 * 60,      // 3600
};

/** Returns a DistanceBand for a world position relative to the player. */
export function classifyDistanceSq(distSq: number): DistanceBand {
  if (distSq <= DISTANCE_BANDS.NEAR_MAX_SQ) return 'NEAR';
  if (distSq <= DISTANCE_BANDS.MID_MAX_SQ) return 'MID';
  return 'FAR';
}

export function classifyDistance(x: number, y: number, z: number, px: number, py: number, pz: number): DistanceBand {
  const dx = x - px;
  const dy = y - py;
  const dz = z - pz;
  return classifyDistanceSq(dx * dx + dy * dy + dz * dz);
}

/** Reusable vector path — avoids one allocation per call. */
export function classifyDistanceVec(v: THREE.Vector3, px: number, py: number, pz: number): DistanceBand {
  return classifyDistance(v.x, v.y, v.z, px, py, pz);
}

/** Decide whether a far-band object is too far to bother updating. */
export function isBeyondCullRadius(distSq: number, radius: number): boolean {
  return distSq > radius * radius;
}
