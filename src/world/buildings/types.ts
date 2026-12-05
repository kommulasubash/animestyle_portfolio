import { PanelType, TriggerZoneConfig } from '@/game/interaction/types';

export type BuildingId =
  | 'main_entrance'
  | 'central_courtyard'
  | 'hall_of_origins'
  | 'ai_research_lab'
  | 'innovation_center'
  | 'founder_institute'
  | 'achievement_center';

export type BuildingState = 'unloaded' | 'exterior' | 'interior' | 'active';

export interface BuildingDefinition {
  id: BuildingId;
  displayName: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  exteriorRadius: number;      // LOD/culling radius
  interiorLoadRadius: number;  // load interior when player < this distance
  colliderSize: [number, number, number]; // box collider x,y,z
  contentPanelType: PanelType;
  triggerZones: TriggerZoneConfig[];
  portalEntrance?: [number, number, number]; // door position for E-to-enter
}

export interface BuildingRuntimeState {
  id: BuildingId;
  state: BuildingState;
  isVisible: boolean;
  isInteriorLoaded: boolean;
  currentLOD: 0 | 1 | 2;     // 0=full, 1=mid, 2=shell
}
