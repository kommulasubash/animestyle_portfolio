
import { WORLD_CONFIG } from '../config'

export function CampusWalls() {
  const wallHeight = 4
  const wallThickness = 2
  const { minX, maxX, minZ, maxZ } = WORLD_CONFIG.bounds

  const widthX = maxX - minX
  const widthZ = maxZ - minZ
  const centerX = (minX + maxX) / 2
  const centerZ = (minZ + maxZ) / 2

  const wallColor = '#bdc3c7'
  const capColor = '#95a5a6'

  return (
    <group>
      {/* North Wall (+Z) */}
      <WallSegment position={[centerX, wallHeight / 2, maxZ]} size={[widthX, wallHeight, wallThickness]} color={wallColor} capColor={capColor} />
      {/* South Wall (-Z) */}
      <WallSegment position={[centerX, wallHeight / 2, minZ]} size={[widthX, wallHeight, wallThickness]} color={wallColor} capColor={capColor} />
      {/* East Wall (+X) */}
      <WallSegment position={[maxX, wallHeight / 2, centerZ]} size={[wallThickness, wallHeight, widthZ]} color={wallColor} capColor={capColor} />
      {/* West Wall (-X) */}
      <WallSegment position={[minX, wallHeight / 2, centerZ]} size={[wallThickness, wallHeight, widthZ]} color={wallColor} capColor={capColor} />
    </group>
  )
}

function WallSegment({ position, size, color, capColor }: { position: [number, number, number], size: [number, number, number], color: string, capColor: string }) {
  const [w, h, d] = size
  return (
    <group position={position}>
      {/* Main Wall */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {/* Wall Cap (Stylized rim) */}
      <mesh position={[0, h / 2 + 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.5, 0.5, d + 0.5]} />
        <meshStandardMaterial color={capColor} roughness={0.7} />
      </mesh>
    </group>
  )
}
