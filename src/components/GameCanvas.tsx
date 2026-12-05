'use client'

import { KeyboardControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Experience } from '@/game/Experience'
import { PerformanceController, Prewarm, adaptivePixelRatio } from '@/game/performance'

// Keyboard control mapping
const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'run', keys: ['ShiftLeft', 'ShiftRight'] },
  { name: 'jump', keys: ['Space'] },
]

// The Canvas's `dpr` is set from the adaptive controller on first
// mount, so leave it as `[1, 1]` here; the PerformanceController
// will call `renderer.setPixelRatio(...)` once it has measured.
export function GameCanvas() {
  return (
    <KeyboardControls map={keyboardMap}>
      <Canvas
        shadows
        dpr={[adaptivePixelRatio.resolveEffectivePixelRatio(), adaptivePixelRatio.resolveEffectivePixelRatio()]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{ fov: 50, near: 0.5, far: 500, position: [0, 5, 25] }}
        onCreated={({ gl }) => {
          // Set the initial pixel ratio based on the device. The
          // PerformanceController will refine this over time.
          gl.setPixelRatio(adaptivePixelRatio.resolveEffectivePixelRatio());
        }}
      >
        <color attach="background" args={['#0a0f1a']} />
        <fog attach="fog" args={['#0a0f1a', 60, 150]} />
        <PerformanceController />
        <Prewarm />
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>
    </KeyboardControls>
  )
}
