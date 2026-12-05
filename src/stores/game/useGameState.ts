import { create } from 'zustand'

/**
 * Manages core game lifecycle and player state.
 */
interface GameState {
  // Loading state
  isLoading: boolean
  setLoading: (loading: boolean) => void
  
  // Player state
  isPlayerFrozen: boolean
  setPlayerFrozen: (frozen: boolean) => void
  isRespawning: boolean
  setRespawning: (respawning: boolean) => void
}

export const useGameState = create<GameState>((set) => ({
  // Loading
  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),
  
  // Player
  isPlayerFrozen: false,
  setPlayerFrozen: (frozen) => set({ isPlayerFrozen: frozen }),
  isRespawning: false,
  setRespawning: (respawning: boolean) => set({ isRespawning: respawning }),
}))
