// src/world/WorldBounds.tsx
'use client';

import { CuboidCollider } from '@react-three/rapier';
import { WORLD_CONFIG } from './config';

const isDebug = process.env.NODE_ENV === 'development';

export function WorldBounds() {
  const { minX, maxX, minZ, maxZ } = WORLD_CONFIG.bounds;

  // Calculate dimensions and centers
  const widthX = maxX - minX;
  const widthZ = maxZ - minZ;
  
  const centerX = (minX + maxX) / 2;
  const centerZ = (minZ + maxZ) / 2;

  // Very tall walls to prevent jumping over
  const height = 100;
  const thickness = 2; // Thickness of the wall
  const halfHeight = height / 2;

  // Positioning
  // North Wall (+Z)
  const northPos: [number, number, number] = [centerX, halfHeight, maxZ + thickness / 2];
  const northArgs: [number, number, number] = [widthX / 2, halfHeight, thickness / 2];

  // South Wall (-Z)
  const southPos: [number, number, number] = [centerX, halfHeight, minZ - thickness / 2];
  const southArgs: [number, number, number] = [widthX / 2, halfHeight, thickness / 2];

  // East Wall (+X)
  const eastPos: [number, number, number] = [maxX + thickness / 2, halfHeight, centerZ];
  const eastArgs: [number, number, number] = [thickness / 2, halfHeight, widthZ / 2];

  // West Wall (-X)
  const westPos: [number, number, number] = [minX - thickness / 2, halfHeight, centerZ];
  const westArgs: [number, number, number] = [thickness / 2, halfHeight, widthZ / 2];

  // Debug visualizer
  const DebugWall = ({ position, args }: { position: [number, number, number], args: [number, number, number] }) => {
    if (!isDebug) return null;
    return (
      <mesh position={position}>
        <boxGeometry args={[args[0] * 2, args[1] * 2, args[2] * 2]} />
        <meshBasicMaterial color="red" wireframe transparent opacity={0.2} />
      </mesh>
    );
  };

  return (
    <group>
      {/* North Wall */}
      <CuboidCollider position={northPos} args={northArgs} />
      <DebugWall position={northPos} args={northArgs} />

      {/* South Wall */}
      <CuboidCollider position={southPos} args={southArgs} />
      <DebugWall position={southPos} args={southArgs} />

      {/* East Wall */}
      <CuboidCollider position={eastPos} args={eastArgs} />
      <DebugWall position={eastPos} args={eastArgs} />

      {/* West Wall */}
      <CuboidCollider position={westPos} args={westArgs} />
      <DebugWall position={westPos} args={westArgs} />

      {/* Debug Kill Plane */}
      {isDebug && (
        <mesh position={[centerX, WORLD_CONFIG.killPlaneY, centerZ]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[widthX, widthZ]} />
          <meshBasicMaterial color="darkred" transparent opacity={0.5} wireframe />
        </mesh>
      )}
    </group>
  );
}
