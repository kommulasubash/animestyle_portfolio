// src/game/npc/NPCStateMachine.ts
import { NPCState, NPCRuntimeState, Waypoint } from './types';

export function evaluateState(state: NPCRuntimeState, currentWaypoint: Waypoint | null): NPCState {
  // 1. Interruption (Player too close)
  if (state.isInterrupted) {
    return 'observe'; // Stop and look at player
  }

  // 2. Walking to waypoint
  if (state.targetPosition && state.position.distanceTo(state.targetPosition) > 0.5) {
    return 'walk';
  }

  // 3. At waypoint, use waypoint's defined action
  if (currentWaypoint?.action) {
    return currentWaypoint.action;
  }

  // 4. Default fallback
  return 'idle';
}
