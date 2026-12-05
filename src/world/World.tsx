'use client'

import { Suspense } from 'react'

import { CampusLayout } from './campus/CampusLayout'
import { InteractionSystem } from '@/game/interaction/InteractionSystem'
import { BuildingManager } from './buildings/BuildingManager'
import { BUILDING_DEFINITIONS } from './buildings/buildingDefinitions'
import { useWorldState } from '@/stores/world/useWorldState'
import { useEffect, useMemo } from 'react'
import { WorldBounds } from './WorldBounds'

export function World() {
  const setInteractionZones = useWorldState((s) => s.setInteractionZones)
  
  const allZones = useMemo(() => {
    return BUILDING_DEFINITIONS.flatMap(b => b.triggerZones)
  }, [])

  useEffect(() => {
    setInteractionZones(allZones)
  }, [allZones, setInteractionZones])
  
  return (
    <group>
      <WorldBounds />
      
      {/* Static ground, terrain, paths, and spawn marker */}
      <CampusLayout />
      
      {/* Dynamic Buildings with LOD and Colliders */}
      <Suspense fallback={null}>
        <BuildingManager />
      </Suspense>
      
      {/* Interaction System */}
      <InteractionSystem zones={allZones} />
      
      {/* Visual guide markers for interaction zones */}
      {allZones.map(zone => (
        <GuideMarker key={zone.id} position={zone.position} label={zone.label} />
      ))}
    </group>
  )
}

function GuideMarker({ position, label }: { position: [number, number, number], label: string }) {
  return (
    <group position={position}>
      {/* Ground ring */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 2, 32]} />
        <meshBasicMaterial 
          color="#00d4ff" 
          transparent 
          opacity={0.15}
          side={2}
        />
      </mesh>
    </group>
  )
}
