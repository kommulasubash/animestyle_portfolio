import { useMemo } from 'react'
import * as THREE from 'three'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { Instances, Instance, Detailed } from '@react-three/drei'

// ─────────────────────────────────────────────────────────────
// ROCK CLUSTER — scatter of stylized low-poly rocks
// ─────────────────────────────────────────────────────────────

interface RockClusterProps {
  position: [number, number, number]
  scale?: number
  count?: number
}

// Removed unused rockGeo
const rockMats = {
  '#8B8682': new THREE.MeshStandardMaterial({ color: '#8B8682', roughness: 0.95, flatShading: true }),
  '#9E9893': new THREE.MeshStandardMaterial({ color: '#9E9893', roughness: 0.95, flatShading: true }),
  '#7A7570': new THREE.MeshStandardMaterial({ color: '#7A7570', roughness: 0.95, flatShading: true }),
  '#A09B96': new THREE.MeshStandardMaterial({ color: '#A09B96', roughness: 0.95, flatShading: true }),
}

export function RockCluster({ position, scale = 1, count = 3 }: RockClusterProps) {
  const rocks = useMemo(() => {
    const generated = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5
      const dist = 0.5 + Math.random() * 1.5
      generated.push({
        x: Math.cos(angle) * dist,
        z: Math.sin(angle) * dist,
        scale: 0.3 + Math.random() * 0.7,
        rotY: Math.random() * Math.PI * 2,
        color: ['#8B8682', '#9E9893', '#7A7570', '#A09B96'][Math.floor(Math.random() * 4)] as keyof typeof rockMats
      })
    }
    return generated
  }, [count])

  return (
    <group position={position} scale={scale}>
      {Object.entries(rockMats).map(([colorKey, material]) => {
        const matchingRocks = rocks.filter(r => r.color === colorKey)
        if (matchingRocks.length === 0) return null
        
        return (
          <Instances key={colorKey} limit={matchingRocks.length} castShadow receiveShadow>
            <dodecahedronGeometry args={[0.5, 0]} />
            <primitive object={material} attach="material" />
            {matchingRocks.map((rock, i) => (
              <Instance
                key={i}
                position={[rock.x, rock.scale * 0.3, rock.z]}
                rotation={[0, rock.rotY, 0]}
                scale={rock.scale}
              />
            ))}
          </Instances>
        )
      })}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// BENCH — simple parkland bench with collider
// ─────────────────────────────────────────────────────────────

interface BenchProps {
  position: [number, number, number]
  rotationY?: number
}

const benchWoodMat = new THREE.MeshStandardMaterial({ color: '#5C3D2E', roughness: 0.9 })
const benchMetalMat = new THREE.MeshStandardMaterial({ color: '#4A4A4A', roughness: 0.6, metalness: 0.4 })
const benchSeatGeo = new THREE.BoxGeometry(2, 0.1, 0.6)
const benchBackGeo = new THREE.BoxGeometry(2, 0.6, 0.08)
const benchLegGeo = new THREE.BoxGeometry(0.08, 0.5, 0.5)

export function Bench({ position, rotationY = 0 }: BenchProps) {

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Seat */}
      <mesh castShadow receiveShadow position={[0, 0.5, 0]} geometry={benchSeatGeo} material={benchWoodMat} />
      {/* Back rest */}
      <mesh castShadow position={[0, 0.85, -0.25]} geometry={benchBackGeo} material={benchWoodMat} />
      {/* Left leg */}
      <mesh position={[-0.8, 0.25, 0]} geometry={benchLegGeo} material={benchMetalMat} />
      {/* Right leg */}
      <mesh position={[0.8, 0.25, 0]} geometry={benchLegGeo} material={benchMetalMat} />
      {/* Collider */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[1.1, 0.5, 0.4]} position={[0, 0.5, 0]} />
      </RigidBody>
    </group>
  )
}

interface InstancedBenchesProps {
  benches: { position: [number, number, number]; rotationY?: number }[]
}

export function InstancedBenches({ benches }: InstancedBenchesProps) {
  return (
    <group>
      <Instances limit={benches.length} castShadow receiveShadow geometry={benchSeatGeo} material={benchWoodMat}>
        {benches.map((b, i) => (
          <Instance key={`seat_${i}`} position={[b.position[0], b.position[1] + 0.5, b.position[2]]} rotation={[0, b.rotationY || 0, 0]} />
        ))}
      </Instances>
      <Instances limit={benches.length} castShadow geometry={benchBackGeo} material={benchWoodMat}>
        {benches.map((b, i) => {
          const rotY = b.rotationY || 0
          const ox = Math.sin(rotY) * 0.25
          const oz = -Math.cos(rotY) * 0.25
          return <Instance key={`back_${i}`} position={[b.position[0] + ox, b.position[1] + 0.85, b.position[2] + oz]} rotation={[0, rotY, 0]} />
        })}
      </Instances>
      <Instances limit={benches.length} geometry={benchLegGeo} material={benchMetalMat}>
        {benches.map((b, i) => {
          const rotY = b.rotationY || 0
          const ox = -Math.cos(rotY) * 0.8
          const oz = -Math.sin(rotY) * 0.8
          return <Instance key={`lleg_${i}`} position={[b.position[0] + ox, b.position[1] + 0.25, b.position[2] + oz]} rotation={[0, rotY, 0]} />
        })}
      </Instances>
      <Instances limit={benches.length} geometry={benchLegGeo} material={benchMetalMat}>
        {benches.map((b, i) => {
          const rotY = b.rotationY || 0
          const ox = Math.cos(rotY) * 0.8
          const oz = Math.sin(rotY) * 0.8
          return <Instance key={`rleg_${i}`} position={[b.position[0] + ox, b.position[1] + 0.25, b.position[2] + oz]} rotation={[0, rotY, 0]} />
        })}
      </Instances>
      {benches.map((b, i) => (
        <RigidBody key={`coll_${i}`} type="fixed" colliders={false} position={b.position} rotation={[0, b.rotationY || 0, 0]}>
          <CuboidCollider args={[1.1, 0.5, 0.4]} position={[0, 0.5, 0]} />
        </RigidBody>
      ))}
    </group>
  )
}

// ─────────────────────────────────────────────────────────────
// LAMP POST — ambient light for pathways
// ─────────────────────────────────────────────────────────────

interface LampPostProps {
  position: [number, number, number]
}

const lampPostGeo = new THREE.CylinderGeometry(0.06, 0.1, 5, 8)
const lampPostMat = new THREE.MeshStandardMaterial({ color: '#2d2d2d', roughness: 0.4, metalness: 0.6 })
const lampHeadGeo = new THREE.SphereGeometry(0.3, 12, 12)
const lampHeadMat = new THREE.MeshStandardMaterial({
  color: '#ffd60a',
  emissive: '#ffd60a',
  emissiveIntensity: 0.4,
  roughness: 0.2,
  transparent: true,
  opacity: 0.9
})

export function PathLampPost({ position }: LampPostProps) {
  return (
    <group position={position}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[0.15, 2.5, 0.15]} position={[0, 2.5, 0]} />
      </RigidBody>
      <Detailed distances={[0, 30]}>
        <group>
          {/* Post */}
          <mesh castShadow position={[0, 2.5, 0]} geometry={lampPostGeo} material={lampPostMat} />
          {/* Lamp head */}
          <mesh castShadow position={[0, 5.2, 0]} geometry={lampHeadGeo} material={lampHeadMat} />
        </group>
        <group>
          {/* Low poly fallback (only post) */}
          <mesh position={[0, 2.5, 0]} geometry={lampPostGeo} material={lampPostMat} />
        </group>
      </Detailed>
      <mesh position={[0, 5.2, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial color="#fff5e6" />
      </mesh>
    </group>
  )
}

interface InstancedLampPostsProps {
  lampPosts: { position: [number, number, number] }[]
}

export function InstancedLampPosts({ lampPosts }: InstancedLampPostsProps) {
  return (
    <group>
      <Instances limit={lampPosts.length} castShadow geometry={lampPostGeo} material={lampPostMat}>
        {lampPosts.map((l, i) => (
          <Instance key={`post_${i}`} position={[l.position[0], l.position[1] + 2.5, l.position[2]]} />
        ))}
      </Instances>
      <Instances limit={lampPosts.length} castShadow geometry={lampHeadGeo} material={lampHeadMat}>
        {lampPosts.map((l, i) => (
          <Instance key={`head_${i}`} position={[l.position[0], l.position[1] + 5.2, l.position[2]]} />
        ))}
      </Instances>
      {lampPosts.map((l, i) => (
        <group key={`light_${i}`} position={l.position}>
          <RigidBody type="fixed" colliders={false}>
            <CuboidCollider args={[0.15, 2.5, 0.15]} position={[0, 2.5, 0]} />
          </RigidBody>
          {/* Emissive glow bulb instead of pointLight */}
          <mesh position={[0, 5.2, 0]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshBasicMaterial color="#fff5e6" />
          </mesh>
        </group>
      ))}
    </group>
  )
}
