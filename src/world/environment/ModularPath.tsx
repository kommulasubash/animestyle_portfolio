

interface ModularPathProps {
  position: [number, number, number]
  size: [number, number] // [width, length]
  materialType?: 'cobblestone' | 'concrete' | 'wood' | 'dirt'
  rotationY?: number
}

const PATH_COLORS = {
  cobblestone: '#b0bec5',
  concrete: '#cfd8dc',
  wood: '#8d6e63',
  dirt: '#a1887f'
}

export function ModularPath({ position, size, materialType = 'concrete', rotationY = 0 }: ModularPathProps) {
  const [w, d] = size
  const color = PATH_COLORS[materialType]

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Main Path Surface */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[w, 0.1, d]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Border Trim (Stylized) */}
      <mesh position={[-w / 2 - 0.2, 0.1, 0]} receiveShadow>
        <boxGeometry args={[0.4, 0.15, d]} />
        <meshStandardMaterial color="#eceff1" roughness={0.5} />
      </mesh>
      <mesh position={[w / 2 + 0.2, 0.1, 0]} receiveShadow>
        <boxGeometry args={[0.4, 0.15, d]} />
        <meshStandardMaterial color="#eceff1" roughness={0.5} />
      </mesh>
    </group>
  )
}
