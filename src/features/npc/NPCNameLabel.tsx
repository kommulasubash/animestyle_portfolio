// src/features/npc/NPCNameLabel.tsx
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { npcRegistry } from './NPCManager';
import { globalPlayerPosition } from '@/stores/game/playerState';

const NPC_DISPLAY_NAMES: Record<string, string> = {
  student: '🎓 Student',
  faculty: '📚 Professor',
  researcher: '🔬 Researcher',
  visitor: '🧳 Visitor',
  security: '🛡️ Security',
  maintenance: '🔧 Maintenance',
};

const _playerPos = new THREE.Vector3();

/**
 * Renders floating name labels above NPCs when the player is within range.
 * Throttled to 10Hz — labels don't need 60Hz updates, and the per-frame
 * distance + opacity math was paying a cost across all 30 NPCs.
 */
export function NPCNameLabels() {
  const labelsRef = useRef<Map<string, THREE.Group>>(new Map());
  const lastUpdate = useRef(0);

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (now - lastUpdate.current < 0.1) return; // 10Hz cap
    lastUpdate.current = now;

    _playerPos.copy(globalPlayerPosition);

    npcRegistry.npcs.forEach((npc, id) => {
      const labelGroup = labelsRef.current.get(id);
      if (!labelGroup) return;

      const dist = npc.position.distanceTo(_playerPos);
      const showLabel = dist < 12 && dist > 1.5 && npc.isLODActive;

      labelGroup.visible = showLabel;
      if (showLabel) {
        labelGroup.position.copy(npc.position);
        labelGroup.position.y += 2.8; // Float above head
        // Fade based on distance — closer = more opaque.
        // We only touch opacity if it actually changed.
        const opacity = THREE.MathUtils.clamp(1 - (dist - 3) / 9, 0.3, 1);
        const textMesh = labelGroup.children[0] as any;
        if (textMesh?.material) {
          if (Math.abs(textMesh.material.opacity - opacity) > 0.05) {
            textMesh.material.opacity = opacity;
          }
        }
      }
    });
  });

  return (
    <>
      {Array.from(npcRegistry.definitions.entries()).map(([id, def]) => {
        const displayName = NPC_DISPLAY_NAMES[def.type] || def.type;
        return (
          <group
            key={id}
            ref={(el) => {
              if (el) labelsRef.current.set(id, el);
            }}
            visible={false}
          >
            <Billboard follow>
              <Text
                fontSize={0.4}
                color="white"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.04}
                outlineColor="#000000"
                font="/fonts/Inter-Bold.woff"
              >
                {displayName}
              </Text>
            </Billboard>
          </group>
        );
      })}
    </>
  );
}
