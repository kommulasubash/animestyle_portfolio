import { useMemo, Suspense } from 'react'
import * as THREE from 'three'
import { RigidBody, CylinderCollider } from '@react-three/rapier'
import { Detailed, useGLTF, Clone } from '@react-three/drei'

// Preload the custom models
useGLTF.preload('/assets/models/tree_cherry.glb')
useGLTF.preload('/assets/models/tree_crimson.glb')

interface StylizedTreeProps {
  position: [number, number, number]
  scale?: number
  rotationY?: number
  variant?: 'green' | 'autumn' | 'cherry' | 'pine'
}

const COLORS = {
  green: ['#4ade80', '#22c55e', '#16a34a'],
  autumn: ['#fb923c', '#f97316', '#ea580c'],
  cherry: ['#fbcfe8', '#f9a8d4', '#f472b6'],
  pine: ['#166534', '#14532d', '#064e3b'],
  trunk: '#78350f',
}

const trunkGeo = new THREE.CylinderGeometry(0.3, 0.5, 3, 6)
const trunkMat = new THREE.MeshStandardMaterial({ color: COLORS.trunk, roughness: 0.9 })
const canopyGeo = new THREE.IcosahedronGeometry(1, 1)
const canopyGeoLow = new THREE.IcosahedronGeometry(1, 0)

const canopyMats: Record<string, THREE.MeshStandardMaterial> = {}
Object.values(COLORS).flat().forEach(color => {
  if (color !== COLORS.trunk && !canopyMats[color]) {
    canopyMats[color] = new THREE.MeshStandardMaterial({ color, roughness: 0.8, flatShading: true })
  }
})

// Custom model loader using optimized Clone
function CustomTreeModel({ modelPath, scale }: { modelPath: string, scale: number }) {
  const { scene } = useGLTF(modelPath)
  // Disable receiveShadow on trees for massive performance gains, keep castShadow.
  // The offset [0, 0, 0] is used now. If they float, adjust later.
  return <Clone object={scene} scale={scale * 0.5} position={[0, -0.5, 0]} castShadow receiveShadow={false} />
}

export function StylizedTree({ position, scale = 1, rotationY = 0, variant = 'green' }: StylizedTreeProps) {
  // If variant is cherry or autumn, use the custom models
  if (variant === 'cherry' || variant === 'autumn') {
    const modelPath = variant === 'cherry' ? '/assets/models/tree_cherry.glb' : '/assets/models/tree_crimson.glb'
    const colliderRadius = 1.5 * scale
    const colliderHalfHeight = 3.0 * scale
    
    return (
      <RigidBody type="fixed" colliders={false} position={position}>
        <CylinderCollider args={[colliderHalfHeight, colliderRadius]} position={[0, colliderHalfHeight, 0]} />
        <Detailed distances={[0, 60, 120]}>
          <group rotation={[0, rotationY, 0]}>
            <Suspense fallback={<mesh position={[0, 1.5, 0]} geometry={trunkGeo} material={trunkMat} scale={scale} />}>
              <CustomTreeModel modelPath={modelPath} scale={scale} />
            </Suspense>
          </group>
          {/* Low LOD: simplified procedural shape to avoid heavy mesh at a distance */}
          <group scale={scale} rotation={[0, rotationY, 0]}>
            <mesh position={[0, 1.5, 0]} geometry={trunkGeo} material={trunkMat} />
            <mesh position={[0, 3.5, 0]} scale={2.5} geometry={canopyGeoLow} material={canopyMats[COLORS[variant][0]]} />
          </group>
          {/* Culled */}
          <group />
        </Detailed>
      </RigidBody>
    )
  }

  // Generate random stable shapes for the procedural canopy (green/pine)
  const canopyNodes = useMemo(() => {
    const nodes = []
    const numClumps = 3 + Math.floor(Math.random() * 2)
    const colorPalette = COLORS[variant]

    for (let i = 0; i < numClumps; i++) {
      nodes.push({
        position: [
          (Math.random() - 0.5) * 2,
          2 + Math.random() * 3,
          (Math.random() - 0.5) * 2
        ] as [number, number, number],
        scale: 1 + Math.random() * 1.5,
        color: colorPalette[Math.floor(Math.random() * colorPalette.length)]
      })
    }
    return nodes
  }, [variant])

  const colliderRadius = 2.0 * scale
  const colliderHalfHeight = 3.5 * scale

  return (
    <RigidBody type="fixed" colliders={false} position={position}>
      <CylinderCollider args={[colliderHalfHeight, colliderRadius]} position={[0, colliderHalfHeight, 0]} />

      <Detailed distances={[0, 60, 100]}>
        {/* LOD 0: High LOD group */}
        <group scale={scale} rotation={[0, rotationY, 0]}>
          <mesh castShadow receiveShadow position={[0, 1.5, 0]} geometry={trunkGeo} material={trunkMat} />
          {canopyNodes.map((node, i) => (
            <mesh key={i} position={node.position} scale={node.scale} castShadow receiveShadow={false} geometry={canopyGeo} material={canopyMats[node.color]} />
          ))}
        </group>
        
        {/* LOD 1: Low LOD group */}
        <group scale={scale} rotation={[0, rotationY, 0]}>
          <mesh position={[0, 1.5, 0]} geometry={trunkGeo} material={trunkMat} />
          {canopyNodes.map((node, i) => (
            <mesh key={`low_${i}`} position={node.position} scale={node.scale} geometry={canopyGeoLow} material={canopyMats[node.color]} />
          ))}
        </group>

        {/* LOD 2: Culled */}
        <group />
      </Detailed>
    </RigidBody>
  )
}
