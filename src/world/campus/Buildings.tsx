import { Text, Billboard } from '@react-three/drei'
import { Suspense } from 'react'


// Architectural Color Palette (from CAMPUS-BLUEPRINT)
export const COLORS = {
  grass: '#4a6741',
  path: '#95a5a6',
  entrance: '#7f8c8d',
  origins: '#8B4513',      // Brick Red / Warm Wood
  aiLab: '#2c3e50',        // Dark Grey
  aiLabAccent: '#00FFFF',  // Neon Blue
  innovation: '#e67e22',   // Vibrant Orange
  achievement: '#ecf0f1',  // Marble White
  founder: '#1a1a1a',      // Black Glass
  founderAccent: '#ff8c42' // Sunset Orange
}

interface BuildingProps {
  size: [number, number, number] // [width, height, depth]
  color: string
  label: string
}

export function BuildingVisual({ size, color, label }: BuildingProps) {
  const [w, h, d] = size
  return (
    <group>
      {/* Visual Mesh */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Floating Label — always faces camera */}
      <Suspense fallback={null}>
        <Billboard follow lockX={false} lockY={false} lockZ={false}>
          <Text
            position={[0, h + 3, 0]}
            fontSize={2}
            color="white"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.2}
            outlineColor="#000000"
          >
            {label}
          </Text>
        </Billboard>
      </Suspense>
    </group>
  )
}

export function MainEntranceVisual() {
  return (
    <group>
      {/* Left Pillar */}
      <mesh position={[-8, 4, 0]} castShadow>
        <boxGeometry args={[4, 8, 4]} />
        <meshStandardMaterial color={COLORS.entrance} />
      </mesh>
      
      {/* Right Pillar */}
      <mesh position={[8, 4, 0]} castShadow>
        <boxGeometry args={[4, 8, 4]} />
        <meshStandardMaterial color={COLORS.entrance} />
      </mesh>
      
      {/* Top Arch */}
      <mesh position={[0, 9, 0]} castShadow>
        <boxGeometry args={[20, 2, 4]} />
        <meshStandardMaterial color={COLORS.entrance} />
      </mesh>

      <Suspense fallback={null}>
        <Billboard follow>
          <Text position={[0, 13, 0]} fontSize={1.5} color="white" outlineWidth={0.1} outlineColor="black">
            SUBASH UNIVERSITY
          </Text>
        </Billboard>
      </Suspense>
    </group>
  )
}

export function FounderInstituteVisual() {
  return (
    <group>
      {/* Elevated Base Platform */}
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[50, 10, 50]} />
        <meshStandardMaterial color="#34495e" />
      </mesh>
      
      {/* Main Penthouse Building */}
      <mesh position={[0, 20, 0]} castShadow>
        <boxGeometry args={[40, 20, 40]} />
        <meshStandardMaterial color={COLORS.founder} />
      </mesh>
      
      <Suspense fallback={null}>
        <Billboard follow>
          <Text position={[0, 32, 0]} fontSize={2} color={COLORS.founderAccent} outlineWidth={0.2} outlineColor="black">
            FOUNDER INSTITUTE
          </Text>
        </Billboard>
      </Suspense>
    </group>
  )
}

export function SpawnPointVisual({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.5, 2, 32]} />
        <meshBasicMaterial color="#f1c40f" />
      </mesh>
      <Suspense fallback={null}>
        <Billboard follow>
          <Text position={[0, 3, 0]} fontSize={1.5} color="#f1c40f" outlineWidth={0.1} outlineColor="black">
            SPAWN
          </Text>
        </Billboard>
      </Suspense>
    </group>
  )
}
