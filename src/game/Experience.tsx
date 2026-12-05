'use client'

import { Suspense } from 'react'

import { PhysicsProvider } from './physics/PhysicsProvider'
import { CameraRig } from './camera/CameraRig'
import { Player } from '@/features/player/Player'
import { SceneManager } from './scene/SceneManager'
import { World } from '@/world/World'
import { Lighting } from '@/world/lighting/Lighting'
import { NPCManager } from '@/features/npc/NPCManager'
import { NPCSpawner } from '@/features/npc/NPCSpawner'
import { NPCInteraction } from '@/features/npc/NPCInteraction'
import { NPCNameLabels } from '@/features/npc/NPCNameLabel'
import { CherryBlossomParticles } from '@/world/environment/CherryBlossomParticles'

export function Experience() {
  return (
    <>
      <Lighting />
      <PhysicsProvider>
        <World />
        <Player />
        <CameraRig />
        
        <NPCManager />
        <Suspense fallback={null}>
          <NPCSpawner />
        </Suspense>
        <NPCInteraction />
        <NPCNameLabels />

        {/* Ambient particles for atmosphere */}
        <CherryBlossomParticles position={[0, 8, 0]} count={60} radius={30} />
      </PhysicsProvider>
      <SceneManager />
    </>
  )
}

