// ============================================================
// SUBASH UNIVERSITY — HALL INTERACTION HOOK
// src/world/buildings/HallOfOrigins/hooks/useHallInteraction.ts
//
// Listens for the [E] key and routes to the correct panel
// based on which display the player is proximate to.
// Called useHallInteraction — not coupled to any specific
// display, fully data-driven from the store.
// ============================================================

'use client'

import { useEffect, useCallback } from 'react'
import { useThree } from '@react-three/fiber'
import { gsap } from 'gsap'
import { useHallStore } from '@/features/hallOfOrigins/stores/useHallStore'
import { INTERACTION_DISPLAYS } from '@/features/portfolio/data/hallOfOrigins'
import type { HallPanel } from '@/features/hallOfOrigins/stores/useHallStore'

export function useHallInteraction() {
  const hoveredDisplayId = useHallStore((s) => s.hoveredDisplayId)
  const activePanel = useHallStore((s) => s.activePanel)
  const openPanel = useHallStore((s) => s.openPanel)
  const closePanel = useHallStore((s) => s.closePanel)
  const markDisplayVisited = useHallStore((s) => s.markDisplayVisited)
  const { camera } = useThree()

  const handleInteract = useCallback(() => {
    // If panel is open, close it
    if (activePanel !== 'none') {
      closePanel()
      return
    }

    // If camera is transitioning (zooming), ignore interaction
    if (gsap.isTweening(camera)) return

    // If no display is hovered, nothing to do
    if (!hoveredDisplayId) return

    // Look up which panel this display triggers
    const display = INTERACTION_DISPLAYS.find((d) => d.id === hoveredDisplayId)
    if (!display) return

    openPanel(display.panelTarget as HallPanel)
    markDisplayVisited(display.id)
  }, [
    hoveredDisplayId,
    activePanel,
    openPanel,
    closePanel,
    markDisplayVisited,
    camera,
  ])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // [E] = interact
      if (e.code === 'KeyE' && !e.repeat) {
        handleInteract()
      }
      // [Escape] = close panel
      if (e.code === 'Escape' && activePanel !== 'none') {
        closePanel()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleInteract, activePanel, closePanel])

  return {
    hoveredDisplayId,
    activePanel,
    canInteract: !!hoveredDisplayId && activePanel === 'none' && !gsap.isTweening(camera),
  }
}
