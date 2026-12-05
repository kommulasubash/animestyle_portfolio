// src/lib/eventSystem.ts
// A lightweight pub/sub event system for decoupled cross-system communication

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type EventHandler = (payload?: any) => void;

class EventSystem {
  private events: Record<string, EventHandler[]> = {};

  on = (event: string, handler: EventHandler) => {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(handler);
    return () => this.off(event, handler);
  }

  off = (event: string, handler: EventHandler) => {
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(h => h !== handler);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  emit = (event: string, payload?: any) => {
    if (!this.events[event]) return;
    this.events[event].forEach(handler => handler(payload));
  }
}

export const eventSystem = new EventSystem();

// Hook for React components to easily access the singleton
export function useEventSystem() {
  return eventSystem;
}
