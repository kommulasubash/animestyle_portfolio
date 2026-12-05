// src/game/npc/types.ts
import * as THREE from 'three';

export type NPCState = 'idle' | 'walk' | 'sit' | 'study' | 'talk' | 'observe' | 'wander';
export type NPCType = 'student' | 'faculty' | 'researcher' | 'visitor' | 'security' | 'maintenance';

export type DistanceBand = 'NEAR' | 'MID' | 'FAR' | 'CULLED';

export interface Waypoint {
  position: [number, number, number];
  action?: NPCState; // Action to perform upon reaching this waypoint
  duration?: number; // Seconds to wait at this waypoint before moving to the next
}

export interface NPCScheduleEntry {
  waypoints: Waypoint[];
  loop?: boolean;
}

export interface NPCDefinition {
  id: string;
  type: NPCType;
  modelId: string; // Stable role key used to select a shared replacement rig.
  spawnPosition: [number, number, number];
  spawnRotation: number;
  schedule: NPCScheduleEntry;
  interactionRadius: number;
  dialogueId?: string; // Future dialogue support
  walkSpeed: number;
}

export interface NPCRuntimeState {
  id: string;
  definitionId: string;
  currentState: NPCState;
  position: THREE.Vector3;
  rotation: number;
  targetPosition: THREE.Vector3 | null;
  currentWaypointIndex: number;
  stateTimer: number;
  isInterrupted: boolean;
  isLODActive: boolean;
  /** Cached per-tick distance classification (updated by manager). */
  band: DistanceBand;
  /** Time accumulator for the per-NPC update rate. */
  tickAccumulator: number;
  /** True while the NPC is sleeping in the FAR band (animation frozen). */
  isFarSleeping: boolean;
}

export interface NPCControllerRef {
  setPosition: (pos: THREE.Vector3) => void;
  setRotation: (rot: number) => void;
  setState: (state: NPCState) => void;
  setLODActive: (active: boolean) => void;
  setAnimationPaused: (paused: boolean) => void;
  group: THREE.Group;
}
