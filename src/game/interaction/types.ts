export type { PanelType, InteractionType, Interactable, PanelData } from '@/lib/types';

export interface TriggerZoneConfig {
  id: string;
  label: string;               
  position: [number, number, number];
  radius: number;              
  panelType: import('@/lib/types').PanelType;
  panelContentId?: string;     
  cooldown?: number;           
  oneShot?: boolean;           
  onTrigger?: () => void;      
}

export interface TriggerZoneState {
  id: string;
  isNearby: boolean;
  hasBeenTriggered: boolean;
  lastTriggeredAt: number;
}
