import { useEffect, useRef } from 'react';
import { InteractionZone } from './InteractionZone';
import type { TriggerZoneConfig } from './types';
import { useUIState } from '@/stores/ui/useUIState';
import { useWorldState } from '@/stores/world/useWorldState';
import { InteractionType } from './InteractionComponent';

interface Props {
  zones: TriggerZoneConfig[];
}

export function InteractionSystem({ zones }: Props) {
  const openPanel = useUIState(state => state.openPanel);
  const setCameraMode = useWorldState(state => state.setCameraMode);
  const setFocusTarget = useWorldState(state => state.setFocusTarget);
  const isPanelOpen = useUIState(state => state.isPanelOpen);
  
  // We use a ref to hold the current nearest interaction ID to avoid re-rendering
  // the entire interaction system every time the player enters/exits a zone,
  // since only the specific InteractionZone needs to visually update.
  // Wait, we need it for the keydown event.
  const nearestInteractionIdRef = useRef<string | null>(null);
  
  // We subscribe to the store manually for the ref to keep the event listener fresh
  // without triggering a re-render.
  useEffect(() => {
    return useWorldState.subscribe((state) => {
      nearestInteractionIdRef.current = state.nearestInteractionId;
    });
  }, []);

  // Global Keydown Listener for 'E'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping = target?.isContentEditable || ['INPUT', 'SELECT', 'TEXTAREA'].includes(target?.tagName ?? '');

      if (!e.repeat && !isTyping && (e.key === 'e' || e.key === 'E') && !isPanelOpen) {
        const id = nearestInteractionIdRef.current;
        if (id) {
          const zone = zones.find(z => z.id === id);
          if (zone) {
            zone.onTrigger?.();
            setFocusTarget(zone.position);
            openPanel(zone.panelType, zone.panelContentId || '');
            setCameraMode('focused');
          }
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zones, isPanelOpen, openPanel, setCameraMode, setFocusTarget]);

  return (
    <>
      {zones.map((zone) => {
        return (
          <InteractionZone
            key={zone.id}
            position={zone.position}
            radius={zone.radius}
            interactable={{
              id: zone.id,
              type: 'BUILDING' as InteractionType,
              title: zone.label,
              description: '',
              promptText: 'View',
              onInteract: () => {} // Handled globally by the keydown listener now
            }}
          />
        );
      })}
    </>
  );
}
