# R3F-ENGINEERING-SPEC.md

**Version:** 1.0
**Author:** Lead R3F Engineer
**Status:** APPROVED FOR IMPLEMENTATION
**Target Audience:** AI Coding Agents, 3D Frontend Engineers

This document defines the absolute source of truth for the React Three Fiber (R3F) architecture of **Subash University**. All AI agents and engineers must adhere strictly to these patterns, interfaces, and system designs. Deviations require explicit approval.

---

## 1. Scene Architecture

The scene is divided into strict logical layers to prevent the "God Component" anti-pattern. The `<Canvas>` acts purely as a rendering context and global provider wrapper.

```tsx
// src/app/page.tsx (Simplified)
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Experience } from '@/game/Experience'
import { UIOverlay } from '@/ui/UIOverlay'
import { AssetLoader } from '@/game/AssetLoader'

export default function Home() {
  return (
    <main className="h-screen w-screen">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        camera={{ fov: 50, near: 0.1, far: 1000 }}
      >
        <Suspense fallback={<AssetLoader />}>
          <Experience />
        </Suspense>
      </Canvas>
      <UIOverlay />
    </main>
  )
}
```

---

## 2. Component Hierarchy

```text
<Canvas>
  └── <Experience> (Orchestrator)
      ├── <Lighting /> (Global & Environment)
      ├── <Physics> (Rapier Provider)
      │   ├── <World /> (Campus, Terrain, Static Colliders)
      │   │   ├── <CampusGround />
      │   │   ├── <BuildingsManager /> (Lazy loads building interiors/exteriors)
      │   │   └── <Props /> (Instanced trees, benches)
      │   ├── <Player /> (Dynamic RigidBody, Controller, Animations)
      │   └── <InteractionZones /> (Sensor colliders)
      ├── <CameraRig /> (Follows Player, handles orbit/zoom)
      └── <Effects /> (Post-processing, if budget allows)
```

---

## 3. Folder Ownership

Strict adherence to `CLAUDE.md` boundaries. **Cross-contamination is a critical failure.**

*   `src/app/` : Next.js routing, root layout, providers.
*   `src/game/` : Core gameplay (Player, Camera, Physics, Interactions). **NO UI DOM elements here.**
*   `src/world/` : 3D meshes, campus layout, lighting, environments. **NO gameplay logic here.**
*   `src/portfolio/` : Pure data (JSON/TS objects) and 2D UI content panels. **NO 3D logic here.**
*   `src/ui/` : HTML/CSS overlays, DOM panels, prompts. **NO R3F components here.**
*   `src/store/` : Zustand global state.
*   `src/lib/` : Math utilities, hooks, constants.
*   `src/assets/` : `.glb`, `.ktx2`, `.mp3` files.

---

## 4. Camera Implementation

**Owner:** `src/game/camera/CameraRig.tsx`
**Rule:** Premium, smooth, no clipping, no jitter.

The camera uses a spring-arm logic via `useFrame` to follow the player with damping. It uses raycasting to prevent wall clipping.

```typescript
// src/game/camera/CameraRig.tsx
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useGameStore } from '@/store/useGameStore'

const CAMERA_OFFSET = new Vector3(0, 2.5, 6)
const DAMPING = 0.1

export function CameraRig() {
  const { camera } = useThree()
  const playerPosition = useGameStore((s) => s.playerPosition)
  const targetPos = new Vector3()

  useFrame(() => {
    // Calculate desired position based on player pos and offset
    targetPos.copy(playerPosition).add(CAMERA_OFFSET)
    
    // TODO: Implement Raycast collision prevention here
    
    // Smooth damping
    camera.position.lerp(targetPos, DAMPING)
    camera.lookAt(playerPosition.x, playerPosition.y + 1.5, playerPosition.z)
  })

  return null
}
```

---

## 5. Character Controller Implementation

**Owner:** `src/game/player/PlayerController.tsx`
**Rule:** Kinematic feel via Dynamic RigidBody with locked rotations.

```typescript
// src/game/player/PlayerController.tsx
import { RigidBody, CapsuleCollider, RapierRigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import { useKeyboardControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { useGameStore } from '@/store/useGameStore'

const SPEED = 5
const RUN_MULTIPLIER = 1.8

export function PlayerController() {
  const rb = useRef<RapierRigidBody>(null)
  const [, getKeys] = useKeyboardControls()
  const setPlayerPosition = useGameStore((s) => s.setPlayerPosition)

  useFrame(() => {
    if (!rb.current) return
    const keys = getKeys()
    
    // Calculate direction based on Camera angle (omitted for brevity)
    const direction = new Vector3()
    if (keys.forward) direction.z -= 1
    if (keys.backward) direction.z += 1
    if (keys.left) direction.x -= 1
    if (keys.right) direction.x += 1
    
    direction.normalize()
    const speed = keys.run ? SPEED * RUN_MULTIPLIER : SPEED
    
    rb.current.setLinvel({ x: direction.x * speed, y: rb.current.linvel().y, z: direction.z * speed }, true)
    
    // Update global store (throttled or handled via event)
    const pos = rb.current.translation()
    setPlayerPosition(new Vector3(pos.x, pos.y, pos.z))
  })

  return (
    <RigidBody 
      ref={rb} 
      colliders={false} 
      lockRotations 
      linearDamping={0.5}
      type="dynamic"
    >
      <CapsuleCollider args={[0.5, 0.5]} position={[0, 1, 0]} />
      <PlayerMesh /> {/* Visual representation */}
    </RigidBody>
  )
}
```

---

## 6. Rapier Integration

**Owner:** `src/game/physics/PhysicsProvider.tsx`

Wrap the experience in the Rapier provider. Use `debug` mode conditionally based on environment variables.

```tsx
import { Physics } from '@react-three/rapier'

export function PhysicsProvider({ children }: { children: React.ReactNode }) {
  return (
    <Physics gravity={[0, -9.81, 0]} debug={process.env.NODE_ENV === 'development'}>
      {children}
    </Physics>
  )
}
```
*   **World Colliders:** Use `CuboidCollider` or `TrimeshCollider` for static architecture.
*   **Interactables:** Use `sensor` colliders to detect player entry without physical blocking.

---

## 7. Asset Loading System

**Owner:** `src/lib/hooks/useAsset.ts`
**Rule:** All assets must be compressed (Draco/Meshopt). No raw `.obj` or uncompressed `.png`.

```typescript
import { useGLTF, useTexture } from '@react-three/drei'

// Preload critical assets
useGLTF.preload('/assets/models/campus.glb')
useTexture.preload('/assets/textures/terrain.ktx2')

export function useCampusModel() {
  return useGLTF('/assets/models/campus.glb')
}
```
*   Use `@react-three/drei`'s `useProgress` to build the `AssetLoader` fallback UI.
*   Textures must be `.ktx2` or `.webp` max 2048x2048.

---

## 8. Scene Streaming Strategy

The campus is small enough to load as a single exterior GLB, but **Building Interiors** must be streamed dynamically to maintain the `< 1M Triangles` budget.

1.  **Exterior:** Loaded immediately. Acts as a visual shell.
2.  **Interior:** Triggered via proximity. When the player approaches a building door, a Zustand state `activeBuilding` is set.
3.  **Transition:** GSAP fades the screen, unmounts exterior shell (or hides it), and dynamically imports the Interior component.

---

## 9. State Management Architecture

**Owner:** `src/store/useGameStore.ts`
**Library:** Zustand. No Redux.

```typescript
import { create } from 'zustand'
import { Vector3 } from 'three'
import { Interactable, PanelType } from '@/lib/types'

interface GameStore {
  // Player
  playerPosition: Vector3
  setPlayerPosition: (pos: Vector3) => void

  // Interaction
  activeInteraction: Interactable | null
  setHoveredInteraction: (interactable: Interactable | null) => void
  triggerInteraction: () => void

  // UI
  activePanel: PanelType | null
  openPanel: (type: PanelType, data: any) => void
  closePanel: () => void
}

export const useGameStore = create<GameStore>((set, get) => ({
  playerPosition: new Vector3(0, 0, 0),
  setPlayerPosition: (pos) => set({ playerPosition: pos }),

  activeInteraction: null,
  setHoveredInteraction: (interactable) => set({ activeInteraction: interactable }),
  triggerInteraction: () => {
    const interaction = get().activeInteraction
    if (interaction) {
      interaction.onInteract()
      get().openPanel(interaction.panelType, interaction.data)
    }
  },

  activePanel: null,
  openPanel: (type, data) => set({ activePanel: type }),
  closePanel: () => set({ activePanel: null }),
}))
```

---

## 10. Event Architecture

Do not use native DOM events for 3D-to-3D communication. Use Zustand for global state and R3F's `pointer-events` for direct mesh interactions.
*   **Input Events:** Handled via `@react-three/drei`'s `useKeyboardControls`.
*   **Interaction Events:** Handled via Rapier Sensor intersections.

---

## 11. Interaction Framework

**Owner:** `src/game/interaction/InteractionZone.tsx`
**Rule:** Standardized interface for all interactables.

```typescript
// src/lib/types.ts
export interface Interactable {
  id: string
  type: 'board' | 'terminal' | 'booth' | 'kiosk'
  title: string
  description: string
  panelType: PanelType
  data: any // Portfolio Data payload
  onInteract: () => void
}
```

```tsx
// src/game/interaction/InteractionZone.tsx
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { useGameStore } from '@/store/useGameStore'

interface Props {
  interactable: Interactable
  position: [number, number, number]
}

export function InteractionZone({ interactable, position }: Props) {
  const setHovered = useGameStore((s) => s.setHoveredInteraction)

  return (
    <RigidBody type="fixed" sensor position={position} colliders={false}>
      <CuboidCollider args={[1.5, 1.5, 1.5]} sensor />
      <mesh 
        onIntersectionEnter={() => setHovered(interactable)}
        onIntersectionExit={() => setHovered(null)}
      >
        {/* Invisible trigger mesh or visual indicator */}
      </mesh>
    </RigidBody>
  )
}
```

---

## 12. Building Loading Strategy

Buildings are data-driven. The `BuildingsManager` reads from `src/portfolio/data/buildings.json` and maps them to 3D components.

```tsx
// src/world/buildings/BuildingsManager.tsx
import { buildingConfigs } from '@/portfolio/data/buildings'
import { BuildingShell } from './BuildingShell'

export function BuildingsManager() {
  return (
    <group>
      {buildingConfigs.map((config) => (
        <BuildingShell key={config.id} config={config} />
      ))}
    </group>
  )
}
```
*   **Rule:** Never hardcode building positions in JSX. Always read from the data layer.

---

## 13. Lighting Architecture

**Owner:** `src/world/lighting/Lighting.tsx`
**Rule:** Cinematic, warm, optimized. Max 8 dynamic lights.

```tsx
import { Environment, ContactShadows } from '@react-three/drei'

export function Lighting() {
  return (
    <>
      {/* Global Sun */}
      <directionalLight
        castShadow
        position={[50, 50, 25]}
        intensity={1.5}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={100}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      
      {/* Ambient Fill */}
      <ambientLight intensity={0.4} />

      {/* HDRI Environment for PBR reflections */}
      <Environment preset="sunset" background={false} />

      {/* Ground Shadows */}
      <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={100} blur={2} />
    </>
  )
}
```

---

## 14. Animation Architecture

**Owner:** `src/game/animation/AnimationController.tsx`
**Library:** `@react-three/drei` (`useAnimations`) + Three.js `AnimationMixer`.

```typescript
// src/game/animation/AnimationController.tsx
import { useAnimations } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { useGameStore } from '@/store/useGameStore'

export function AnimationController({ model }: { model: any }) {
  const { actions, mixer } = useAnimations(model.animations, model.scene)
  const playerPos = useGameStore((s) => s.playerPosition)
  const lastPos = useRef(playerPos.clone())

  useFrame((_, delta) => {
    const velocity = playerPos.distanceTo(lastPos.current) / delta
    lastPos.current.copy(playerPos)

    // Simple State Machine
    if (velocity > 0.5) {
      actions['Run']?.fadeIn(0.2).play()
      actions['Idle']?.fadeOut(0.2)
      actions['Walk']?.fadeOut(0.2)
    } else if (velocity > 0.1) {
      actions['Walk']?.fadeIn(0.2).play()
      actions['Idle']?.fadeOut(0.2)
      actions['Run']?.fadeOut(0.2)
    } else {
      actions['Idle']?.fadeIn(0.2).play()
      actions['Walk']?.fadeOut(0.2)
      actions['Run']?.fadeOut(0.2)
    }
  })

  return <primitive object={model.scene} />
}
```
*   **UI Animations:** Handled exclusively by **GSAP** in the `src/ui/` layer.

---

## 15. Performance Architecture

**Target:** 60 FPS on Integrated Graphics.
**Budget:** < 300 Draw Calls, < 1,000,000 Triangles.

1.  **Instancing:** All repeated props (trees, benches, lampposts) MUST use `<Instances>` from `@react-three/drei`.
    ```tsx
    import { Instances, Instance } from '@react-three/drei'
    
    <Instances limit={1000}>
      <mesh geometry={treeGeometry} material={treeMaterial} />
      {treePositions.map((pos, i) => (
        <Instance key={i} position={pos} />
      ))}
    </Instances>
    ```
2.  **Geometry:** Merge static campus meshes where possible using `mergeGeometries`.
3.  **Materials:** Reuse materials. Do not create new `MeshStandardMaterial` instances for every object.
4.  **Culling:** R3F handles frustum culling automatically, but ensure bounding boxes are accurate.
5.  **DPR:** Cap `dpr` at 2.

---

## Implementation Order

AI Agents must execute in this exact sequence to ensure stable dependencies.

### Phase 1: Core Foundation (Days 1-2)
1.  Setup Next.js, R3F, Rapier, Zustand, and Tailwind.
2.  Implement `PhysicsProvider` and `Lighting`.
3.  Build `PlayerController` (Capsule collider, WASD movement).
4.  Build `CameraRig` (Smooth follow).
5.  Create a flat plane with basic collisions to test movement.

### Phase 2: World & Interaction (Days 3-4)
1.  Import `CampusGround.glb` and set up static colliders.
2.  Implement `InteractionZone` (Rapier sensors).
3.  Build the `InteractionPrompt` UI overlay (HTML/CSS) linked to Zustand.
4.  Wire up the 'E' key to trigger `onInteract`.

### Phase 3: Data & UI Panels (Days 5-6)
1.  Define JSON data structures in `src/portfolio/data/`.
2.  Build `ProjectPanel`, `AboutPanel`, etc., using GSAP for transitions.
3.  Connect Interaction payloads to UI Panels.

### Phase 4: Buildings & Streaming (Days 7-9)
1.  Implement `BuildingsManager`.
2.  Build Exterior shells for all 5 buildings.
3.  Implement dynamic loading logic for Building Interiors.
4.  Populate interiors with `ProjectBooth` instances.

### Phase 5: Polish & Optimization (Days 10-14)
1.  Implement `AnimationController` for the player avatar.
2.  Add Audio (Ambient, Footsteps, UI clicks).
3.  Run performance profiler. Convert trees/props to `<Instances>`.
4.  Compress textures to KTX2.
5.  Final lighting tweaks and post-processing (Bloom/ToneMapping).

---
**END OF SPECIFICATION**
*Agents: Acknowledge receipt and begin Phase 1.*