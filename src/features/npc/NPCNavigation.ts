// src/game/npc/NPCNavigation.ts
import * as THREE from 'three';
import { NPCRuntimeState, NPCDefinition } from './types';

// Pre-allocated vectors to prevent Garbage Collection spikes
const _direction = new THREE.Vector3();
const _avoidance = new THREE.Vector3();

export function updateNavigation(
  state: NPCRuntimeState,
  def: NPCDefinition,
  playerPosition: THREE.Vector3,
  delta: number
) {
  if (state.currentState === 'walk' && state.targetPosition) {
    _direction.copy(state.targetPosition).sub(state.position);
    const distance = _direction.length();

    if (distance < 0.5) {
      state.targetPosition = null; // Reached waypoint
      return;
    }

    _direction.normalize();

    // Player avoidance (Simple repulsion force)
    _avoidance.copy(state.position).sub(playerPosition);
    const distToPlayer = _avoidance.length();
    if (distToPlayer < 2.5) {
      _avoidance.normalize().multiplyScalar(2.5 - distToPlayer);
      _direction.add(_avoidance).normalize();
    }

    // Decelerate into the waypoint so the visual and walk cycle do not slide.
    const arrivalScale = THREE.MathUtils.clamp(distance / 1.4, 0.35, 1);
    const moveDistance = def.walkSpeed * arrivalScale * delta;
    state.position.addScaledVector(_direction, Math.min(moveDistance, distance));

    // Update rotation to face movement direction
    state.rotation = Math.atan2(_direction.x, _direction.z);
  }
}
