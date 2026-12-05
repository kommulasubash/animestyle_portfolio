'use client';

import { useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Global counter of active animation mixers, exposed for the
// PerformanceMonitor. Each CharacterAnimationController adds
// itself on mount and removes on unmount.
let activeMixerCount = 0;
const mixerObservers = new Set<(n: number) => void>();
function notifyMixerChange() {
  mixerObservers.forEach((fn) => fn(activeMixerCount));
}
export function getActiveMixerCount(): number {
  return activeMixerCount;
}
export function subscribeActiveMixerCount(fn: (n: number) => void): () => void {
  mixerObservers.add(fn);
  return () => mixerObservers.delete(fn);
}

/** A single locomotion vocabulary shared by the player and every NPC. */
export type CharacterMotion = 'idle' | 'walk' | 'run' | 'jump' | 'fall';

export interface CharacterAnimationControllerProps {
  root: THREE.Object3D;
  clips: THREE.AnimationClip[];
  motion: React.MutableRefObject<CharacterMotion>;
  horizontalSpeed?: React.MutableRefObject<number>;
  phaseOffset?: number;
}

const LOOPING_MOTIONS = new Set<CharacterMotion>(['idle', 'walk', 'run']);

/**
 * Drives cached GLB clips without React state or per-frame allocations.  Models
 * that do not ship a jump/fall clip gracefully hold their idle pose instead.
 */
export function CharacterAnimationController({
  root,
  clips,
  motion,
  horizontalSpeed,
  phaseOffset = 0,
}: CharacterAnimationControllerProps) {
  const { actions } = useAnimations(clips, root);
  const activeAction = useRef<THREE.AnimationAction | null>(null);
  const activeMotion = useRef<CharacterMotion | null>(null);

  useEffect(() => {
    activeMixerCount++;
    notifyMixerChange();
    return () => {
      activeMixerCount = Math.max(0, activeMixerCount - 1);
      notifyMixerChange();
      Object.values(actions).forEach((action) => action?.stop());
    };
  }, [actions]);

  useFrame(() => {
    const nextMotion = motion.current;

    if (nextMotion !== activeMotion.current) {
      // The supplied GLBs have no dedicated jump/fall assets. Retaining the
      // first idle frame is preferable to a T-pose while airborne.
      const nextAction = actions[nextMotion] ?? actions.idle;
      if (nextAction && nextAction !== activeAction.current) {
        if (activeAction.current) activeAction.current.fadeOut(0.18);

        nextAction.reset();
        nextAction.setLoop(
          LOOPING_MOTIONS.has(nextMotion) ? THREE.LoopRepeat : THREE.LoopOnce,
          Infinity,
        );
        nextAction.clampWhenFinished = !LOOPING_MOTIONS.has(nextMotion);
        nextAction.time = phaseOffset * Math.max(nextAction.getClip().duration, 0.001);
        nextAction.fadeIn(0.18).play();
        activeAction.current = nextAction;
        activeMotion.current = nextMotion;
      } else {
        activeMotion.current = nextMotion;
      }
    }

    const action = activeAction.current;
    if (!action) return;

    if (nextMotion === 'walk') {
      action.setEffectiveTimeScale(THREE.MathUtils.clamp((horizontalSpeed?.current ?? 2.25) / 2.25, 0.75, 1.35));
    } else if (nextMotion === 'run') {
      action.setEffectiveTimeScale(THREE.MathUtils.clamp((horizontalSpeed?.current ?? 4.5) / 4.5, 0.8, 1.4));
    } else {
      // Freeze the first idle-turn frame. It is the only supplied stationary pose.
      action.setEffectiveTimeScale(0);
    }
  });

  return null;
}
