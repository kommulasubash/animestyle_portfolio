'use client'

import { RigidBody } from '@react-three/rapier'
import { InstancedLampPosts } from '../environment/EnvironmentProps'

export function CampusGate() {
  return (
    <group position={[0, 0, 30]}>
      {/* Main arch structure */}
      <mesh castShadow receiveShadow position={[0, 3.5, 0]}>
        <boxGeometry args={[16, 7, 1.5]} />
        <meshStandardMaterial color="#f5f5f3" roughness={0.3} metalness={0.1} />
      </mesh>
      
      {/* Arch opening - dark interior */}
      <mesh position={[0, 2.5, 0.2]}>
        <boxGeometry args={[10, 5, 1]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
      
      {/* Left pillar */}
      <mesh castShadow receiveShadow position={[-6.5, 3.5, 0]}>
        <boxGeometry args={[2, 7, 2]} />
        <meshStandardMaterial color="#e8e8e8" roughness={0.25} metalness={0.15} />
      </mesh>
      
      {/* Right pillar */}
      <mesh castShadow receiveShadow position={[6.5, 3.5, 0]}>
        <boxGeometry args={[2, 7, 2]} />
        <meshStandardMaterial color="#e8e8e8" roughness={0.25} metalness={0.15} />
      </mesh>
      
      {/* Decorative top element */}
      <mesh castShadow position={[0, 7.5, 0]}>
        <boxGeometry args={[14, 1, 1.2]} />
        <meshStandardMaterial color="#d4d4d4" roughness={0.2} metalness={0.2} />
      </mesh>
      
      {/* University sign */}
      <group position={[0, 6.5, 0.8]}>
        <mesh>
          <boxGeometry args={[8, 1.5, 0.3]} />
          <meshStandardMaterial color="#0066cc" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Sign text placeholder */}
        <mesh position={[0, 0, 0.2]}>
          <planeGeometry args={[7.5, 1.2]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
      
      {/* Lamp posts */}
      <InstancedLampPosts
        lampPosts={[
          { position: [-8, 0, 0] },
          { position: [8, 0, 0] }
        ]}
      />
      
      {/* Gate collider */}
      <RigidBody type="fixed" colliders="cuboid">
        {/* Left collider */}
        <mesh visible={false} position={[-6.5, 3.5, 0]}>
          <boxGeometry args={[2, 7, 2]} />
        </mesh>
        {/* Right collider */}
        <mesh visible={false} position={[6.5, 3.5, 0]}>
          <boxGeometry args={[2, 7, 2]} />
        </mesh>
        {/* Top collider */}
        <mesh visible={false} position={[0, 7.5, 0]}>
          <boxGeometry args={[14, 1, 1.2]} />
        </mesh>
      </RigidBody>
    </group>
  )
}
