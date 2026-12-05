// ============================================================
// SUBASH UNIVERSITY — SHADER / MATERIAL PREWARM
// src/game/performance/Prewarm.tsx
//
// Pre-compiles the most important materials at startup so the
// first time the player sees the Hall of Origins, the Lord
// Shiva statue, the trees, and the ground, we don't pay a
// 30+ ms shader compile stutter. We deliberately only prewarm
// high-priority materials — compiling the entire scene would
// itself cause a multi-second pause.
// ============================================================

'use client';

import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

const HIGH_PRIORITY_GLB = [
  '/assets/models/shiva_statue.glb',
  '/assets/models/character_avatar_idle.glb',
  '/assets/models/character_avatar_walk.glb',
  '/assets/models/character_avatar_run.glb',
  '/assets/models/character_student_walk.glb',
  '/assets/models/character_scholar_walk.glb',
];

export function Prewarm() {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    // Kick off the high-priority GLB preloads from drei. These
    // run in parallel with first paint, so they don't gate the
    // initial render — but they make the first frame much
    // smoother because the buffers are already in VRAM by the
    // time the player approaches.
    HIGH_PRIORITY_GLB.forEach((path) => {
      try { useGLTF.preload(path); } catch { /* ignore */ }
    });

    // Defer the actual shader compile to the next frame so we
    // don't block the first paint. The first render call after
    // this compiles every program currently in the scene; we
    // run it from inside a requestAnimationFrame to ensure the
    // loading screen is already showing.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        try {
          // Pre-compile materials. The scene already has the
          // ground, walls, and a couple of building shells at
          // this point — compiling them here means we don't
          // pay the cost when the player walks near.
          gl.compile(scene, camera);
        } catch {
          // Some materials may not be ready yet; that's fine.
        }
      });
    });

    return () => cancelAnimationFrame(raf);
  }, [gl, scene, camera]);

  return null;
}
