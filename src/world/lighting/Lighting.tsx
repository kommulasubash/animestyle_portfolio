'use client'

import { ContactShadows } from '@react-three/drei'
import { useEffect, useState } from 'react'
import { qualityManager } from '@/game/performance/QualityManager'

export function Lighting() {
  const [contactShadowsEnabled, setContactShadowsEnabled] = useState(true);
  const [shadowRes, setShadowRes] = useState(1024);
  const [contactShadowsRes, setContactShadowsRes] = useState(512);

  useEffect(() => {
    // Adapt to the active quality level.
    const unsub = qualityManager.subscribe((budget) => {
      setContactShadowsEnabled(budget.useContactShadows);
      const sr = Math.round(1024 * budget.shadowResolutionScale);
      setShadowRes(sr > 0 ? sr : 256);
      setContactShadowsRes(budget.useContactShadows ? Math.round(512 * budget.shadowResolutionScale) : 128);
    });
    return unsub;
  }, []);

  return (
    <>
      {/* Global Sun - Warm, bright anime-style daylight. Shadow
          resolution is scaled by the active quality level. */}
      <directionalLight
        castShadow
        position={[60, 100, 30]}
        intensity={1.8}
        color="#fffaee"
        shadow-mapSize={[shadowRes, shadowRes]}
        shadow-camera-far={200}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
        shadow-bias={-0.0005}
      />

      {/* Ambient Fill - Vibrant blue sky bounce */}
      <ambientLight intensity={0.6} color="#a0d8ef" />

      {/* Hemisphere light for natural sky/ground gradient */}
      <hemisphereLight
        args={['#a0d8ef', '#8b7355', 0.5]}
      />

      {/* Ground Shadows (Stylized, slightly deeper) — disabled on
          LOW quality to save a 512-res render target per frame. */}
      {contactShadowsEnabled && (
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.7}
          scale={150}
          blur={2}
          far={20}
          resolution={contactShadowsRes}
          color="#1a202c"
          frames={1}
        />
      )}
    </>
  )
}

