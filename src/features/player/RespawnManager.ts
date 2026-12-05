// src/game/player/RespawnManager.ts
import { RapierRigidBody } from '@react-three/rapier';

export class RespawnManager {
  static async executeRespawn(
    rigidBody: RapierRigidBody | null,
    spawnPosition: [number, number, number],
    setRespawning: (state: boolean) => void
  ) {
    if (!rigidBody) return;

    // 1. Freeze player and trigger fade to black UI
    setRespawning(true);

    // 2. Wait for fade out animation (assuming 500ms in UIOverlay)
    await new Promise((resolve) => setTimeout(resolve, 500));

    // 3. Teleport player and zero out physics velocities
    rigidBody.setTranslation({ x: spawnPosition[0], y: spawnPosition[1], z: spawnPosition[2] }, true);
    rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true);
    rigidBody.setAngvel({ x: 0, y: 0, z: 0 }, true);

    // 4. Wait a short moment to ensure physics engine catches up and settles
    await new Promise((resolve) => setTimeout(resolve, 200));

    // 5. Unfreeze player and trigger fade back in
    setRespawning(false);
  }
}
