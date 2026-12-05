export type InteractionType = 
  | 'BUILDING' 
  | 'NPC' 
  | 'BENCH' 
  | 'COMPUTER' 
  | 'BOARD' 
  | 'DOOR' 
  | 'TERMINAL' 
  | 'PROJECT_DISPLAY';

export interface Interactable {
  id: string;
  type: InteractionType;
  title: string;
  description: string;
  promptText?: string; // Custom prompt (e.g., "Enter", "Read", "Sit"). Defaults to "Interact"
  
  // Callbacks
  onInteract: () => void;
  onEnter?: () => void;
  onExit?: () => void;
}
