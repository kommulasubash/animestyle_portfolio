'use client';

import { useEffect } from 'react';
import { useGameState } from '@/stores/game/useGameState';
import { useUIState } from '@/stores/ui/useUIState';
import { useWorldState } from '@/stores/world/useWorldState';
import { useEventSystem } from '@/lib/eventSystem';

export function SceneManager() {
  const { on } = useEventSystem();
  const openPanel = useUIState(s => s.openPanel);
  const isPanelOpen = useUIState(s => s.isPanelOpen);
  const setPlayerFrozen = useGameState(s => s.setPlayerFrozen);
  const setCameraMode = useWorldState(s => s.setCameraMode);
  const setNearestInteraction = useWorldState(s => s.setNearestInteraction);

  useEffect(() => {
    // Listen for interaction trigger from InteractionSystem
    const unsubInteract = on('interaction:trigger', (payload) => {
      openPanel(payload.panelType, payload.contentId);
    });

    const unsubPanelClose = on('panel:close', () => {
      setCameraMode('exploration');
      setNearestInteraction(null);
    });

    return () => {
      unsubInteract();
      unsubPanelClose();
    };
  }, [on, openPanel, setCameraMode, setNearestInteraction]);

  // Freeze player when panel is open
  useEffect(() => {
    setPlayerFrozen(isPanelOpen);
  }, [isPanelOpen, setPlayerFrozen]);

  return null;
}
