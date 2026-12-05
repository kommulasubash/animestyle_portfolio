import { useRef } from 'react';
import { GroupProps } from '@react-three/fiber';
import { Interactable } from './InteractionComponent';
import { useWorldState } from '@/stores/world/useWorldState';
import { useUIState } from '@/stores/ui/useUIState';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider } from '@react-three/rapier';

interface InteractionZoneProps extends GroupProps {
  interactable: Interactable;
  radius: number;
}

export const InteractionZone = ({ interactable, radius, children, ...props }: InteractionZoneProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  
  const nearestInteractionId = useWorldState(s => s.nearestInteractionId);
  const setNearestInteraction = useWorldState(s => s.setNearestInteraction);
  const isPanelOpen = useUIState(s => s.isPanelOpen);
  
  const isTargeted = nearestInteractionId === interactable.id;
  const isFocused = isTargeted && isPanelOpen;

  useFrame((state, delta) => {
    if (haloRef.current) {
      // Pulse animation
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      haloRef.current.scale.set(scale, scale, scale);
      
      const mat = haloRef.current.material as THREE.MeshBasicMaterial;
      const targetOpacity = isTargeted && !isFocused ? 0.6 : 0;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, targetOpacity, 12, delta);
    }
  });

  return (
    <group ref={groupRef} {...props}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider 
          args={[radius, 2, radius]} 
          sensor 
          onIntersectionEnter={() => setNearestInteraction(interactable.id)}
          onIntersectionExit={() => setNearestInteraction(null)}
        />
      </RigidBody>
      
      {children}
      
      {/* Ambient Halo */}
      <mesh ref={haloRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[Math.max(0.5, radius - 0.3), radius, 32]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};
