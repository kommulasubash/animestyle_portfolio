import { create } from 'zustand'
import { PanelType } from '@/lib/types'
import { eventSystem } from '@/lib/eventSystem'

/**
 * Manages UI overlays and panels.
 */
interface UIState {
  isPanelOpen: boolean
  activePanelType: PanelType | null
  activePanelContentId: string | null
  openPanel: (type: PanelType, contentId: string) => void
  closePanel: () => void
}

export const useUIState = create<UIState>((set) => ({
  isPanelOpen: false,
  activePanelType: null,
  activePanelContentId: null,
  openPanel: (type, contentId) => set({ 
    isPanelOpen: true,
    activePanelType: type, 
    activePanelContentId: contentId 
  }),
  closePanel: () => {
    set({ 
      isPanelOpen: false,
      activePanelType: null, 
      activePanelContentId: null 
    })
    eventSystem.emit('panel:close')
  },
}))
