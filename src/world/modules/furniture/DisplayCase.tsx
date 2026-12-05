'use client'

import * as THREE from 'three'
import { Text } from '@react-three/drei'
import { woodPanelingMat, glassCaseMat, brassMat, displayItemMat, plaqueMat } from '../materials'

interface DisplayCaseProps {
  position: [number, number, number]
  label: string
}

const plinthGeo = new THREE.BoxGeometry(1.8, 0.8, 1.2)
const glassWallGeo = new THREE.BoxGeometry(1.7, 1.4, 1.1)
const lidGeo = new THREE.BoxGeometry(1.8, 0.08, 1.2)
const trimGeo = new THREE.BoxGeometry(0.06, 1.4, 0.06)
const displayObjGeo = new THREE.BoxGeometry(0.5, 0.8, 0.7)
const slitGeo = new THREE.BoxGeometry(0.3, 0.04, 0.02)
const plaqueGeo = new THREE.BoxGeometry(1.4, 0.25, 0.06)

const floppySlitMat = new THREE.MeshToonMaterial({ color: '#111' })

/** Glass display case with relic inside */
export function DisplayCase({ position, label }: DisplayCaseProps) {
  return (
    <group position={position}>
      {/* Plinth base */}
      <mesh position={[0, -0.1, 0]} material={woodPanelingMat} castShadow geometry={plinthGeo} />
      {/* Glass walls */}
      <mesh position={[0, 0.8, 0]} material={glassCaseMat} castShadow geometry={glassWallGeo} />
      {/* Top lid */}
      <mesh position={[0, 1.55, 0]} material={glassCaseMat} geometry={lidGeo} />
      {/* Brass corner trim */}
      {[-0.85, 0.85].flatMap((x) =>
        [-0.55, 0.55].map((z, i) => (
          <mesh key={`${x}_${z}`} position={[x, 0.8, z]} material={brassMat} castShadow geometry={trimGeo} />
        ))
      )}
      {/* Display object — stylized old PC tower */}
      <mesh position={[0, 0.65, 0]} material={displayItemMat} castShadow geometry={displayObjGeo} />
      {/* Floppy drive slit */}
      <mesh position={[0, 0.85, -0.36]} material={floppySlitMat} geometry={slitGeo} />
      {/* Label plaque */}
      <mesh position={[0, -0.5, 0.65]} material={plaqueMat} castShadow geometry={plaqueGeo} />
      <Text
        position={[0, -0.5, 0.69]}
        fontSize={0.1}
        color="#1A1000"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.05}
      >
        {label}
      </Text>
    </group>
  )
}
