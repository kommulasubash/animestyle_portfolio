'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CapsuleCollider, RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { useGameState } from '@/stores/game/useGameState';
import { globalPlayerPosition } from '@/stores/game/playerState';
import { useWorldState } from '@/stores/world/useWorldState';
import { CharacterVisual } from '@/features/characters/CharacterVisual';
import { type CharacterMotion } from '@/game/animation/CharacterAnimationController';
import { WORLD_CONFIG } from '@/world/config';
import { RespawnManager } from './RespawnManager';
import { resolveVelocity } from './velocityResolver';
import type { PlayerConfig, PlayerInputState } from './types';

const DEFAULT_CONFIG: PlayerConfig = {
  walkSpeed: 3.5,
  runSpeed: 6,
  acceleration: 12,
  deceleration: 16,
  // Capsule total height: 1.05m cylinder section + two 0.35m caps = 1.75m.
  spawnPosition: [0, 0.875, 130],
  spawnRotation: Math.PI,
  capsuleHeight: 1.05,
  capsuleRadius: 0.35,
};

const JUMP_SPEED = 5.25;
const _targetVisualQuaternion = new THREE.Quaternion();

export function Player({ config = {} }: { config?: Partial<PlayerConfig> }) {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const visualRootRef = useRef<THREE.Group>(null);
  const velocityRef = useRef(new THREE.Vector3());
  const rotationRef = useRef(cfg.spawnRotation);
  const motionRef = useRef<CharacterMotion>('idle');
  const horizontalSpeedRef = useRef(0);
  const jumpHeldRef = useRef(false);

  const [, getKeys] = useKeyboardControls();
  const { camera } = useThree();
  const isFrozen = useWorldState((state) => state.cameraMode === 'focused') || useGameState((state) => state.isPlayerFrozen);
  const isRespawning = useGameState((state) => state.isRespawning);
  const setRespawning = useGameState((state) => state.setRespawning);
  const standingCenterY = cfg.capsuleHeight / 2 + cfg.capsuleRadius;

  useFrame((_, delta) => {
    const rigidBody = rigidBodyRef.current;
    if (!rigidBody) return;

    const position = rigidBody.translation();
    const currentVelocity = rigidBody.linvel();
    globalPlayerPosition.set(position.x, position.y, position.z);

    if (position.y < WORLD_CONFIG.killPlaneY && !isRespawning) {
      RespawnManager.executeRespawn(rigidBody, cfg.spawnPosition as [number, number, number], setRespawning);
      return;
    }

    if (isFrozen || isRespawning) {
      velocityRef.current.set(0, 0, 0);
      horizontalSpeedRef.current = 0;
      motionRef.current = 'idle';
      rigidBody.setLinvel({ x: 0, y: currentVelocity.y, z: 0 }, true);
      return;
    }

    const input = getKeys() as unknown as PlayerInputState;
    const isGrounded = position.y <= standingCenterY + 0.06 && currentVelocity.y <= 0.5;
    const jumpPressed = input.jump && !jumpHeldRef.current;
    jumpHeldRef.current = input.jump;

    if (jumpPressed && isGrounded) {
      rigidBody.setLinvel({ x: currentVelocity.x, y: JUMP_SPEED, z: currentVelocity.z }, true);
    }

    const { velocity, rotation } = resolveVelocity(
      input,
      velocityRef.current,
      rotationRef.current,
      cfg,
      delta,
      camera,
    );
    velocityRef.current.copy(velocity);
    rotationRef.current = rotation;
    horizontalSpeedRef.current = Math.hypot(velocity.x, velocity.z);
    rigidBody.setLinvel({ x: velocity.x, y: rigidBody.linvel().y, z: velocity.z }, true);

    if (visualRootRef.current && horizontalSpeedRef.current > 0.08) {
      _targetVisualQuaternion.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rotationRef.current);
      visualRootRef.current.quaternion.slerp(_targetVisualQuaternion, 1 - Math.exp(-14 * delta));
    }

    const verticalVelocity = rigidBody.linvel().y;
    if (!isGrounded || jumpPressed) {
      motionRef.current = verticalVelocity > 0.15 ? 'jump' : 'fall';
    } else if (horizontalSpeedRef.current > cfg.walkSpeed * 0.82) {
      motionRef.current = input.run ? 'run' : 'walk';
    } else if (horizontalSpeedRef.current > 0.12) {
      motionRef.current = 'walk';
    } else {
      motionRef.current = 'idle';
    }
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      colliders={false}
      lockRotations
      linearDamping={0}
      angularDamping={1}
      type="dynamic"
      position={cfg.spawnPosition}
      enabledRotations={[false, false, false]}
      mass={1}
      friction={0}
      restitution={0}
    >
      <CapsuleCollider args={[cfg.capsuleHeight / 2, cfg.capsuleRadius]} />
      <group ref={visualRootRef} rotation={[0, cfg.spawnRotation, 0]}>
        <CharacterVisual
          asset="avatar"
          motion={motionRef}
          horizontalSpeed={horizontalSpeedRef}
          height={1.75}
          groundOffset={-standingCenterY}
        />
      </group>
    </RigidBody>
  );
}
