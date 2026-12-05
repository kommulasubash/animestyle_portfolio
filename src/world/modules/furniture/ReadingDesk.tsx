'use client'

import * as THREE from 'three'
import { woodPanelingMat } from '../materials'

interface ReadingDeskProps {
  position: [number, number, number]
  rotation?: [number, number, number]
}

const deskTopGeo = new THREE.BoxGeometry(2.2, 0.08, 0.9)
const legGeo = new THREE.BoxGeometry(0.08, 0.8, 0.08)
const panelGeo = new THREE.BoxGeometry(2.0, 0.5, 0.06)
const lampStandGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.35, 8)
const lampShadeGeo = new THREE.ConeGeometry(0.12, 0.15, 8, 1, true)
const paperGeo = new THREE.BoxGeometry(0.7, 0.01, 0.5)

const lampStandMat = new THREE.MeshToonMaterial({ color: '#1A1A1A' })
const lampShadeMat = new THREE.MeshToonMaterial({ color: '#1E5A2A' })
const paperMat = new THREE.MeshToonMaterial({ color: '#F5F0E0' })

/** Vintage reading desk with lamp */
export function ReadingDesk({ position, rotation = [0, 0, 0] }: ReadingDeskProps) {
  return (
    <group position={position} rotation={rotation}>
      {/* Desk top */}
      <mesh position={[0, 0.78, 0]} material={woodPanelingMat} castShadow geometry={deskTopGeo} />
      {/* Legs */}
      {[-0.95, 0.95].flatMap((x) =>
        [-0.35, 0.35].map((z) => (
          <mesh key={`${x}_${z}`} position={[x, 0.38, z]} material={woodPanelingMat} castShadow geometry={legGeo} />
        ))
      )}
      {/* Modesty panel */}
      <mesh position={[0, 0.3, 0]} material={woodPanelingMat} castShadow geometry={panelGeo} />
      {/* Green lamp */}
      <group position={[0.7, 0.82, 0]}>
        <mesh material={lampStandMat} castShadow geometry={lampStandGeo} />
        <mesh position={[0, 0.22, 0]} material={lampShadeMat} castShadow geometry={lampShadeGeo} />
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#FFF5CC" />
        </mesh>
      </group>
      {/* Papers on desk */}
      <mesh position={[-0.3, 0.82, 0]} material={paperMat} geometry={paperGeo} />
    </group>
  )
}
