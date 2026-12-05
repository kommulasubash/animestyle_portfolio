import { Text, Billboard } from '@react-three/drei'
import { Suspense } from 'react'
import { RigidBody, CylinderCollider } from '@react-three/rapier'
import { ShivaStatue } from '../campus/ShivaStatue'


export function Courtyard({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Plaza Base (Raised effect so it sits on top of grass) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <ringGeometry args={[13, 15, 64]} />
        <meshStandardMaterial color="#bdc3c7" roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} receiveShadow>
        <circleGeometry args={[13, 64]} />
        <meshStandardMaterial color="#ecf0f1" roughness={0.8} />
      </mesh>
      
      {/* Innovation Fountain (Upgraded) */}
      <group position={[0, 0.02, 0]}>
        {/* Fountain Collider — prevent walking through */}
        <RigidBody type="fixed" colliders={false}>
          <CylinderCollider args={[2.5, 4.2]} position={[0, 2.5, 0]} />
        </RigidBody>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[4, 4, 1, 32]} />
          <meshStandardMaterial color="#2c3e50" roughness={0.7} />
        </mesh>
        
        {/* Removed Center Pillar & Geometric Nodes */}
        {/* Lord Shiva Statue replacing the center diamond */}
        <ShivaStatue 
          position={[0, 1.0, 0]} 
          scale={1.8} 
          rotationY={0} 
        />
        
        {/* Water Pool */}
        <mesh position={[0, 0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[3.8, 32]} />
          <meshStandardMaterial color="#3498db" transparent opacity={0.9} roughness={0.1} />
        </mesh>

        <Suspense fallback={null}>
          <Billboard follow>
            <Text position={[0, 6, 0]} fontSize={1.5} color="white" outlineWidth={0.1} outlineColor="black">
              CENTRAL COURTYARD
            </Text>
          </Billboard>
        </Suspense>
      </group>
    </group>
  )
}
