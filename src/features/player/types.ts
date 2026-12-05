import * as THREE from 'three';

export type PlayerState = 'idle' | 'walking' | 'running' | 'jumping' | 'falling' | 'interacting';

export interface PlayerConfig {
  walkSpeed: number;       // units/sec — default: 5
  runSpeed: number;        // units/sec — default: 10
  acceleration: number;    // 0-1 lerp factor — default: 0.12
  deceleration: number;    // 0-1 lerp factor — default: 0.08
  spawnPosition: [number, number, number];
  spawnRotation: number;   // radians
  capsuleHeight: number;   // default: 1.8
  capsuleRadius: number;   // default: 0.4
}

export interface PlayerInputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
  jump: boolean;
}

export interface PlayerPhysicsState {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  rotation: number;        // Y-axis radians
  isGrounded: boolean;
}

export interface IPlayerController {
  getPosition(): THREE.Vector3;
  getState(): PlayerState;
  setFrozen(frozen: boolean): void;
  teleportTo(position: THREE.Vector3, rotation?: number): void;
  dispose(): void;
}
