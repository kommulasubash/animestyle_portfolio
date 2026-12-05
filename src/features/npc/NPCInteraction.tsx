// src/game/npc/NPCInteraction.tsx
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { npcRegistry } from './NPCManager';
import { useWorldState } from '@/stores/world/useWorldState';
import { globalPlayerPosition } from '@/stores/game/playerState';

/**
 * Runs the nearest-NPC scan at 10Hz. This is a UI trigger, not
 * a per-frame gameplay concern — by the time a human sees a
 * prompt it's already too late to react at 60Hz.
 */
export function NPCInteraction() {

  const setNearestInteraction = useWorldState(s => s.setNearestInteraction);
  const playerPosVec = useRef(new THREE.Vector3());
  const lastUpdate = useRef(0);

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (now - lastUpdate.current < 0.1) return; // 10Hz cap
    lastUpdate.current = now;

    playerPosVec.current.copy(globalPlayerPosition);

    let nearestId: string | null = null;
    let minDist = Infinity;

    npcRegistry.npcs.forEach((npc, id) => {
      // Skip NPCs that are off-screen or sleeping in the FAR band.
      if (!npc.isLODActive) return;
      if (npc.band === 'FAR') return;
      const def = npcRegistry.definitions.get(id);
      if (!def) return;

      const dist = npc.position.distanceTo(playerPosVec.current);
      if (dist < def.interactionRadius && dist < minDist) {
        minDist = dist;
        nearestId = id;
      }
    });

    const currentNearest = useWorldState.getState().nearestInteractionId;
    if (currentNearest !== nearestId) {
      setNearestInteraction(nearestId);
    }
  });

  return null;
}
