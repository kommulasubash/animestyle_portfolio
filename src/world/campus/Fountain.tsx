'use client'

import { useMemo } from 'react'

export function Fountain({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Base platform */}
      <mesh castShadow receiveShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[2, 2.2, 0.3, 32]} />
        <meshStandardMaterial color="#9ca3af" roughness={0.4} metalness={0.3} />
      </mesh>
      
      {/* Inner basin */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[1.5, 1.7, 0.25, 32]} />
        <meshStandardMaterial color="#6b7280" roughness={0.5} metalness={0.2} />
      </mesh>
      
      {/* Water surface */}
      <mesh position={[0, 0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.4, 32]} />
        <meshStandardMaterial 
          color="#60a5fa"
          transparent
          opacity={0.7}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
      
      {/* Center pillar */}
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 2.5, 16]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.3} metalness={0.4} />
      </mesh>
      
      {/* Top basin */}
      <mesh castShadow position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.4, 0.3, 0.2, 16]} />
        <meshStandardMaterial color="#9ca3af" roughness={0.4} metalness={0.3} />
      </mesh>
      
      {/* Water spout (top) */}
      <mesh position={[0, 2.7, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.3, 8]} />
        <meshStandardMaterial color="#6b7280" roughness={0.5} />
      </mesh>
      
      {/* Decorative ring */}
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.05, 8, 16]} />
        <meshStandardMaterial color="#d1d5db" roughness={0.3} metalness={0.5} />
      </mesh>
      
      {/* Water particles effect - simplified representation */}
      <WaterDroplets />
    </group>
  )
}

function WaterDroplets() {
  const droplets = useMemo(() => {
    const generated = []
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const x = Math.cos(angle) * 0.8
      const z = Math.sin(angle) * 0.8
      
      generated.push(
        <mesh 
          key={i} 
          position={[x, 1.5 + Math.random() * 0.5, z]}
          scale={0.5 + Math.random() * 0.5}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial 
            color="#93c5fd"
            transparent
            opacity={0.6}
          />
        </mesh>
      )
    }
    return generated
  }, [])
  
  return <group>{droplets}</group>
}
