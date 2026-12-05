// src/game/npc/NPCSpawner.tsx
'use client';

import { useEffect } from 'react';
import { NPCController } from './NPCController';
import { NPC_DEFINITIONS } from './npcDefinitions';
import { npcRegistry } from './NPCManager';

export function NPCSpawner() {
  useEffect(() => {
    NPC_DEFINITIONS.forEach(def => npcRegistry.register(def));
    return () => {
      NPC_DEFINITIONS.forEach(def => npcRegistry.unregister(def.id));
    };
  }, []);

  return (
    <>
      {NPC_DEFINITIONS.map(def => (
        <NPCController
          key={def.id}
          modelId={def.modelId}
          initialState="idle"
          initialPosition={def.spawnPosition}
          initialRotation={def.spawnRotation}
          walkSpeed={def.walkSpeed}
          animationPhase={stableAnimationPhase(def.id)}
          ref={(el) => npcRegistry.setRef(def.id, el)}
        />
      ))}
    </>
  );
}

/** Stable per-NPC phase avoids identical footsteps after every mount. */
function stableAnimationPhase(id: string) {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  return (hash % 1000) / 1000;
}
