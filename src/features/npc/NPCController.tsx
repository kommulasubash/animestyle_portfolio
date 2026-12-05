'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CharacterVisual, type CharacterAsset } from '@/features/characters/CharacterVisual';
import { type CharacterMotion } from '@/game/animation/CharacterAnimationController';
import { type NPCControllerRef, type NPCState } from './types';

interface Props {
  modelId: string;
  initialState: NPCState;
  initialPosition: [number, number, number];
  initialRotation: number;
  walkSpeed: number;
  animationPhase: number;
}

// Legacy IDs remain only as stable definition data; they no longer resolve to
// legacy GLBs. Each category now uses one of the supplied shared character rigs.
const CHARACTER_ASSET_BY_LEGACY_ID: Record<string, CharacterAsset> = {
  npc_student_01: 'student',
  npc_visitor_01: 'student',
  npc_maintenance_01: 'student',
  npc_faculty_01: 'scholar',
  npc_researcher_01: 'scholar',
  npc_security_01: 'scholar',
};

export const NPCController = forwardRef<NPCControllerRef, Props>(({
  modelId,
  initialState,
  initialPosition,
  initialRotation,
  walkSpeed,
  animationPhase,
}, ref) => {
  const group = useRef<THREE.Group>(null);
  const currentStateRef = useRef<NPCState>(initialState);
  const motionRef = useRef<CharacterMotion>('idle');
  const horizontalSpeedRef = useRef(0);
  const isLODActiveRef = useRef(true);
  const isAnimationPausedRef = useRef(false);
  const targetPos = useRef(new THREE.Vector3(...initialPosition));
  const targetQuaternion = useRef(new THREE.Quaternion().setFromAxisAngle(THREE.Object3D.DEFAULT_UP, initialRotation));
  const characterAsset = CHARACTER_ASSET_BY_LEGACY_ID[modelId] ?? 'student';
  const calibratedHeight = characterAsset === 'student' ? 1.7 : 1.75;

  useImperativeHandle(ref, () => ({
    setPosition: (position) => targetPos.current.copy(position),
    setRotation: (rotation) => targetQuaternion.current.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rotation),
    setLODActive: (active) => {
      isLODActiveRef.current = active;
      if (group.current) group.current.visible = active;
    },
    setState: (state) => {
      currentStateRef.current = state;
    },
    setAnimationPaused: (paused) => {
      isAnimationPausedRef.current = paused;
    },
    group: group.current!,
  }), []);

  useEffect(() => {
    if (group.current) group.current.visible = isLODActiveRef.current;
  }, []);

  useFrame((_, delta) => {
    if (!group.current || !isLODActiveRef.current) return;

    // Visual damping is the only per-frame work for NPCs; it must
    // run at full framerate so position interpolation stays smooth
    // even when the AI ticks at 10–30Hz.
    group.current.position.lerp(targetPos.current, 1 - Math.exp(-24 * delta));
    group.current.quaternion.slerp(targetQuaternion.current, 1 - Math.exp(-10 * delta));

    // Skip motion decision work entirely when paused; the animation
    // mixer keeps holding its last frame which avoids mixer churn.
    if (isAnimationPausedRef.current) {
      horizontalSpeedRef.current = 0;
      motionRef.current = 'idle';
      return;
    }

    const walking = currentStateRef.current === 'walk';
    horizontalSpeedRef.current = walking ? walkSpeed : 0;
    motionRef.current = walking ? 'walk' : 'idle';
  });

  return (
    <group ref={group} position={initialPosition} rotation={[0, initialRotation, 0]}>
      <CharacterVisual
        asset={characterAsset}
        motion={motionRef}
        horizontalSpeed={horizontalSpeedRef}
        phaseOffset={animationPhase}
        height={calibratedHeight}
        includeRun={false}
      />
    </group>
  );
});

NPCController.displayName = 'NPCController';
