'use client'

import { Fountain } from './Fountain'
import { TreeCluster } from './TreeCluster'
import { InstancedBenches } from '../environment/EnvironmentProps'

export function CentralCourtyard() {
  return (
    <group position={[0, 0, 0]}>
      {/* Central fountain area - circular plaza */}
      <mesh 
        receiveShadow 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.03, 0]}
      >
        <circleGeometry args={[8, 32]} />
        <meshStandardMaterial 
          color="#d3d3d3"
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      
      {/* Circular border */}
      <mesh 
        receiveShadow 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.035, 0]}
      >
        <ringGeometry args={[7.8, 8.2, 32]} />
        <meshStandardMaterial color="#a0a0a0" roughness={0.5} />
      </mesh>
      
      {/* Fountain */}
      <Fountain position={[0, 0, 0]} />
      
      {/* Decorative trees around courtyard */}
      <TreeCluster 
        count={6} 
        radius={15}
        center={[0, 0, 0]}
      />
      
      {/* Benches */}
      <InstancedBenches
        benches={[
          { position: [-10, 0, 5], rotationY: Math.PI / 4 },
          { position: [10, 0, 5], rotationY: -Math.PI / 4 },
          { position: [-10, 0, -5], rotationY: -Math.PI / 4 },
          { position: [10, 0, -5], rotationY: Math.PI / 4 }
        ]}
      />
    </group>
  )
}
