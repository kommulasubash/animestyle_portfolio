'use client';


import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useWorldState } from '@/stores/world/useWorldState';
import { globalPlayerPosition } from '@/stores/game/playerState';
import { BUILDING_DEFINITIONS } from './buildingDefinitions';
import * as THREE from 'three';
import { BuildingInstance } from './BuildingInstance';
import { qualityManager } from '@/game/performance/QualityManager';

const _playerPos = new THREE.Vector3();
const _buildingPos = new THREE.Vector3();

/**
 * Runs building LOD/visibility decisions at a fixed 10Hz cadence.
 * The player moves at most ~6 m/s; at 10Hz we still get sub-meter
 * resolution on entrance transitions, but the per-building math
 * (6 buildings × distance + state diff) drops out of the
 * render-frame hot path.
 */
const BUILDING_TICK_HZ = 10;
const BUILDING_TICK_INTERVAL = 1 / BUILDING_TICK_HZ;

export function BuildingManager() {
  const updateBuildingState = useWorldState(s => s.updateBuildingState);
  const tickAccumulator = useRef(0);

  useFrame((_, delta) => {
    // Accumulate elapsed time instead of comparing one frame's delta to the
    // interval. The old comparison returned after the first frame forever,
    // so buildings never updated as the player moved through the campus.
    tickAccumulator.current += Math.min(0.25, delta);
    if (tickAccumulator.current < BUILDING_TICK_INTERVAL) return;
    tickAccumulator.current %= BUILDING_TICK_INTERVAL;

    _playerPos.copy(globalPlayerPosition);

    for (const def of BUILDING_DEFINITIONS) {
      _buildingPos.set(...def.position);
      const dist = _playerPos.distanceTo(_buildingPos);

      const current = useWorldState.getState().buildingStates[def.id];
      const currentlyVisible = current?.isVisible ?? false;
      const currentlyLoaded = current?.isInteriorLoaded ?? false;
      const currentlyLOD = current?.currentLOD ?? 2;

      // Hysteresis buffer (2 meters) to prevent rapid flickering on the boundary
      const buffer = 2;

      const isVisible = currentlyVisible
        ? dist < def.exteriorRadius * 2 + buffer
        : dist < def.exteriorRadius * 2;

      // Interior streaming uses the quality manager's stream radius
      // as the additional cap. If the user is on LOW quality, the
      // hall's interior only loads when they're really close.
      const streamRadius = qualityManager.getBudget().interiorStreamRadius;
      const interiorCap = Math.min(def.interiorLoadRadius, streamRadius);

      const isInteriorLoaded = currentlyLoaded
        ? dist < interiorCap + buffer
        : dist < interiorCap;

      let currentLOD: 0 | 1 | 2 = 2;
      if (currentlyLOD === 0) {
        currentLOD = dist < 20 + buffer ? 0 : dist < 50 + buffer ? 1 : 2;
      } else if (currentlyLOD === 1) {
        currentLOD = dist < 20 ? 0 : dist < 50 + buffer ? 1 : 2;
      } else {
        currentLOD = dist < 20 ? 0 : dist < 50 ? 1 : 2;
      }

      if (
        currentlyVisible !== isVisible ||
        currentlyLoaded !== isInteriorLoaded ||
        currentlyLOD !== currentLOD
      ) {
        updateBuildingState(def.id, { isVisible, isInteriorLoaded, currentLOD });
      }
    }
  });

  return (
    <>
      {BUILDING_DEFINITIONS.map(def => (
        <BuildingInstance key={def.id} definition={def} />
      ))}
    </>
  );
}
