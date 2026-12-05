// ============================================================
// SUBASH UNIVERSITY — PERFORMANCE CONTROLLER
// src/game/performance/PerformanceController.tsx
//
// Mounted once in the Canvas. Wires together:
//   - the PerformanceMonitor (sampling)
//   - the AdaptivePixelRatio controller
//   - the QualityManager nudging
//   - the dev-only HUD overlay
//
// Renders nothing visible itself; just hooks into useFrame.
// ============================================================

'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { WebGLRenderer } from 'three';
import { performanceMonitor, nudgeQualityFromSnapshot } from './PerformanceMonitor';
import { qualityManager } from './QualityManager';
import { adaptivePixelRatio } from './AdaptivePixelRatio';
import { PerformanceHud } from './PerformanceHud';
import { getActiveMixerCount } from '@/game/animation/CharacterAnimationController';

const SAMPLE_INTERVAL_MS = 500;

function isDevMode(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.search.includes('perf=1')) return true;
  if (window.location.search.includes('perf=0')) return false;
  if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') return true;
  return false;
}

export function PerformanceController() {
  const { gl, scene } = useThree();
  const lastSampleAt = useRef(0);
  const lastFrameAt = useRef(0);
  const rendererRef = useRef<WebGLRenderer | null>(null);

  useEffect(() => {
    rendererRef.current = gl as WebGLRenderer;
    adaptivePixelRatio.setBaseDevicePixelRatio(window.devicePixelRatio || 1);

    if (isDevMode()) {
      performanceMonitor.enable();
    }
    lastFrameAt.current = performance.now();

    return () => {
      performanceMonitor.disable();
    };
  }, [gl]);

  useFrame((_, delta) => {
    const nowMs = performance.now();
    const frameTime = Math.max(0.1, delta * 1000);
    performanceMonitor.recordFrame(frameTime);

    // Adaptive pixel ratio reacts to smoothed FPS.
    const snap = performanceMonitor.getSnapshot();
    const fpsForAdapt = snap?.fps ?? 60;
    const newScale = adaptivePixelRatio.update(fpsForAdapt, nowMs);
    if (newScale !== null && rendererRef.current) {
      const target = adaptivePixelRatio.resolveEffectivePixelRatio();
      rendererRef.current.setPixelRatio(target);
    }

    // Throttled sampling for the full snapshot.
    if (nowMs - lastSampleAt.current >= SAMPLE_INTERVAL_MS) {
      lastSampleAt.current = nowMs;

      const renderer = rendererRef.current;
      const info = renderer?.info;
      const drawCalls = info?.render?.calls ?? 0;
      const triangles = info?.render?.triangles ?? 0;

      // Geometry / texture counts
      let geometries = 0;
      let textures = 0;
      let textureMemory = 0;
      scene.traverse((obj) => {
        const mesh = obj as unknown as { geometry?: { uuid?: string } };
        if (mesh.geometry?.uuid) geometries++;
        const mat = (obj as unknown as { material?: unknown }).material;
        if (mat) {
          const materials = Array.isArray(mat) ? mat : [mat];
          for (const m of materials) {
            const mats = m as { map?: { uuid: string }; [k: string]: unknown };
            const keys = Object.keys(mats).filter((k) => k.endsWith('Map') || k === 'map' || k === 'normalMap' || k === 'roughnessMap' || k === 'metalnessMap' || k === 'emissiveMap' || k === 'aoMap');
            for (const k of keys) {
              const t = (mats as Record<string, unknown>)[k] as { uuid: string; image?: { width: number; height: number } } | null;
              if (t && t.uuid) {
                textures++;
                if (t.image && t.image.width && t.image.height) {
                  // 4 bytes per texel, mips included at ~1.33x.
                  textureMemory += t.image.width * t.image.height * 4 * 1.33;
                }
              }
            }
          }
        }
      });

      // Count animation mixers via the global counter maintained
      // by CharacterAnimationController.
      const activeAnimations = getActiveMixerCount();

      // Light & shadow-map count.
      let lights = 0;
      let shadowMaps = 0;
      let visible = 0;
      let culled = 0;
      scene.traverse((obj) => {
        if ((obj as { isLight?: boolean }).isLight) {
          lights++;
          const l = obj as { castShadow?: boolean };
          if (l.castShadow) shadowMaps++;
        }
        if ((obj as { isMesh?: boolean }).isMesh) {
          const m = obj as { visible: boolean };
          if (m.visible) visible++;
          else culled++;
        }
      });

      // Rapier world: count via a global exposed by PhysicsProvider.
      const physicsBodies = (window as unknown as { __rapierBodyCount?: number }).__rapierBodyCount ?? 0;

      performanceMonitor.publish({
        drawCalls,
        triangles,
        geometries,
        textures,
        textureMemoryMB: textureMemory / (1024 * 1024),
        activeAnimations,
        visibleObjects: visible,
        culledObjects: culled,
        physicsBodies,
        lights,
        shadowMaps,
        pixelRatio: adaptivePixelRatio.resolveEffectivePixelRatio(),
        qualityLevel: qualityManager.getLevel(),
      });

      // Nudge the level based on the new snapshot.
      const published = performanceMonitor.getSnapshot();
      if (published) nudgeQualityFromSnapshot(published);
    }
  });

  return <PerformanceHud />;
}
