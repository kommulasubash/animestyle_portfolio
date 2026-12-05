'use client';

import { useUIState } from '@/stores/ui/useUIState';
import { EffectComposer, DepthOfField } from '@react-three/postprocessing';
import { useFrame } from '@react-three/fiber';
import { useRef, useEffect } from 'react';
import { qualityManager } from '@/game/performance/QualityManager';

export function EffectSystem() {
  const isPanelOpen = useUIState(s => s.isPanelOpen);
  const dofRef = useRef<any>(null);
  const enabledRef = useRef(true);
  const composerRef = useRef<any>(null);

  useEffect(() => {
    // Sync with the quality manager — disable postprocessing
    // when the device is on a low quality level.
    const unsub = qualityManager.subscribe((budget) => {
      enabledRef.current = budget.usePostprocessing;
    });
    return unsub;
  }, []);

  useFrame((state, delta) => {
    if (!dofRef.current) return;

    // Smoothly interpolate blur
    const targetFocalLength = (isPanelOpen && enabledRef.current) ? 0.05 : 0.0;
    const targetBokehScale = (isPanelOpen && enabledRef.current) ? 8 : 0;

    // Lerp values
    dofRef.current.focalLength += (targetFocalLength - dofRef.current.focalLength) * delta * 5;
    dofRef.current.bokehScale += (targetBokehScale - dofRef.current.bokehScale) * delta * 5;
  });

  // If postprocessing is disabled by the quality manager, render
  // nothing — the EffectComposer itself costs a render pass.
  if (!enabledRef.current && !isPanelOpen) {
    return null;
  }

  return (
    <EffectComposer
      ref={composerRef}
      multisampling={enabledRef.current ? 4 : 0}
      enabled={enabledRef.current || isPanelOpen}
    >
      <DepthOfField
        ref={dofRef}
        focusDistance={0.0}
        focalLength={0.0}
        bokehScale={0}
      />
    </EffectComposer>
  );
}
