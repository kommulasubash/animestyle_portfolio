import { create } from 'zustand'
import { TriggerZoneConfig } from '@/game/interaction/types'
import { BuildingId, BuildingRuntimeState } from '@/world/buildings/types'

/**
 * Manages the 3D world, camera, and world interactions.
 */
interface WorldState {
  // Camera state
  cameraMode: 'exploration' | 'focused' | 'dialogue' | 'cinematic' | 'interior' | 'portfolio'
  setCameraMode: (mode: 'exploration' | 'focused' | 'dialogue' | 'cinematic' | 'interior' | 'portfolio') => void
  focusTarget: [number, number, number] | null
  setFocusTarget: (target: [number, number, number] | null) => void
  
  // Interaction state
  nearestInteractionId: string | null
  setNearestInteraction: (id: string | null) => void
  interactionZones: TriggerZoneConfig[]
  setInteractionZones: (zones: TriggerZoneConfig[]) => void
  
  // Buildings state
  buildingStates: Partial<Record<BuildingId, BuildingRuntimeState>>
  updateBuildingState: (id: BuildingId, state: Partial<BuildingRuntimeState>) => void
}

export const useWorldState = create<WorldState>((set) => ({
  // Camera
  cameraMode: 'exploration',
  setCameraMode: (mode) => set({ cameraMode: mode }),
  focusTarget: null,
  setFocusTarget: (target) => set({ focusTarget: target }),
  
  // Interaction
  nearestInteractionId: null,
  setNearestInteraction: (id) => set({ nearestInteractionId: id }),
  interactionZones: [],
  setInteractionZones: (zones) => set({ interactionZones: zones }),
  
  // Buildings
  buildingStates: {},
  updateBuildingState: (id, state) => set(s => ({
    buildingStates: {
      ...s.buildingStates,
      [id]: { ...s.buildingStates[id], ...state } as BuildingRuntimeState,
    },
  })),
}))
