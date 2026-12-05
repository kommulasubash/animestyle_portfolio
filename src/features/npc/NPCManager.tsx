// src/features/npc/NPCManager.tsx
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NPCDefinition, NPCRuntimeState, NPCControllerRef, DistanceBand } from './types';
import { evaluateState } from './NPCStateMachine';
import { updateNavigation } from './NPCNavigation';
import { globalPlayerPosition } from '@/stores/game/playerState';
import { qualityManager } from '@/game/performance/QualityManager';

// Global Registry (ECS-like) - avoids Zustand overhead for per-frame data
class NPCRegistry {
  npcs = new Map<string, NPCRuntimeState>();
  definitions = new Map<string, NPCDefinition>();
  refs = new Map<string, NPCControllerRef | null>();

  register(def: NPCDefinition) {
    this.definitions.set(def.id, def);
    this.npcs.set(def.id, {
      id: def.id,
      definitionId: def.id,
      currentState: 'idle',
      position: new THREE.Vector3(...def.spawnPosition),
      rotation: def.spawnRotation,
      targetPosition: null,
      currentWaypointIndex: 0,
      stateTimer: 0,
      isInterrupted: false,
      isLODActive: true,
      band: 'NEAR',
      tickAccumulator: 0,
      isFarSleeping: false,
    });
  }

  unregister(id: string) {
    this.definitions.delete(id);
    this.npcs.delete(id);
    this.refs.delete(id);
  }

  setRef(id: string, ref: NPCControllerRef | null) {
    this.refs.set(id, ref);
  }
}

export const npcRegistry = new NPCRegistry();

const _playerPos = new THREE.Vector3();
const NEAR_MID_THRESHOLD_SQ = 25 * 25;
const MID_FAR_THRESHOLD_SQ = 60 * 60;

/**
 * Top-level NPC manager. Runs at 30Hz — 30 ticks per second is
 * plenty for waypoint AI. The actual per-NPC update rate is
 * decided by the quality manager + distance band.
 *
 * Render-side damping (position lerp / quaternion slerp) runs
 * every frame inside the NPCController so visuals stay smooth
 * even when the logic only ticks 10Hz.
 */
export function NPCManager() {
  const lastTickAt = useRef(0);

  useFrame((_, delta) => {
    const now = performance.now();
    const tickIntervalMs = 1000 / 30; // 30Hz NPC AI
    if (now - lastTickAt.current < tickIntervalMs) return;
    const realDelta = Math.min(0.1, (now - lastTickAt.current) / 1000);
    lastTickAt.current = now;

    _playerPos.copy(globalPlayerPosition);
    const px = _playerPos.x;
    const py = _playerPos.y;
    const pz = _playerPos.z;

    const npcHz = qualityManager.getBudget().npcUpdateHz;

    npcRegistry.npcs.forEach((npc, id) => {
      const def = npcRegistry.definitions.get(id);
      const controllerRef = npcRegistry.refs.get(id);
      if (!def || !controllerRef) return;

      const dx = npc.position.x - px;
      const dy = npc.position.y - py;
      const dz = npc.position.z - pz;
      const distSq = dx * dx + dy * dy + dz * dz;

      // 1. Distance band classification (NEAR / MID / FAR / CULLED).
      const previousBand = npc.band;
      let newBand: DistanceBand = 'NEAR';
      if (distSq <= NEAR_MID_THRESHOLD_SQ) newBand = 'NEAR';
      else if (distSq <= MID_FAR_THRESHOLD_SQ) newBand = 'MID';
      else newBand = 'FAR';
      npc.band = newBand;

      // Hysteresis on LOD active state (was a hard 60m cliff).
      if (npc.isLODActive && newBand === 'FAR' && distSq > (75 * 75)) {
        npc.isLODActive = false;
        npc.isFarSleeping = true;
        controllerRef.setLODActive(false);
        controllerRef.setAnimationPaused(true);
        return;
      }
      if (!npc.isLODActive && distSq < (60 * 60)) {
        npc.isLODActive = true;
        npc.isFarSleeping = false;
        controllerRef.setLODActive(true);
        controllerRef.setAnimationPaused(false);
      }

      // 2. Pick update frequency for the band.
      const targetHz = newBand === 'NEAR' ? npcHz.NEAR : newBand === 'MID' ? npcHz.MID : npcHz.FAR;
      // Deterministic scheduling keeps each NPC's movement cadence stable.
      // Randomly skipping updates made mid/far characters visibly stutter.
      npc.tickAccumulator += realDelta;
      const npcTickInterval = 1 / Math.min(targetHz, 30);
      let runThisTick = npc.tickAccumulator >= npcTickInterval;
      const npcDelta = runThisTick ? Math.min(0.1, npc.tickAccumulator) : 0;
      if (runThisTick) npc.tickAccumulator = 0;

      if (newBand === 'FAR') {
        // FAR NPCs get a low-frequency pass — animation paused.
        if (!npc.isFarSleeping) {
          npc.isFarSleeping = true;
          controllerRef.setAnimationPaused(true);
        }
      } else if (npc.isFarSleeping) {
        npc.isFarSleeping = false;
        controllerRef.setAnimationPaused(false);
      }
      if (!runThisTick) {
        // Still nudge the controller's visual if the band changed
        if (previousBand !== newBand && newBand === 'NEAR') {
          controllerRef.setPosition(npc.position);
          controllerRef.setRotation(npc.rotation);
        }
        return;
      }

      // 3. Interruption only matters in NEAR.
      npc.isInterrupted = newBand === 'NEAR' && distSq < 4.0;

      // 4. Waypoint progression & timers (only meaningful for NEAR/MID).
      if (newBand !== 'FAR') {
        if (npc.currentState !== 'walk' && !npc.isInterrupted) {
          npc.stateTimer -= npcDelta;
          if (npc.stateTimer <= 0) {
            const schedule = def.schedule;
            npc.currentWaypointIndex = (npc.currentWaypointIndex + 1) % schedule.waypoints.length;
            const nextWaypoint = schedule.waypoints[npc.currentWaypointIndex];
            if (!npc.targetPosition) {
              npc.targetPosition = new THREE.Vector3();
            }
            npc.targetPosition.set(nextWaypoint.position[0], nextWaypoint.position[1], nextWaypoint.position[2]);
            npc.stateTimer = 0;
          }
        } else if (npc.currentState === 'walk' && npc.targetPosition) {
          if (npc.position.distanceTo(npc.targetPosition) < 0.5) {
            const currentWaypoint = def.schedule.waypoints[npc.currentWaypointIndex];
            npc.stateTimer = currentWaypoint.duration || 0;
            npc.targetPosition = null;
          }
        }
      }

      // 5. Evaluate state (cheap; no allocations).
      const currentWaypoint = def.schedule.waypoints[npc.currentWaypointIndex];
      const newState = evaluateState(npc, currentWaypoint);

      if (newState !== npc.currentState) {
        npc.currentState = newState;
        controllerRef.setState(newState);
      }

      // 6. Navigation & Avoidance — far NPCs only need occasional
      //    waypoint checks; skip the avoidance math entirely.
      if (newBand !== 'FAR') {
        updateNavigation(npc, def, _playerPos, npcDelta);
      } else {
        // FAR: still drift the position toward the waypoint at
        // 0.25x so the world never feels frozen, but skip avoidance.
        if (npc.currentState === 'walk' && npc.targetPosition) {
          const tx = npc.targetPosition.x - npc.position.x;
          const tz = npc.targetPosition.z - npc.position.z;
          const d = Math.hypot(tx, tz);
          if (d > 0.5) {
            const k = Math.min(1, (def.walkSpeed * npcDelta) / d) * 0.25;
            npc.position.x += tx * k;
            npc.position.z += tz * k;
            npc.rotation = Math.atan2(tx, tz);
          } else {
            npc.targetPosition = null;
          }
        }
      }

      // 7. Apply to Controller (Direct Ref Mutation).
      controllerRef.setPosition(npc.position);
      controllerRef.setRotation(npc.rotation);
    });
  });

  return null;
}
