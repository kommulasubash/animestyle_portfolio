'use client'

import { useMemo } from 'react'
import { Instances, Instance } from '@react-three/drei'


interface TreeClusterProps {
  count: number
  radius: number
  center: [number, number, number]
}

export function TreeCluster({ count, radius, center }: TreeClusterProps) {
  const treeData = useMemo(() => {
    const generated = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const r = radius + (Math.random() - 0.5) * 4
      const x = center[0] + Math.cos(angle) * r
      const z = center[2] + Math.sin(angle) * r
      const scale = 0.8 + Math.random() * 0.6
      
      generated.push({ x, z, scale })
    }
    return generated
  }, [count, radius, center])
  
  return (
    <group>
      {/* Trunks */}
      <Instances limit={count} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 2, 8]} />
        <meshStandardMaterial color="#8b4513" roughness={0.9} />
        {treeData.map((d, i) => (
          <Instance 
            key={`trunk_${i}`} 
            position={[d.x, d.scale, d.z]} 
            scale={[d.scale, d.scale, d.scale]} 
          />
        ))}
      </Instances>

      {/* Lower canopy */}
      <Instances limit={count} castShadow>
        <coneGeometry args={[1.5, 2.4, 8]} />
        <meshStandardMaterial color="#228b22" roughness={0.8} />
        {treeData.map((d, i) => (
          <Instance 
            key={`canopy1_${i}`} 
            position={[d.x, 2 * d.scale + 4 * d.scale * 0.3, d.z]} 
            scale={[d.scale, d.scale, d.scale]} 
          />
        ))}
      </Instances>

      {/* Middle canopy */}
      <Instances limit={count} castShadow>
        <coneGeometry args={[1.125, 2.0, 8]} />
        <meshStandardMaterial color="#2e8b2e" roughness={0.8} />
        {treeData.map((d, i) => (
          <Instance 
            key={`canopy2_${i}`} 
            position={[d.x, 2 * d.scale + 4 * d.scale * 0.6, d.z]} 
            scale={[d.scale, d.scale, d.scale]} 
          />
        ))}
      </Instances>

      {/* Top canopy */}
      <Instances limit={count} castShadow>
        <coneGeometry args={[0.75, 1.4, 8]} />
        <meshStandardMaterial color="#32cd32" roughness={0.75} />
        {treeData.map((d, i) => (
          <Instance 
            key={`canopy3_${i}`} 
            position={[d.x, 2 * d.scale + 4 * d.scale * 0.85, d.z]} 
            scale={[d.scale, d.scale, d.scale]} 
          />
        ))}
      </Instances>
    </group>
  )
}

// Exporting a single Tree wrapper for compatibility if needed elsewhere
interface TreeProps {
  position: [number, number, number]
  scale?: number
}

export function Tree({ position, scale = 1 }: TreeProps) {
  // Can just wrap in a cluster of 1
  return <TreeCluster count={1} radius={0} center={position} />
}
