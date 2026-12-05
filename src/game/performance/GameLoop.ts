// ============================================================
// SUBASH UNIVERSITY — FIXED-STEPPED GAME LOOP
// src/game/performance/GameLoop.ts
//
// A deterministic, frame-rate-independent update loop. The
// render loop runs as fast as the browser allows; the gameplay
// (NPC AI, distance classification, animation decisions) is
// fixed at a chosen Hz. Optional catch-up cap to prevent spiral
// of death on slow frames.
// ============================================================

export type TickHandler = (delta: number, elapsed: number) => void;

interface SubsystemConfig {
  name: string;
  hz: number;
  handler: TickHandler;
  /** If true, the subsystem is allowed to run multiple times in one
   *  frame to keep up with the wall clock. */
  allowCatchUp?: boolean;
}

class GameLoop {
  private subsystems: Map<string, SubsystemConfig> = new Map();
  private accumulators: Map<string, number> = new Map();
  private lastNow = 0;
  private elapsed = 0;
  private running = false;
  private maxStepsPerFrame = 5;

  register(config: SubsystemConfig): () => void {
    this.subsystems.set(config.name, config);
    this.accumulators.set(config.name, 0);
    return () => {
      this.subsystems.delete(config.name);
      this.accumulators.delete(config.name);
    };
  }

  setHz(name: string, hz: number): void {
    const s = this.subsystems.get(name);
    if (s) s.hz = hz;
  }

  start(): void {
    this.running = true;
    this.lastNow = performance.now();
  }

  stop(): void {
    this.running = false;
  }

  /**
   * Call from the R3F useFrame tick. `frameDelta` should be the
   * clamped real-time delta (in seconds) for the current frame.
   * Returns the list of subsystems that ticked this frame.
   */
  tick(frameDelta: number): string[] {
    if (!this.running) return [];
    const now = performance.now();
    const realDelta = (now - this.lastNow) / 1000;
    this.lastNow = now;
    // Clamp pathological deltas (alt-tab, GC pause).
    const dt = Math.min(realDelta, 0.1);
    this.elapsed += dt;

    const ticked: string[] = [];
    for (const [name, s] of this.subsystems) {
      if (s.hz <= 0) continue;
      const period = 1 / s.hz;
      const acc = (this.accumulators.get(name) ?? 0) + dt;
      let steps = 0;
      while (acc >= period && steps < this.maxStepsPerFrame) {
        if (s.allowCatchUp) {
          s.handler(period, this.elapsed);
          ticked.push(name);
        } else {
          // Non-catchup subsystems only fire once even if multiple periods elapsed.
          s.handler(dt, this.elapsed);
          this.accumulators.set(name, 0);
          ticked.push(name);
          break;
        }
        this.accumulators.set(name, acc - period);
        acc - period; // keep linter happy
        steps++;
      }
      if (s.allowCatchUp) {
        this.accumulators.set(name, acc);
      } else if (steps === 0) {
        this.accumulators.set(name, acc);
      }
    }
    return ticked;
  }

  getElapsed(): number {
    return this.elapsed;
  }
}

export const gameLoop = new GameLoop();
