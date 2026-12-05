// ============================================================
// SUBASH UNIVERSITY — HALL OF ORIGINS STORE SLICE
// src/store/useHallStore.ts
//
// Zustand store for the Hall of Origins building system.
// Follows CLAUDE.md: single source of truth, no derived values,
// clean selectors.
// ============================================================

import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'


// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────

export type HallPanel = 'none' | 'about' | 'timeline' | 'education' | 'goals'

export interface HallCameraState {
  /** True when player is inside the building */
  isInsideHall: boolean
  /** True when camera has adjusted for interior view */
  hasAdjustedCamera: boolean
  /** The active focus look-at target while inside */
  focusTarget: [number, number, number] | null
}

export interface HallDoorState {
  /** 'closed' | 'opening' | 'open' | 'closing' */
  status: 'closed' | 'opening' | 'open' | 'closing'
  /** True once the entrance animation has played on first visit */
  hasEnteredOnce: boolean
}

interface HallStore {
  // ── UI State ──────────────────────────────────────────────
  /** Which panel is currently open, or 'none' */
  activePanel: HallPanel
  /** Which display the player is proximate to */
  hoveredDisplayId: string | null

  // ── Building State ────────────────────────────────────────
  door: HallDoorState
  camera: HallCameraState
  /** IDs of displays the player has already interacted with */
  visitedDisplayIds: Set<string>

  // ── Timeline State ────────────────────────────────────────
  /** Index of the currently highlighted timeline entry */
  activeTimelineIndex: number
  /** Whether the timeline animation has played */
  timelineHasAnimated: boolean

  // ── Actions ───────────────────────────────────────────────
  openPanel: (panel: HallPanel) => void
  closePanel: () => void

  setHoveredDisplay: (id: string | null) => void
  markDisplayVisited: (id: string) => void

  playerEnterHall: () => void
  playerExitHall: () => void

  setDoorStatus: (status: HallDoorState['status']) => void

  setActiveTimelineIndex: (index: number) => void
  markTimelineAnimated: () => void

  resetHall: () => void
}

// ─────────────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────────────

const INITIAL_STATE = {
  activePanel: 'none' as HallPanel,
  hoveredDisplayId: null,
  door: {
    status: 'closed' as const,
    hasEnteredOnce: false,
  },
  camera: {
    isInsideHall: false,
    hasAdjustedCamera: false,
    focusTarget: null,
  },
  visitedDisplayIds: new Set<string>(),
  activeTimelineIndex: 0,
  timelineHasAnimated: false,
}

// ─────────────────────────────────────────────────────────────
// STORE
// ─────────────────────────────────────────────────────────────

export const useHallStore = create<HallStore>()(
  subscribeWithSelector((set, get) => ({
    ...INITIAL_STATE,

    openPanel: (panel) => {
      set({ activePanel: panel })
    },

    closePanel: () => {
      set({ activePanel: 'none' })
    },

    setHoveredDisplay: (id) => set({ hoveredDisplayId: id }),

    markDisplayVisited: (id) => {
      const visited = new Set(get().visitedDisplayIds)
      visited.add(id)
      set({ visitedDisplayIds: visited })
    },

    playerEnterHall: () => {
      set({
        camera: {
          isInsideHall: true,
          hasAdjustedCamera: false,
          focusTarget: [0, 2, 60],
        },
        door: {
          ...get().door,
          hasEnteredOnce: true,
        },
      })
    },

    playerExitHall: () => {
      set({
        camera: {
          isInsideHall: false,
          hasAdjustedCamera: false,
          focusTarget: null,
        },
        activePanel: 'none',
        hoveredDisplayId: null,
      })
    },

    setDoorStatus: (status) =>
      set({ door: { ...get().door, status } }),

    setActiveTimelineIndex: (index) =>
      set({ activeTimelineIndex: index }),

    markTimelineAnimated: () =>
      set({ timelineHasAnimated: true }),

    resetHall: () =>
      set({
        ...INITIAL_STATE,
        visitedDisplayIds: new Set<string>(),
      }),
  }))
)

// ─────────────────────────────────────────────────────────────
// SELECTORS (memoized via subscribeWithSelector)
// ─────────────────────────────────────────────────────────────

export const selectActivePanel = (s: HallStore) => s.activePanel
export const selectIsInsideHall = (s: HallStore) => s.camera.isInsideHall
export const selectDoorStatus = (s: HallStore) => s.door.status
export const selectHoveredDisplayId = (s: HallStore) => s.hoveredDisplayId
export const selectIsPanelOpen = (s: HallStore) => s.activePanel !== 'none'
export const selectVisitedDisplayIds = (s: HallStore) => s.visitedDisplayIds
export const selectActiveTimelineIndex = (s: HallStore) => s.activeTimelineIndex
