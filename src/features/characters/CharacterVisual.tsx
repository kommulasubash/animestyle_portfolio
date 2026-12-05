'use client';

import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import {
  CharacterAnimationController,
  type CharacterMotion,
} from '@/game/animation/CharacterAnimationController';

export type CharacterAsset = 'avatar' | 'student' | 'scholar';

interface CharacterVisualProps {
  asset: CharacterAsset;
  motion: React.MutableRefObject<CharacterMotion>;
  horizontalSpeed?: React.MutableRefObject<number>;
  phaseOffset?: number;
  height?: number;
  groundOffset?: number;
  includeRun?: boolean;
}

const ASSETS: Record<CharacterAsset, { idle?: string; walk: string; run?: string }> = {
  avatar: {
    idle: '/assets/models/character_avatar_idle.glb',
    walk: '/assets/models/character_avatar_walk.glb',
    run: '/assets/models/character_avatar_run.glb',
  },
  student: {
    walk: '/assets/models/character_student_walk.glb',
  },
  scholar: {
    walk: '/assets/models/character_scholar_walk.glb',
  },
};

// The player needs all three clips; NPCs only use walk plus a held pose.
useGLTF.preload(ASSETS.avatar.idle!);
useGLTF.preload(ASSETS.avatar.walk);
useGLTF.preload(ASSETS.avatar.run!);
useGLTF.preload(ASSETS.student.walk);
useGLTF.preload(ASSETS.scholar.walk);

/** Cached GLTF data is shared; only the skinned scene graph is cloned per actor. */
export function CharacterVisual({
  asset,
  motion,
  horizontalSpeed,
  phaseOffset = 0,
  height = 1.75,
  groundOffset = 0,
  includeRun = true,
}: CharacterVisualProps) {
  const sources = ASSETS[asset];
  // Reusing the cached walk GLB for NPC idle/run slots avoids extra requests;
  // the controller holds its first walk frame for their idle pose.
  const idle = useGLTF(includeRun ? (sources.idle ?? sources.walk) : sources.walk);
  const walk = useGLTF(sources.walk);
  const run = useGLTF(includeRun ? (sources.run ?? sources.walk) : sources.walk);

  const { scene, clips } = useMemo(() => {
    const cloned = cloneSkeleton(walk.scene);
    cloned.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    // Ensure local transforms from the GLB are correctly applied to world matrices
    // before computing the bounding box, otherwise nested scales will be ignored.
    cloned.updateMatrixWorld(true);

    // Normalize from the supplied 1.65–1.70 unit models to human scale and
    // align their measured feet to the physics/campus ground plane.
    const box = new THREE.Box3().setFromObject(cloned);
    const sourceHeight = box.max.y - box.min.y;
    const scale = sourceHeight > 0.001 ? height / sourceHeight : 1;
    cloned.scale.setScalar(scale);
    cloned.position.y = groundOffset - box.min.y * scale;

    return {
      scene: cloned,
      clips: [
        idle.animations[0]?.clone(),
        walk.animations[0]?.clone(),
        run.animations[0]?.clone(),
      ].filter((clip): clip is THREE.AnimationClip => Boolean(clip)).map((clip, index) => {
        clip.name = (['idle', 'walk', 'run'] as const)[index];
        return clip;
      }),
    };
  }, [height, groundOffset, idle.animations, run.animations, walk.animations, walk.scene]);

  return (
    <>
      <primitive object={scene} />
      <CharacterAnimationController
        root={scene}
        clips={clips}
        motion={motion}
        horizontalSpeed={horizontalSpeed}
        phaseOffset={phaseOffset}
      />
    </>
  );
}
