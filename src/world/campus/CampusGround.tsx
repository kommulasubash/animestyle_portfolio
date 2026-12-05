'use client'

import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { WORLD_CONFIG } from '../config'

const { minX, maxX, minZ, maxZ } = WORLD_CONFIG.bounds
const groundWidth = maxX - minX + 20
const groundDepth = maxZ - minZ + 20
const groundCenter: [number, number, number] = [(minX + maxX) / 2, -0.1, (minZ + maxZ) / 2]

export function CampusGround() {
  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[groundWidth / 2, 0.1, groundDepth / 2]} position={groundCenter} />
        {/* Main stylized grass plane */}
        <mesh 
          receiveShadow 
          rotation={[-Math.PI / 2, 0, 0]} 
          position={[groundCenter[0], 0, groundCenter[2]]}
        >
          <planeGeometry args={[groundWidth, groundDepth]} />
          <meshStandardMaterial 
            color="#2E8B57" // Vibrant green from aesthetic guide
            roughness={1.0}
            metalness={0}
            flatShading
          />
        </mesh>
      </RigidBody>
    </group>
  )
}
