import * as THREE from 'three';
import type { PlayerInputState, PlayerConfig } from './types';

const _dir = new THREE.Vector3();
const _target = new THREE.Vector3();
const _cameraDir = new THREE.Vector3();
const _cameraRight = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

export function resolveVelocity(
  input: PlayerInputState,
  current: THREE.Vector3,
  currentRotation: number,
  cfg: PlayerConfig,
  delta: number,
  camera: THREE.Camera
): { velocity: THREE.Vector3; rotation: number } {
  _dir.set(0, 0, 0);

  camera.getWorldDirection(_cameraDir);
  _cameraDir.y = 0;
  _cameraDir.normalize();

  _cameraRight.crossVectors(_cameraDir, _up);

  if (input.forward)  _dir.add(_cameraDir);
  if (input.backward) _dir.sub(_cameraDir);
  if (input.left)     _dir.sub(_cameraRight);
  if (input.right)    _dir.add(_cameraRight);

  const isMoving = _dir.lengthSq() > 0;
  
  if (isMoving) {
    _dir.normalize();
  }

  const speed = input.run ? cfg.runSpeed : cfg.walkSpeed;
  _target.copy(_dir).multiplyScalar(speed);

  const factor = isMoving ? cfg.acceleration : cfg.deceleration;
  // Frame-rate independent acceleration/deceleration. Values are units/second,
  // so input remains responsive without velocity snapping.
  const lerpFactor = 1 - Math.exp(-factor * delta);
  current.lerp(_target, Math.min(lerpFactor, 1));

  // Snap rotation to movement direction
  let newRotation = currentRotation;
  if (isMoving) {
    newRotation = Math.atan2(_dir.x, _dir.z);
  }

  return { velocity: current, rotation: newRotation };
}
