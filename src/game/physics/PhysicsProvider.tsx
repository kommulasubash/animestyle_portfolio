'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Physics, useRapier } from '@react-three/rapier'

interface PhysicsProviderProps {
  children: React.ReactNode
}

export function PhysicsProvider({ children }: PhysicsProviderProps) {

  return (
    <Physics
      gravity={[0, -9.81, 0]}
      debug={false}
      timeStep={1 / 60}
    >
      <PhysicsProbe />
      {children}
    </Physics>
  )
}

/**
 * Periodically writes the active rigid body count to a global
 * window field so the PerformanceMonitor can read it without
 * importing Rapier internals. This is a no-op for the simulation
 * itself; the count is updated at most a few times per second.
 */
function PhysicsProbe() {
  const { world } = useRapier();
  const lastSample = useRef(0);

  useFrame(({ clock }) => {
    if (clock.elapsedTime - lastSample.current < 0.5) return;
    lastSample.current = clock.elapsedTime;

    try {
      const bodies = (world as unknown as { bodies?: { len?: () => number; size?: number } }).bodies;
      const count = typeof bodies?.len === 'function' ? bodies.len() : bodies?.size ?? 0;
      (window as unknown as { __rapierBodyCount?: number }).__rapierBodyCount = count;
    } catch {
      // Rapier's internal count is diagnostic only.
    }
  });

  return null;
}
