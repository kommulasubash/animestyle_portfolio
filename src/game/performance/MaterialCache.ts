// ============================================================
// SUBASH UNIVERSITY — MATERIAL CACHE
// src/game/performance/MaterialCache.ts
//
// Centralized cache for materials that were previously created
// inline. We key on the descriptor so identical materials are
// shared — but we never *mutate* a shared material per-instance.
// ============================================================

import * as THREE from 'three';

export type MaterialDescriptor = {
  type: 'toon' | 'standard' | 'basic';
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  transparent?: boolean;
  opacity?: number;
  side?: number;
  flatShading?: boolean;
  depthWrite?: boolean;
  vertexColors?: boolean;
};

const cache = new Map<string, THREE.Material>();

function key(d: MaterialDescriptor): string {
  return [
    d.type,
    d.color,
    d.roughness ?? '',
    d.metalness ?? '',
    d.emissive ?? '',
    d.emissiveIntensity ?? '',
    d.transparent ? '1' : '0',
    d.opacity ?? '',
    d.side ?? '',
    d.flatShading ? '1' : '0',
    d.depthWrite === false ? '0' : '',
    d.vertexColors ? '1' : '0',
  ].join('|');
}

export function getOrCreateMaterial(d: MaterialDescriptor): THREE.Material {
  const k = key(d);
  const existing = cache.get(k);
  if (existing) return existing;
  let mat: THREE.Material;
  if (d.type === 'toon') {
    mat = new THREE.MeshToonMaterial({
      color: d.color,
      ...(d.emissive ? { emissive: d.emissive, emissiveIntensity: d.emissiveIntensity ?? 1 } : {}),
      ...(d.transparent ? { transparent: true, opacity: d.opacity ?? 1 } : {}),
      ...(d.side !== undefined ? { side: d.side as THREE.Side } : {}),
    });
  } else if (d.type === 'basic') {
    mat = new THREE.MeshBasicMaterial({
      color: d.color,
      ...(d.transparent ? { transparent: true, opacity: d.opacity ?? 1 } : {}),
      ...(d.side !== undefined ? { side: d.side as THREE.Side } : {}),
      ...(d.depthWrite === false ? { depthWrite: false } : {}),
      ...(d.vertexColors ? { vertexColors: true } : {}),
    });
  } else {
    mat = new THREE.MeshStandardMaterial({
      color: d.color,
      roughness: d.roughness ?? 0.7,
      metalness: d.metalness ?? 0,
      ...(d.emissive ? { emissive: d.emissive, emissiveIntensity: d.emissiveIntensity ?? 1 } : {}),
      ...(d.transparent ? { transparent: true, opacity: d.opacity ?? 1 } : {}),
      ...(d.flatShading ? { flatShading: true } : {}),
      ...(d.side !== undefined ? { side: d.side as THREE.Side } : {}),
    });
  }
  cache.set(k, mat);
  return mat;
}

export function clearMaterialCache(): void {
  cache.forEach((m) => m.dispose());
  cache.clear();
}

export function getMaterialCacheSize(): number {
  return cache.size;
}
