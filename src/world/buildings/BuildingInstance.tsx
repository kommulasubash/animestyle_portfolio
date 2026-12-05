'use client';

import { Suspense } from 'react';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { BuildingDefinition } from './types';
import { useWorldState } from '@/stores/world/useWorldState';
import { 
  BuildingVisual, 
  MainEntranceVisual, 
  FounderInstituteVisual,
  COLORS
} from '@/world/campus/Buildings';

// Hall of Origins — production components
import { HallExterior } from '@/features/hallOfOrigins/components/HallExterior';
import { HallInterior } from '@/features/hallOfOrigins/components/HallInterior';
import { HallDoor } from '@/features/hallOfOrigins/components/HallDoor';


interface Props {
  definition: BuildingDefinition;
}

export function BuildingInstance({ definition }: Props) {
  const state = useWorldState(s => s.buildingStates[definition.id]);
  
  // Destructure position
  const [x, y, z] = definition.position;
  const [cx, cy, cz] = definition.colliderSize;

  // Render placeholder wireframe buildings
  // Later we'll load GLB models based on currentLOD
  const isVisible = state?.isVisible ?? false;

  const renderVisual = () => {
    if (!isVisible) return null;

    switch (definition.id) {
      case 'main_entrance':
        return <MainEntranceVisual />;
      case 'founder_institute':
        return <FounderInstituteVisual />;
      case 'hall_of_origins':
        return (
          <Suspense fallback={<BuildingVisual size={definition.colliderSize} color={COLORS.origins} label={definition.displayName} />}>
            {/* The exterior shell */}
            <HallExterior />
            {/* The interior only renders when the player is close enough (LOD check) */}
            {state?.isInteriorLoaded && <HallInterior />}
            {/* The automatic door and its sensor */}
            <HallDoor entranceZ={-15} />
          </Suspense>
        );
      case 'ai_research_lab':
        return <BuildingVisual size={definition.colliderSize} color={COLORS.aiLab} label={definition.displayName} />;
      case 'innovation_center':
        return <BuildingVisual size={definition.colliderSize} color={COLORS.innovation} label={definition.displayName} />;
      case 'achievement_center':
        return <BuildingVisual size={definition.colliderSize} color={COLORS.achievement} label={definition.displayName} />;
      default:
        return <BuildingVisual size={definition.colliderSize} color="#4A5568" label={definition.displayName} />;
    }
  };

  // Main entrance uses separate pillar + arch colliders to leave the walkable archway open
  const renderColliders = () => {
    if (definition.id === 'main_entrance') {
      return (
        <RigidBody type="fixed" colliders={false}>
          {/* Left Pillar */}
          <CuboidCollider args={[2, 4, 2]} position={[-8, 4, 0]} />
          {/* Right Pillar */}
          <CuboidCollider args={[2, 4, 2]} position={[8, 4, 0]} />
          {/* Top Arch */}
          <CuboidCollider args={[10, 1, 2]} position={[0, 9, 0]} />
        </RigidBody>
      );
    }

    if (definition.id === 'founder_institute') {
      return (
        <RigidBody type="fixed" colliders={false}>
          {/* Elevated Base Platform */}
          <CuboidCollider args={[25, 5, 25]} position={[0, 5, 0]} />
          {/* Main Penthouse Building */}
          <CuboidCollider args={[20, 10, 20]} position={[0, 20, 0]} />
        </RigidBody>
      );
    }

    if (definition.id === 'hall_of_origins') {
      const halfW = 22;
      const halfD = 18;
      const h = 5; // half height
      return (
        <RigidBody type="fixed" colliders={false}>
          {/* Back wall (north) */}
          <CuboidCollider args={[halfW, h, 0.5]} position={[0, h, halfD]} />
          {/* East wall */}
          <CuboidCollider args={[0.5, h, halfD]} position={[halfW, h, 0]} />
          {/* West wall */}
          <CuboidCollider args={[0.5, h, halfD]} position={[-halfW, h, 0]} />
          {/* Front wall - left solid panel */}
          <CuboidCollider args={[7.5, h, 0.5]} position={[-14.5, h, -halfD]} />
          {/* Front wall - right solid panel */}
          <CuboidCollider args={[7.5, h, 0.5]} position={[14.5, h, -halfD]} />
          {/* Front wall - left alcove */}
          <CuboidCollider args={[0.5, h, 1.5]} position={[-7.1, h, -16.5]} />
          {/* Front wall - right alcove */}
          <CuboidCollider args={[0.5, h, 1.5]} position={[7.1, h, -16.5]} />
          {/* Floor Plinth */}
          <CuboidCollider args={[halfW + 1, 0.5, halfD + 1]} position={[0, 0.5, 0]} />
          {/* Entrance Stair Ramp */}
          <CuboidCollider 
            args={[7, 0.1, 1.25]} 
            position={[0, 0.6, -19.6]} 
            rotation={[-Math.atan2(0.8, 2.2), 0, 0]} 
          />
        </RigidBody>
      );
    }

    // Standard box collider for other buildings
    return (
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[cx / 2, cy / 2, cz / 2]} position={[0, cy / 2, 0]} />
      </RigidBody>
    );
  };

  const [rx, ry, rz] = definition.rotation || [0, 0, 0];

  return (
    <group position={[x, y, z]} rotation={[rx, ry, rz]}>
      {/* Visual Mesh placeholder */}
      {renderVisual()}

      {/* Physics Colliders */}
      {renderColliders()}
    </group>
  );
}
