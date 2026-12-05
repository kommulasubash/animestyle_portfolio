# GAME-SYSTEMS-ARCHITECTURE.md

> **Project:** Subash University — Interactive 3D Portfolio  
> **Version:** 1.0  
> **Stack:** Next.js 15 · React Three Fiber · TypeScript (strict) · GSAP · Zustand · React Three Rapier  
> **Design Constraints:** 60 FPS · Integrated GPU friendly · Solo maintainability · Implementation-ready

---

## Table of Contents

1. [System Overview & Dependency Graph](#1-system-overview--dependency-graph)
2. [Player Controller](#2-player-controller)
3. [Third-Person Camera](#3-third-person-camera)
4. [Interaction Framework](#4-interaction-framework)
5. [Building Manager](#5-building-manager)
6. [Scene Manager](#6-scene-manager)
7. [Portfolio Content System](#7-portfolio-content-system)
8. [Event System](#8-event-system)
9. [Audio System](#9-audio-system)
10. [Save State System](#10-save-state-system)
11. [Asset Streaming System](#11-asset-streaming-system)
12. [Cross-System Data Flow](#12-cross-system-data-flow)
13. [Performance Budget Allocation](#13-performance-budget-allocation)

---

## 1. System Overview & Dependency Graph

### 1.1 Layer Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                        │
│  Next.js App Router  ·  <Canvas>  ·  React DOM UI Overlays      │
├──────────────────────────────────────────────────────────────────┤
│                         GAME SYSTEMS LAYER                       │
│                                                                  │
│   PlayerController ──► CameraController                         │
│          │                    │                                  │
│          ▼                    ▼                                  │
│   InteractionFramework ◄─── SceneManager                        │
│          │                    │                                  │
│          ▼                    ▼                                  │
│   BuildingManager ◄─── AssetStreamingSystem                     │
│          │                                                       │
│          ▼                                                       │
│   PortfolioContentSystem                                         │
├──────────────────────────────────────────────────────────────────┤
│                          SUPPORT SYSTEMS                         │
│   EventSystem  ·  AudioSystem  ·  SaveStateSystem               │
├──────────────────────────────────────────────────────────────────┤
│                           DATA LAYER                             │
│   Zustand Store  ·  portfolio/data/*.ts  ·  localStorage        │
└──────────────────────────────────────────────────────────────────┘
```

### 1.2 System Dependency Graph

```
EventSystem (no deps — bootstraps first)
    │
    ├── SaveStateSystem (reads from localStorage, emits events)
    │
    ├── AudioSystem (listens to events: building enter, interact)
    │
    ├── AssetStreamingSystem (emits: asset:loaded, asset:error)
    │        │
    │        ▼
    │   BuildingManager (consumes streamed assets; manages lifecycle)
    │        │
    │        ▼
    │   SceneManager (orchestrates what's visible; owns transition state)
    │        │
    │        ├── PlayerController (physics body; movement state)
    │        │        │
    │        │        ▼
    │        │   CameraController (follows player; reads playerPosition)
    │        │
    │        └── InteractionFramework (proximity triggers; panel open/close)
    │                 │
    │                 ▼
    │         PortfolioContentSystem (supplies data to UI panels)
    │
    └── GameStore (Zustand — single source of truth for all system state)
```

### 1.3 Initialization Order

```
1. EventSystem.boot()
2. SaveStateSystem.hydrate()          ← reads localStorage
3. AssetStreamingSystem.init()        ← registers asset manifest
4. GameStore.init()                   ← Zustand store ready
5. AudioSystem.init()                 ← AudioContext created on user gesture
6. SceneManager.mount()               ← Canvas mounts; physics world starts
7. BuildingManager.register()         ← all buildings registered (not loaded)
8. PlayerController.spawn()           ← player RigidBody added to world
9. CameraController.attach()          ← camera locks to player
10. InteractionFramework.activate()   ← trigger zones active
11. PortfolioContentSystem.load()     ← JSON data loaded into memory
12. LoadingScreen.dismiss()           ← GSAP fade out, game begins
```

---

## 2. Player Controller

### 2.1 Architecture Diagram

```
┌──────────────────────────────────────────────────────┐
│                  PlayerController                    │
│                                                      │
│  ┌──────────────┐    ┌──────────────────────────┐   │
│  │  InputLayer  │───►│     VelocityResolver     │   │
│  │  (keyboard   │    │  (WASD → normalized dir, │   │
│  │   events)    │    │   apply speed + accel)   │   │
│  └──────────────┘    └──────────┬───────────────┘   │
│                                 │                    │
│  ┌──────────────┐    ┌──────────▼───────────────┐   │
│  │  AnimState   │◄───│    RigidBodyWriter        │   │
│  │  (idle/walk/ │    │  (Rapier kinematic pos)   │   │
│  │   run/turn)  │    └──────────┬───────────────┘   │
│  └──────────────┘               │                   │
│                                 │                   │
│  ┌──────────────┐    ┌──────────▼───────────────┐   │
│  │  GameStore   │◄───│    PositionPublisher      │   │
│  │  .setPlayer  │    │  (writes playerPosition  │   │
│  │  Position()  │    │   to Zustand every frame)│   │
│  └──────────────┘    └──────────────────────────┘   │
└──────────────────────────────────────────────────────┘
```

### 2.2 TypeScript Contracts

```typescript
// src/game/player/types.ts

export type PlayerState = 'idle' | 'walking' | 'running' | 'interacting';

export interface PlayerConfig {
  walkSpeed: number;       // units/sec — default: 5
  runSpeed: number;        // units/sec — default: 10
  acceleration: number;    // 0-1 lerp factor — default: 0.12
  deceleration: number;    // 0-1 lerp factor — default: 0.08
  spawnPosition: [number, number, number];
  spawnRotation: number;   // radians
  capsuleHeight: number;   // default: 1.8
  capsuleRadius: number;   // default: 0.4
}

export interface PlayerInputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
  interact: boolean;
}

export interface PlayerPhysicsState {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  rotation: number;        // Y-axis radians
  isGrounded: boolean;
}

export interface IPlayerController {
  getPosition(): THREE.Vector3;
  getState(): PlayerState;
  setFrozen(frozen: boolean): void;  // freeze during panel open
  teleportTo(position: THREE.Vector3, rotation?: number): void;
  dispose(): void;
}
```

### 2.3 Implementation Skeleton

```typescript
// src/game/player/Player.tsx
'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import { useGameStore } from '@/store/useGameStore';
import { useInputLayer } from './useInputLayer';
import { resolveVelocity } from './velocityResolver';
import type { PlayerConfig, IPlayerController } from './types';
import * as THREE from 'three';

const DEFAULT_CONFIG: PlayerConfig = {
  walkSpeed: 5,
  runSpeed: 10,
  acceleration: 0.12,
  deceleration: 0.08,
  spawnPosition: [0, 1, 40],
  spawnRotation: Math.PI,
  capsuleHeight: 1.0,
  capsuleRadius: 0.4,
};

export function Player({ config = DEFAULT_CONFIG }: { config?: Partial<PlayerConfig> }) {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const rigidBodyRef = useRef<RapierRigidBody>(null);
  const meshRef = useRef<THREE.Group>(null);
  const velocityRef = useRef(new THREE.Vector3());
  const targetVelocityRef = useRef(new THREE.Vector3());
  const rotationRef = useRef(cfg.spawnRotation);

  const input = useInputLayer();
  const setPlayerPosition = useGameStore(s => s.setPlayerPosition);
  const isFrozen = useGameStore(s => s.isPlayerFrozen);

  useFrame((_, delta) => {
    if (!rigidBodyRef.current || isFrozen) return;

    const { velocity, rotation } = resolveVelocity(
      input,
      velocityRef.current,
      rotationRef.current,
      cfg,
      delta
    );

    velocityRef.current.copy(velocity);
    rotationRef.current = rotation;

    const current = rigidBodyRef.current.translation();
    rigidBodyRef.current.setNextKinematicTranslation({
      x: current.x + velocity.x * delta,
      y: current.y,
      z: current.z + velocity.z * delta,
    });

    if (meshRef.current) {
      meshRef.current.rotation.y = rotation;
    }

    setPlayerPosition([current.x, current.y, current.z]);
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      type="kinematicPosition"
      position={cfg.spawnPosition}
      enabledRotations={[false, false, false]}
    >
      <CapsuleCollider args={[cfg.capsuleHeight / 2, cfg.capsuleRadius]} />
      <group ref={meshRef}>
        {/* Capsule mesh — replace with GLB in Sprint 02 */}
        <mesh castShadow>
          <capsuleGeometry args={[cfg.capsuleRadius, cfg.capsuleHeight, 4, 8]} />
          <meshStandardMaterial color="#4a6741" />
        </mesh>
      </group>
    </RigidBody>
  );
}
```

```typescript
// src/game/player/useInputLayer.ts
'use client';

import { useEffect, useRef } from 'react';
import type { PlayerInputState } from './types';

const KEY_MAP: Record<string, keyof PlayerInputState> = {
  KeyW: 'forward', ArrowUp: 'forward',
  KeyS: 'backward', ArrowDown: 'backward',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'run', ShiftRight: 'run',
  KeyE: 'interact',
};

export function useInputLayer(): PlayerInputState {
  const state = useRef<PlayerInputState>({
    forward: false, backward: false,
    left: false, right: false,
    run: false, interact: false,
  });

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const key = KEY_MAP[e.code];
      if (key) state.current[key] = true;
    };
    const onUp = (e: KeyboardEvent) => {
      const key = KEY_MAP[e.code];
      if (key) state.current[key] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  return state.current;
}
```

```typescript
// src/game/player/velocityResolver.ts
import * as THREE from 'three';
import type { PlayerInputState, PlayerConfig } from './types';

const _dir = new THREE.Vector3();
const _target = new THREE.Vector3();

export function resolveVelocity(
  input: PlayerInputState,
  current: THREE.Vector3,
  currentRotation: number,
  cfg: PlayerConfig,
  delta: number
): { velocity: THREE.Vector3; rotation: number } {
  _dir.set(0, 0, 0);

  if (input.forward)  _dir.z -= 1;
  if (input.backward) _dir.z += 1;
  if (input.left)     _dir.x -= 1;
  if (input.right)    _dir.x += 1;

  const isMoving = _dir.lengthSq() > 0;
  _dir.normalize();

  const speed = input.run ? cfg.runSpeed : cfg.walkSpeed;
  _target.copy(_dir).multiplyScalar(speed);

  const factor = isMoving ? cfg.acceleration : cfg.deceleration;
  current.lerp(_target, factor);

  // Snap rotation to movement direction
  let newRotation = currentRotation;
  if (isMoving) {
    newRotation = Math.atan2(_dir.x, _dir.z);
  }

  return { velocity: current, rotation: newRotation };
}
```

### 2.4 Folder Ownership

```
src/game/player/
├── Player.tsx              # R3F component — RigidBody + mesh
├── useInputLayer.ts        # Raw keyboard state hook
├── velocityResolver.ts     # Pure function — input → velocity (testable)
├── usePlayerController.ts  # Imperative handle (freeze, teleport)
└── types.ts                # PlayerConfig, IPlayerController, etc.
```

**Rules:** No JSX in `velocityResolver.ts`. No Three.js in `useInputLayer.ts`. No game logic outside this folder. UI components never import from `game/player/` directly — use GameStore.

### 2.5 Lifecycle

```
mount → useInputLayer attaches window listeners
      → RigidBody spawns at spawnPosition
      → useFrame loop begins (velocity resolve → RigidBody write → store publish)

freeze (panel open) → isFrozen=true → useFrame skips velocity resolve
                    → velocity zeroes naturally via deceleration
                    → input still captured (ignored)

unfreeze (panel close) → isFrozen=false → movement resumes

unmount → window listeners removed → RigidBody removed from physics world
```

---

## 3. Third-Person Camera

### 3.1 Architecture Diagram

```
┌──────────────────────────────────────────────────────┐
│               CameraController                       │
│                                                      │
│  ┌─────────────────┐   ┌─────────────────────────┐  │
│  │  TargetResolver │   │   CollisionProbe        │  │
│  │  (player pos +  │   │  (raycast between cam   │  │
│  │   yaw offset)   │   │   and player; pull in   │  │
│  └────────┬────────┘   │   if occluded)          │  │
│           │            └──────────┬──────────────┘  │
│           │                       │                 │
│           ▼                       ▼                 │
│  ┌────────────────────────────────────────────┐     │
│  │            LerpedPositionWriter            │     │
│  │  (lerps camera.position toward target;     │     │
│  │   lerps camera.lookAt toward player head)  │     │
│  └────────────────────────────────────────────┘     │
│                                                      │
│  ┌──────────────────────────────────────────┐        │
│  │  OrbitInput (optional — mouse drag)      │        │
│  │  Adds yaw/pitch delta to offset          │        │
│  └──────────────────────────────────────────┘        │
└──────────────────────────────────────────────────────┘
```

### 3.2 TypeScript Contracts

```typescript
// src/game/camera/types.ts

export interface CameraConfig {
  offset: THREE.Vector3;        // default: (0, 2.5, 6)
  lookAtOffset: THREE.Vector3;  // default: (0, 1.0, 0) above player feet
  smoothness: number;           // 0–1 lerp — default: 0.08
  minZoom: number;              // default: 3
  maxZoom: number;              // default: 10
  collisionLayers: number[];    // rapier collision groups to probe
  orbitEnabled: boolean;        // default: true (Sprint 02+)
  maxPitchUp: number;           // radians — default: Math.PI / 3
  maxPitchDown: number;         // radians — default: -Math.PI / 6
}

export interface CameraState {
  yaw: number;       // horizontal orbit angle
  pitch: number;     // vertical orbit angle
  zoomDistance: number;
  isOccluded: boolean;
}

export interface ICameraController {
  setTarget(position: THREE.Vector3): void;
  setOrbitEnabled(enabled: boolean): void;
  snapToPosition(position: THREE.Vector3, rotation: number): void;
  getForwardVector(): THREE.Vector3;
  dispose(): void;
}
```

### 3.3 Implementation Skeleton

```typescript
// src/game/camera/CameraController.tsx
'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGameStore } from '@/store/useGameStore';
import * as THREE from 'three';
import type { CameraConfig } from './types';

const DEFAULT_CONFIG: CameraConfig = {
  offset: new THREE.Vector3(0, 2.5, 6),
  lookAtOffset: new THREE.Vector3(0, 1.0, 0),
  smoothness: 0.08,
  minZoom: 3,
  maxZoom: 10,
  collisionLayers: [],
  orbitEnabled: false,
  maxPitchUp: Math.PI / 3,
  maxPitchDown: -Math.PI / 6,
};

// Reusable vectors — allocated once, never inside useFrame
const _targetPos = new THREE.Vector3();
const _cameraTarget = new THREE.Vector3();
const _lookAtPos = new THREE.Vector3();
const _spherical = new THREE.Spherical();

export function CameraController({ config = {} }: { config?: Partial<CameraConfig> }) {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const { camera } = useThree();
  const playerPosition = useGameStore(s => s.playerPosition);
  const yawRef = useRef(0);
  const pitchRef = useRef(0.3);
  const zoomRef = useRef(6);

  useFrame(() => {
    _targetPos.set(...playerPosition);

    // Compute camera position from spherical offset
    _spherical.set(zoomRef.current, Math.PI / 2 - pitchRef.current, yawRef.current);
    _cameraTarget.setFromSpherical(_spherical).add(_targetPos);

    // Lerp camera position
    camera.position.lerp(_cameraTarget, cfg.smoothness);

    // LookAt player head
    _lookAtPos.copy(_targetPos).add(cfg.lookAtOffset);
    camera.lookAt(_lookAtPos);
  });

  return null; // No DOM output — pure imperative camera control
}
```

```typescript
// src/game/camera/useOrbitInput.ts
'use client';

import { useEffect, useRef } from 'react';

interface OrbitDelta {
  yaw: number;
  pitch: number;
  zoom: number;
}

export function useOrbitInput(): React.MutableRefObject<OrbitDelta> {
  const delta = useRef<OrbitDelta>({ yaw: 0, pitch: 0, zoom: 0 });

  useEffect(() => {
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 2) { isDragging = true; lastX = e.clientX; lastY = e.clientY; }
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      delta.current.yaw += (e.clientX - lastX) * 0.005;
      delta.current.pitch += (e.clientY - lastY) * 0.005;
      lastX = e.clientX; lastY = e.clientY;
    };
    const onMouseUp = () => { isDragging = false; };
    const onWheel = (e: WheelEvent) => { delta.current.zoom += e.deltaY * 0.01; };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  return delta;
}
```

### 3.4 Folder Ownership

```
src/game/camera/
├── CameraController.tsx    # R3F component — pure useFrame camera logic
├── useOrbitInput.ts        # Mouse drag → yaw/pitch delta
├── CollisionProbe.ts       # Raycast between cam and player (Sprint 02)
└── types.ts                # CameraConfig, ICameraController
```

**Rules:** Never import player internals — read `playerPosition` from GameStore only. Never use `setState` inside `useFrame` (write to refs, let Zustand sync outside the frame loop).

### 3.5 Lifecycle

```
mount → read playerPosition from store
      → begin useFrame loop (lerp to offset position, lookAt player head)

orbitEnabled=true → useOrbitInput attaches mouse listeners
                  → yaw/pitch refs update from drag delta

panel open → camera mode switches to 'panel' (lerp to fixed angle, closer zoom)
           → orbit disabled

panel close → camera mode restores to 'follow'
            → orbit re-enabled

unmount → useFrame loop stops (R3F handles this automatically)
```

---

## 4. Interaction Framework

### 4.1 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    InteractionFramework                         │
│                                                                 │
│   ┌────────────────┐    ┌────────────────────────────────────┐  │
│   │ TriggerZone    │    │      ProximityDetector             │  │
│   │ (invisible     │    │  (each frame: check playerPos      │  │
│   │  RigidBody     │    │   against all registered zones)    │  │
│   │  sensor)       │    └─────────────────┬──────────────────┘  │
│   └────────────────┘                      │                     │
│                                           │ nearest zone found  │
│   ┌───────────────────┐    ┌─────────────▼──────────────────┐   │
│   │ InteractionPrompt │◄───│      InteractionManager        │   │
│   │ ("[E] Learn More")│    │  - tracks nearestZone          │   │
│   │ (DOM overlay)     │    │  - listens for E key           │   │
│   └───────────────────┘    │  - fires EventSystem.emit()    │   │
│                            └─────────────┬──────────────────┘   │
│                                          │                      │
│                            ┌─────────────▼──────────────────┐   │
│                            │       PanelRouter              │   │
│                            │  (maps zoneId → panel type)    │   │
│                            │  → dispatches PANEL_OPEN event │   │
│                            └────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 TypeScript Contracts

```typescript
// src/game/interaction/types.ts

export type PanelType =
  | 'about'
  | 'skills'
  | 'project'
  | 'achievement'
  | 'vision'
  | 'easter_egg'
  | 'sign';

export interface TriggerZoneConfig {
  id: string;
  label: string;               // shown in prompt: "[E] {label}"
  position: [number, number, number];
  radius: number;              // trigger radius in world units
  panelType: PanelType;
  panelContentId: string;      // references portfolio/data/ by ID
  cooldown?: number;           // ms before re-triggerable — default: 500
  oneShot?: boolean;           // true = only triggers once per session
  onTrigger?: () => void;      // optional side effect (play sound, etc.)
}

export interface TriggerZoneState {
  id: string;
  isNearby: boolean;
  hasBeenTriggered: boolean;
  lastTriggeredAt: number;
}

export interface IInteractionManager {
  register(zone: TriggerZoneConfig): void;
  unregister(id: string): void;
  getNearestZone(): TriggerZoneConfig | null;
  setEnabled(enabled: boolean): void;
}
```

### 4.3 Implementation Skeleton

```typescript
// src/game/interaction/InteractionSystem.tsx
'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/useGameStore';
import { useEventSystem } from '@/lib/eventSystem';
import * as THREE from 'three';
import type { TriggerZoneConfig } from './types';

const _playerPos = new THREE.Vector3();
const _zonePos = new THREE.Vector3();

interface Props {
  zones: TriggerZoneConfig[];
}

export function InteractionSystem({ zones }: Props) {
  const nearestZoneRef = useRef<TriggerZoneConfig | null>(null);
  const triggeredRef = useRef<Set<string>>(new Set());
  const playerPosition = useGameStore(s => s.playerPosition);
  const setNearestInteraction = useGameStore(s => s.setNearestInteraction);
  const isEnabled = useGameStore(s => !s.isPanelOpen);
  const { emit } = useEventSystem();

  useFrame(() => {
    if (!isEnabled) {
      if (nearestZoneRef.current !== null) {
        nearestZoneRef.current = null;
        setNearestInteraction(null);
      }
      return;
    }

    _playerPos.set(...playerPosition);

    let nearest: TriggerZoneConfig | null = null;
    let minDist = Infinity;

    for (const zone of zones) {
      _zonePos.set(...zone.position);
      const dist = _playerPos.distanceTo(_zonePos);
      if (dist < zone.radius && dist < minDist) {
        minDist = dist;
        nearest = zone;
      }
    }

    if (nearest?.id !== nearestZoneRef.current?.id) {
      nearestZoneRef.current = nearest;
      setNearestInteraction(nearest ? nearest.id : null);
    }
  });

  useEffect(() => {
    const handleKeyE = (e: KeyboardEvent) => {
      if (e.code !== 'KeyE' || !isEnabled) return;
      const zone = nearestZoneRef.current;
      if (!zone) return;
      if (zone.oneShot && triggeredRef.current.has(zone.id)) return;

      triggeredRef.current.add(zone.id);
      zone.onTrigger?.();

      emit('interaction:trigger', {
        zoneId: zone.id,
        panelType: zone.panelType,
        contentId: zone.panelContentId,
      });
    };

    window.addEventListener('keydown', handleKeyE);
    return () => window.removeEventListener('keydown', handleKeyE);
  }, [isEnabled, emit]);

  return null;
}
```

```typescript
// src/game/interaction/InteractionPrompt.tsx
'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGameStore } from '@/store/useGameStore';

export function InteractionPrompt() {
  const ref = useRef<HTMLDivElement>(null);
  const nearestInteraction = useGameStore(s => s.nearestInteractionId);
  const zones = useGameStore(s => s.interactionZones);
  const zone = zones.find(z => z.id === nearestInteraction);

  useEffect(() => {
    if (!ref.current) return;
    if (zone) {
      gsap.to(ref.current, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
    } else {
      gsap.to(ref.current, { opacity: 0, y: 8, duration: 0.2, ease: 'power2.in' });
    }
  }, [zone]);

  return (
    <div
      ref={ref}
      className="fixed bottom-10 left-1/2 -translate-x-1/2 opacity-0 translate-y-2
                 bg-black/60 backdrop-blur-sm border border-white/20 rounded-xl
                 px-6 py-3 text-white text-sm font-medium pointer-events-none"
      aria-live="polite"
    >
      <span className="text-emerald-400 font-bold">[E]</span>
      {zone ? ` ${zone.label}` : ''}
    </div>
  );
}
```

### 4.4 Folder Ownership

```
src/game/interaction/
├── InteractionSystem.tsx     # R3F component — useFrame proximity loop
├── InteractionPrompt.tsx     # DOM overlay — [E] prompt
├── useTriggerZones.ts        # Hook to register zones from building components
├── panelRouter.ts            # Maps zoneId + panelType → panel component
└── types.ts                  # TriggerZoneConfig, IInteractionManager
```

### 4.5 Lifecycle

```
mount → zones array passed as props (from BuildingManager)
      → useFrame begins proximity checking
      → E key listener attached

player enters zone radius
  → nearestZone set in ref + GameStore
  → InteractionPrompt fades in (GSAP)

player presses E
  → EventSystem.emit('interaction:trigger', payload)
  → GameStore: isPanelOpen = true, isPlayerFrozen = true
  → PanelRouter opens correct panel
  → InteractionPrompt fades out

panel closes
  → GameStore: isPanelOpen = false, isPlayerFrozen = false
  → proximity detection resumes
```

---

## 5. Building Manager

### 5.1 Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                       BuildingManager                            │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  BuildingRegistry  (Map<id, BuildingDefinition>)         │   │
│  └──────────────────────────────────────────────────────────┘   │
│                            │                                     │
│           ┌────────────────┼───────────────────┐                │
│           ▼                ▼                   ▼                │
│  ┌──────────────┐ ┌──────────────┐  ┌──────────────────────┐   │
│  │  VisibilityM │ │  LODManager  │  │  InteriorLoader      │   │
│  │  (frustum    │ │  (distance-  │  │  (lazy mount of      │   │
│  │   check +    │ │   based mesh │  │   interior meshes    │   │
│  │   distance)  │ │   switch)    │  │   when player < 15u) │   │
│  └──────────────┘ └──────────────┘  └──────────────────────┘   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  ColliderRegistry  (static RigidBody box colliders)      │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

### 5.2 TypeScript Contracts

```typescript
// src/world/buildings/types.ts

export type BuildingId =
  | 'main_entrance'
  | 'central_courtyard'
  | 'hall_of_origins'
  | 'ai_research_lab'
  | 'innovation_center'
  | 'founder_institute'
  | 'achievement_center';

export type BuildingState = 'unloaded' | 'exterior' | 'interior' | 'active';

export interface BuildingDefinition {
  id: BuildingId;
  displayName: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  exteriorRadius: number;      // LOD/culling radius
  interiorLoadRadius: number;  // load interior when player < this distance
  colliderSize: [number, number, number]; // box collider x,y,z
  contentPanelType: PanelType;
  triggerZones: TriggerZoneConfig[];
  portalEntrance?: [number, number, number]; // door position for E-to-enter
}

export interface BuildingRuntimeState {
  id: BuildingId;
  state: BuildingState;
  isVisible: boolean;
  isInteriorLoaded: boolean;
  currentLOD: 0 | 1 | 2;     // 0=full, 1=mid, 2=shell
}

export interface IBuildingManager {
  register(def: BuildingDefinition): void;
  getState(id: BuildingId): BuildingRuntimeState;
  getAllTriggerZones(): TriggerZoneConfig[];
  setActive(id: BuildingId): void;
}
```

### 5.3 Implementation Skeleton

```typescript
// src/world/buildings/BuildingManager.tsx
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/useGameStore';
import { BUILDING_DEFINITIONS } from './buildingDefinitions';
import * as THREE from 'three';

const _playerPos = new THREE.Vector3();
const _buildingPos = new THREE.Vector3();

export function BuildingManager() {
  const playerPosition = useGameStore(s => s.playerPosition);
  const buildingStates = useGameStore(s => s.buildingStates);
  const updateBuildingState = useGameStore(s => s.updateBuildingState);

  useFrame(() => {
    _playerPos.set(...playerPosition);

    for (const def of BUILDING_DEFINITIONS) {
      _buildingPos.set(...def.position);
      const dist = _playerPos.distanceTo(_buildingPos);

      const isVisible = dist < def.exteriorRadius * 2;
      const isInteriorLoaded = dist < def.interiorLoadRadius;
      const currentLOD: 0 | 1 | 2 =
        dist < 20 ? 0 : dist < 50 ? 1 : 2;

      const current = buildingStates[def.id];
      if (
        current?.isVisible !== isVisible ||
        current?.isInteriorLoaded !== isInteriorLoaded ||
        current?.currentLOD !== currentLOD
      ) {
        updateBuildingState(def.id, { isVisible, isInteriorLoaded, currentLOD });
      }
    }
  });

  return (
    <>
      {BUILDING_DEFINITIONS.map(def => (
        <BuildingInstance key={def.id} definition={def} />
      ))}
    </>
  );
}
```

```typescript
// src/world/buildings/buildingDefinitions.ts
import type { BuildingDefinition } from './types';

export const BUILDING_DEFINITIONS: BuildingDefinition[] = [
  {
    id: 'main_entrance',
    displayName: 'Main Entrance',
    position: [0, 0, 40],
    rotation: [0, Math.PI, 0],
    exteriorRadius: 30,
    interiorLoadRadius: 0,        // no interior
    colliderSize: [20, 10, 4],
    contentPanelType: 'about',
    triggerZones: [
      {
        id: 'entrance_sign',
        label: 'Welcome',
        position: [0, 1, 36],
        radius: 5,
        panelType: 'about',
        panelContentId: 'welcome',
      },
    ],
  },
  {
    id: 'hall_of_origins',
    displayName: 'Hall of Origins',
    position: [-25, 0, -10],
    exteriorRadius: 25,
    interiorLoadRadius: 12,
    colliderSize: [16, 12, 16],
    contentPanelType: 'about',
    triggerZones: [
      {
        id: 'hoo_story',
        label: 'Read My Story',
        position: [-25, 1, -4],
        radius: 5,
        panelType: 'about',
        panelContentId: 'timeline',
      },
    ],
  },
  // ... remaining buildings defined identically
];
```

### 5.4 Folder Ownership

```
src/world/buildings/
├── BuildingManager.tsx        # Manager component — LOD + visibility loop
├── buildingDefinitions.ts     # Static config for all 7 buildings
├── BuildingInstance.tsx       # Per-building: LOD switch + interior lazy load
├── HallOfOrigins.tsx          # Exterior + interior meshes
├── AIResearchLab.tsx
├── InnovationCenter.tsx
├── FounderInstitute.tsx
├── AchievementCenter.tsx
├── MainEntrance.tsx
├── CentralCourtyard.tsx
└── types.ts
```

### 5.5 Lifecycle

```
boot → BUILDING_DEFINITIONS loaded (static data, no network)
     → all buildings registered in BuildingRegistry
     → useFrame LOD loop begins

per-frame → player distance computed for each building
          → LOD level updated in GameStore
          → BuildingInstance re-renders with new LOD mesh

player approaches building (< interiorLoadRadius)
  → interior GLB loaded via AssetStreamingSystem
  → interior meshes mounted
  → trigger zones become active

player moves away
  → interior unmounted (Suspense fallback)
  → LOD drops back to shell
```

---

## 6. Scene Manager

### 6.1 Architecture Diagram

```
┌───────────────────────────────────────────────────────────────┐
│                       SceneManager                            │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  SceneState Machine                                     │  │
│  │                                                         │  │
│  │  loading → exploring → panel_open → transitioning      │  │
│  │     │                                    │             │  │
│  │     └────────────────────────────────────┘             │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌─────────────────┐   ┌─────────────────────────────────┐   │
│  │  TransitionMgr  │   │  LoadingOrchestrator            │   │
│  │  (GSAP fades +  │   │  (tracks asset promises;        │   │
│  │  camera anim)   │   │   resolves loading state)       │   │
│  └─────────────────┘   └─────────────────────────────────┘   │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  World Assembly  (single source of children)            │  │
│  │  <Physics> > <Campus> > <BuildingManager>               │  │
│  │  > <Player> > <CameraController> > <InteractionSystem>  │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### 6.2 TypeScript Contracts

```typescript
// src/game/scene/types.ts

export type SceneMode =
  | 'loading'
  | 'exploring'
  | 'panel_open'
  | 'transitioning'
  | 'error';

export interface SceneTransition {
  from: SceneMode;
  to: SceneMode;
  duration: number;
  onComplete?: () => void;
}

export interface ISceneManager {
  getMode(): SceneMode;
  transition(to: SceneMode, options?: Partial<SceneTransition>): Promise<void>;
  registerErrorBoundary(handler: (error: Error) => void): void;
}
```

### 6.3 Implementation Skeleton

```typescript
// src/game/scene/SceneManager.tsx
'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { useEventSystem } from '@/lib/eventSystem';
import { gsap } from 'gsap';

export function SceneManager() {
  const { emit, on } = useEventSystem();
  const setSceneMode = useGameStore(s => s.setSceneMode);
  const sceneMode = useGameStore(s => s.sceneMode);

  useEffect(() => {
    // Listen for interaction events → transition to panel_open
    const unsubInteract = on('interaction:trigger', () => {
      setSceneMode('panel_open');
    });

    const unsubPanelClose = on('panel:close', () => {
      setSceneMode('exploring');
    });

    return () => {
      unsubInteract();
      unsubPanelClose();
    };
  }, [on, setSceneMode]);

  // Freeze player when panel is open
  useEffect(() => {
    const store = useGameStore.getState();
    store.setPlayerFrozen(sceneMode === 'panel_open' || sceneMode === 'transitioning');
  }, [sceneMode]);

  return null;
}

// src/app/page.tsx — World Assembly (canonical entry point)
'use client';

import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense } from 'react';
import { Campus } from '@/world/campus/Campus';
import { BuildingManager } from '@/world/buildings/BuildingManager';
import { Player } from '@/game/player/Player';
import { CameraController } from '@/game/camera/CameraController';
import { InteractionSystem } from '@/game/interaction/InteractionSystem';
import { SceneManager } from '@/game/scene/SceneManager';
import { InteractionPrompt } from '@/game/interaction/InteractionPrompt';
import { LoadingScreen } from '@/ui/overlays/LoadingScreen';
import { PanelRouter } from '@/ui/panels/PanelRouter';
import { HUD } from '@/ui/overlays/HUD';
import { BUILDING_DEFINITIONS } from '@/world/buildings/buildingDefinitions';

export default function HomePage() {
  const allZones = BUILDING_DEFINITIONS.flatMap(b => b.triggerZones);

  return (
    <>
      {/* 3D World */}
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true }}
        shadows
        camera={{ fov: 60, near: 0.1, far: 200 }}
        style={{ width: '100vw', height: '100vh' }}
      >
        <Suspense fallback={null}>
          <Physics gravity={[0, -30, 0]}>
            <Campus />
            <BuildingManager />
            <Player />
            <CameraController />
            <InteractionSystem zones={allZones} />
          </Physics>
          <SceneManager />
        </Suspense>
      </Canvas>

      {/* DOM UI Overlay */}
      <LoadingScreen />
      <HUD />
      <InteractionPrompt />
      <PanelRouter />
    </>
  );
}
```

### 6.4 Folder Ownership

```
src/game/scene/
├── SceneManager.tsx     # State machine — listens to events, drives transitions
└── types.ts             # SceneMode, SceneTransition, ISceneManager

src/app/
├── page.tsx             # World Assembly — canonical composition root
├── layout.tsx           # Providers: Zustand, ErrorBoundary
└── globals.css
```

---

## 7. Portfolio Content System

### 7.1 Architecture Diagram

```
┌────────────────────────────────────────────────────────────────┐
│                   PortfolioContentSystem                       │
│                                                                │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  Data Layer (portfolio/data/*.ts)                      │   │
│  │  about.ts · skills.ts · projects.ts · achievements.ts │   │
│  │  vision.ts                                             │   │
│  └──────────────────────────┬─────────────────────────────┘   │
│                             │                                  │
│                             ▼ (typed access)                   │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  ContentRegistry (Map<contentId, ContentItem>)         │   │
│  │  usePortfolioContent(id) hook → typed data             │   │
│  └──────────────────────────┬─────────────────────────────┘   │
│                             │                                  │
│                             ▼                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │  Panel Components (UI layer consumes content)          │   │
│  │  AboutPanel · SkillsPanel · ProjectPanel               │   │
│  │  AchievementPanel · VisionPanel                        │   │
│  └────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┘
```

### 7.2 TypeScript Contracts

```typescript
// src/portfolio/types/index.ts

export interface Project {
  id: string;
  title: string;
  summary: string;              // 1-line for booth display
  description: string;          // full panel description
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  images: string[];             // public/ paths
  features: string[];           // bullet points in panel
  highlight: boolean;           // featured in Innovation Center
}

export interface SkillCategory {
  id: string;
  name: string;                 // "AI / ML", "Frontend", etc.
  icon: string;                 // emoji or icon name
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;   // proficiency for visual bar
  tags?: string[];
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  institution: string;
  description: string;
  type: 'education' | 'project' | 'milestone' | 'certification';
  icon?: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  type: 'certificate' | 'award' | 'internship' | 'milestone';
  credentialUrl?: string;
}

export interface VisionEntry {
  id: string;
  title: string;
  description: string;
  timeframe: 'short' | 'mid' | 'long';
  icon?: string;
}

export type ContentItem =
  | { type: 'project'; data: Project }
  | { type: 'skills'; data: SkillCategory[] }
  | { type: 'timeline'; data: TimelineEntry[] }
  | { type: 'achievements'; data: Achievement[] }
  | { type: 'vision'; data: VisionEntry[] };
```

```typescript
// src/portfolio/usePortfolioContent.ts
import { ABOUT_DATA } from './data/about';
import { SKILLS_DATA } from './data/skills';
import { PROJECTS_DATA } from './data/projects';
import { ACHIEVEMENTS_DATA } from './data/achievements';
import { VISION_DATA } from './data/vision';
import type { ContentItem } from './types';

const CONTENT_REGISTRY: Record<string, ContentItem> = {
  // About / Timeline
  timeline:      { type: 'timeline', data: ABOUT_DATA },
  welcome:       { type: 'timeline', data: ABOUT_DATA.slice(0, 1) },

  // Skills
  skills_all:    { type: 'skills', data: SKILLS_DATA },

  // Projects (one entry per project id)
  ...Object.fromEntries(
    PROJECTS_DATA.map(p => [p.id, { type: 'project', data: p }])
  ),

  // Achievements
  achievements:  { type: 'achievements', data: ACHIEVEMENTS_DATA },

  // Vision
  vision:        { type: 'vision', data: VISION_DATA },
};

export function usePortfolioContent(contentId: string): ContentItem | null {
  return CONTENT_REGISTRY[contentId] ?? null;
}
```

### 7.3 Sample Data File

```typescript
// src/portfolio/data/projects.ts
import type { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'ai_doc_qa',
    title: 'AI Document Q&A Chatbot',
    summary: 'RAG pipeline chatbot for PDF/document querying',
    description: `A production-grade RAG pipeline using LangChain, FAISS, 
    and Groq API. Users upload documents and ask natural language questions. 
    Built with Streamlit UI and HuggingFace embeddings.`,
    technologies: ['Python', 'LangChain', 'FAISS', 'Groq API', 'Streamlit', 'HuggingFace'],
    githubUrl: 'https://github.com/kommulasubash/ai-doc-qa',
    images: ['/assets/projects/doc-qa-preview.webp'],
    features: [
      'Multi-document ingestion and chunking',
      'Semantic search via FAISS vector store',
      'Sub-second response with Groq LLaMA3',
      'Source attribution per answer',
    ],
    highlight: true,
  },
  // ... remaining projects
];
```

### 7.4 Folder Ownership

```
src/portfolio/
├── data/
│   ├── about.ts           # TimelineEntry[]
│   ├── skills.ts          # SkillCategory[]
│   ├── projects.ts        # Project[]
│   ├── achievements.ts    # Achievement[]
│   └── vision.ts          # VisionEntry[]
├── types/
│   └── index.ts           # All portfolio interfaces
└── usePortfolioContent.ts # Registry + typed hook
```

**Rule:** No JSX, no Three.js, no game logic in this folder. Pure data + types only.

---

## 8. Event System

### 8.1 Architecture Diagram

```
┌──────────────────────────────────────────────────────────┐
│                      EventSystem                         │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │  EventBus (pub/sub, typed, singleton)              │  │
│  │                                                    │  │
│  │  emit(eventName, payload) → notifies all listeners │  │
│  │  on(eventName, callback) → returns unsubscribe fn  │  │
│  │  off(eventName, callback)                          │  │
│  └─────────────────────────────┬──────────────────────┘  │
│                                │                         │
│           ┌────────────────────┼─────────────────────┐   │
│           ▼                    ▼                     ▼   │
│   SceneManager           AudioSystem           SaveState │
│   (mode transitions)     (play sounds)         (persist) │
└──────────────────────────────────────────────────────────┘
```

### 8.2 TypeScript Contracts

```typescript
// src/lib/eventSystem.ts

export interface GameEventMap {
  // Interaction
  'interaction:trigger': { zoneId: string; panelType: PanelType; contentId: string };
  'interaction:enter_zone': { zoneId: string };
  'interaction:exit_zone': { zoneId: string };

  // Panels
  'panel:open': { panelType: PanelType; contentId: string };
  'panel:close': { panelType: PanelType };

  // Player
  'player:move': { position: [number, number, number] };
  'player:idle': void;
  'player:run': void;

  // Buildings
  'building:enter': { buildingId: BuildingId };
  'building:exit': { buildingId: BuildingId };
  'building:interior_loaded': { buildingId: BuildingId };

  // Easter Eggs
  'easter_egg:found': { eggId: string; message: string };

  // Audio
  'audio:play_sfx': { clip: AudioClipId };
  'audio:set_ambient': { track: AmbientTrackId };

  // Scene
  'scene:loaded': void;
  'scene:error': { error: Error };

  // Assets
  'asset:loaded': { assetId: string };
  'asset:error': { assetId: string; error: Error };

  // Save
  'save:write': void;
  'save:restore': { data: SaveData };
}

type EventCallback<T> = (payload: T) => void;
type Unsubscribe = () => void;

class TypedEventBus {
  private listeners = new Map<string, Set<Function>>();

  emit<K extends keyof GameEventMap>(event: K, payload: GameEventMap[K]): void {
    this.listeners.get(event)?.forEach(cb => cb(payload));
  }

  on<K extends keyof GameEventMap>(
    event: K,
    callback: EventCallback<GameEventMap[K]>
  ): Unsubscribe {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
    return () => this.listeners.get(event)?.delete(callback);
  }

  off<K extends keyof GameEventMap>(
    event: K,
    callback: EventCallback<GameEventMap[K]>
  ): void {
    this.listeners.get(event)?.delete(callback);
  }

  clear(): void {
    this.listeners.clear();
  }
}

// Singleton — one bus for the entire app lifetime
export const eventBus = new TypedEventBus();

// React hook for component access
import { useCallback } from 'react';

export function useEventSystem() {
  const emit = useCallback(eventBus.emit.bind(eventBus), []);
  const on = useCallback(eventBus.on.bind(eventBus), []);
  const off = useCallback(eventBus.off.bind(eventBus), []);
  return { emit, on, off };
}
```

### 8.3 Folder Ownership

```
src/lib/
├── eventSystem.ts     # TypedEventBus singleton + useEventSystem hook
└── utils.ts
```

**Rule:** No game logic inside eventSystem.ts. It is a dumb pipe only. No Zustand imports. No R3F imports. Pure TypeScript.

---

## 9. Audio System

### 9.1 Architecture Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                       AudioSystem                            │
│                                                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  AudioContext (created on first user gesture)         │  │
│  └──────────────────────────┬────────────────────────────┘  │
│                             │                               │
│           ┌─────────────────┼──────────────────┐            │
│           ▼                 ▼                  ▼            │
│   ┌──────────────┐ ┌──────────────┐  ┌──────────────────┐  │
│   │ AmbientLayer │ │   SFXLayer   │  │  SpatialLayer    │  │
│   │ (looping     │ │ (one-shot    │  │  (positional 3D  │  │
│   │  background) │ │  effects)    │  │  audio via R3F   │  │
│   └──────────────┘ └──────────────┘  │  PositionalAudio)│  │
│                                      └──────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  VolumeController  (master · ambient · sfx sliders)   │  │
│  └───────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

### 9.2 TypeScript Contracts

```typescript
// src/game/audio/types.ts

export type AmbientTrackId =
  | 'campus_morning'     // birds, wind, distant chatter
  | 'hall_interior'      // quiet hum, echo
  | 'lab_interior'       // keyboard clicks, server hum
  | 'innovation_interior'; // collaborative buzz

export type AudioClipId =
  | 'footstep_grass'
  | 'footstep_stone'
  | 'panel_open'
  | 'panel_close'
  | 'interact_hover'
  | 'easter_egg_found'
  | 'ui_click';

export interface AudioSettings {
  masterVolume: number;    // 0–1
  ambientVolume: number;   // 0–1
  sfxVolume: number;       // 0–1
  enabled: boolean;
}

export interface IAudioSystem {
  init(): Promise<void>;                       // call on first user gesture
  playAmbient(track: AmbientTrackId): void;
  stopAmbient(fadeMs?: number): void;
  playSFX(clip: AudioClipId): void;
  setSettings(settings: Partial<AudioSettings>): void;
  dispose(): void;
}
```

### 9.3 Implementation Skeleton

```typescript
// src/game/audio/AudioSystem.ts

import { eventBus } from '@/lib/eventSystem';
import type { AudioSettings, IAudioSystem, AmbientTrackId, AudioClipId } from './types';

const AMBIENT_PATHS: Record<AmbientTrackId, string> = {
  campus_morning:      '/assets/audio/ambient_campus.mp3',
  hall_interior:       '/assets/audio/ambient_hall.mp3',
  lab_interior:        '/assets/audio/ambient_lab.mp3',
  innovation_interior: '/assets/audio/ambient_innovation.mp3',
};

const SFX_PATHS: Record<AudioClipId, string> = {
  footstep_grass:   '/assets/audio/sfx_footstep_grass.mp3',
  footstep_stone:   '/assets/audio/sfx_footstep_stone.mp3',
  panel_open:       '/assets/audio/sfx_panel_open.mp3',
  panel_close:      '/assets/audio/sfx_panel_close.mp3',
  interact_hover:   '/assets/audio/sfx_hover.mp3',
  easter_egg_found: '/assets/audio/sfx_easter_egg.mp3',
  ui_click:         '/assets/audio/sfx_click.mp3',
};

class AudioSystemImpl implements IAudioSystem {
  private ctx: AudioContext | null = null;
  private ambientNode: AudioBufferSourceNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private bufferCache = new Map<string, AudioBuffer>();
  private settings: AudioSettings = {
    masterVolume: 0.8,
    ambientVolume: 0.4,
    sfxVolume: 1.0,
    enabled: true,
  };

  async init(): Promise<void> {
    if (this.ctx) return;
    this.ctx = new AudioContext();

    this.masterGain = this.ctx.createGain();
    this.ambientGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();

    this.masterGain.gain.value = this.settings.masterVolume;
    this.ambientGain.gain.value = this.settings.ambientVolume;
    this.sfxGain.gain.value = this.settings.sfxVolume;

    this.ambientGain.connect(this.masterGain);
    this.sfxGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Subscribe to game events
    eventBus.on('audio:play_sfx', ({ clip }) => this.playSFX(clip));
    eventBus.on('audio:set_ambient', ({ track }) => this.playAmbient(track));
    eventBus.on('building:enter', ({ buildingId }) => {
      const trackMap: Partial<Record<string, AmbientTrackId>> = {
        hall_of_origins: 'hall_interior',
        ai_research_lab: 'lab_interior',
        innovation_center: 'innovation_interior',
      };
      const track = trackMap[buildingId];
      if (track) this.playAmbient(track);
    });
    eventBus.on('building:exit', () => this.playAmbient('campus_morning'));
    eventBus.on('panel:open', () => this.playSFX('panel_open'));
    eventBus.on('panel:close', () => this.playSFX('panel_close'));
    eventBus.on('easter_egg:found', () => this.playSFX('easter_egg_found'));
  }

  private async loadBuffer(path: string): Promise<AudioBuffer> {
    if (this.bufferCache.has(path)) return this.bufferCache.get(path)!;
    const response = await fetch(path);
    const arrayBuffer = await response.arrayBuffer();
    const buffer = await this.ctx!.decodeAudioData(arrayBuffer);
    this.bufferCache.set(path, buffer);
    return buffer;
  }

  playAmbient(track: AmbientTrackId): void {
    if (!this.ctx || !this.settings.enabled) return;
    this.stopAmbient(500);
    const path = AMBIENT_PATHS[track];
    this.loadBuffer(path).then(buffer => {
      if (!this.ctx || !this.ambientGain) return;
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(this.ambientGain);
      source.start();
      this.ambientNode = source;
    });
  }

  stopAmbient(fadeMs = 0): void {
    if (!this.ambientNode || !this.ctx) return;
    if (fadeMs > 0 && this.ambientGain) {
      this.ambientGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + fadeMs / 1000);
      setTimeout(() => {
        this.ambientNode?.stop();
        this.ambientNode = null;
        if (this.ambientGain) this.ambientGain.gain.value = this.settings.ambientVolume;
      }, fadeMs);
    } else {
      this.ambientNode.stop();
      this.ambientNode = null;
    }
  }

  playSFX(clip: AudioClipId): void {
    if (!this.ctx || !this.sfxGain || !this.settings.enabled) return;
    const path = SFX_PATHS[clip];
    this.loadBuffer(path).then(buffer => {
      if (!this.ctx || !this.sfxGain) return;
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.sfxGain);
      source.start();
    });
  }

  setSettings(settings: Partial<AudioSettings>): void {
    this.settings = { ...this.settings, ...settings };
    if (this.masterGain) this.masterGain.gain.value = this.settings.masterVolume;
    if (this.ambientGain) this.ambientGain.gain.value = this.settings.ambientVolume;
    if (this.sfxGain) this.sfxGain.gain.value = this.settings.sfxVolume;
  }

  dispose(): void {
    this.stopAmbient();
    this.ctx?.close();
    this.ctx = null;
    this.bufferCache.clear();
  }
}

export const audioSystem = new AudioSystemImpl();
```

### 9.4 Folder Ownership

```
src/game/audio/
├── AudioSystem.ts       # Singleton class — Web Audio API implementation
├── useAudio.ts          # React hook to access audioSystem safely
└── types.ts             # AmbientTrackId, AudioClipId, IAudioSystem

public/assets/audio/     # .mp3 files (CC0 licensed)
```

---

## 10. Save State System

### 10.1 Architecture Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    SaveStateSystem                           │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  SaveData Schema (versioned)                          │  │
│  └──────────────────────────┬───────────────────────────┘   │
│                             │                               │
│       ┌─────────────────────┼──────────────────────┐        │
│       ▼                     ▼                      ▼        │
│  ┌──────────┐      ┌──────────────┐      ┌───────────────┐  │
│  │ Persister│      │   Migrator   │      │  HydrationMgr │  │
│  │(write to │      │(version 1→2→)│      │(on app boot:  │  │
│  │ localSt.)│      │              │      │ restore state)│  │
│  └──────────┘      └──────────────┘      └───────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

### 10.2 TypeScript Contracts

```typescript
// src/game/save/types.ts

export interface SaveData {
  version: number;            // for migration — current: 1
  lastVisited: string;        // ISO timestamp
  visitCount: number;
  discoveredEasterEggs: string[];           // eggIds
  visitedBuildings: BuildingId[];
  panelsOpened: string[];                   // contentIds
  audioSettings: AudioSettings;
  playerSpawnPosition: [number, number, number];  // resume at last position
}

export interface ISaveStateSystem {
  save(data: Partial<SaveData>): void;
  load(): SaveData | null;
  clear(): void;
  migrate(raw: unknown): SaveData;
}

const SAVE_KEY = 'subash_university_save_v1';
const CURRENT_VERSION = 1;
const DEFAULT_SAVE: SaveData = {
  version: CURRENT_VERSION,
  lastVisited: '',
  visitCount: 0,
  discoveredEasterEggs: [],
  visitedBuildings: [],
  panelsOpened: [],
  audioSettings: { masterVolume: 0.8, ambientVolume: 0.4, sfxVolume: 1.0, enabled: true },
  playerSpawnPosition: [0, 1, 40],
};
```

### 10.3 Implementation Skeleton

```typescript
// src/game/save/SaveStateSystem.ts

import { eventBus } from '@/lib/eventSystem';
import type { SaveData, ISaveStateSystem } from './types';

class SaveStateSystemImpl implements ISaveStateSystem {
  private current: SaveData = { ...DEFAULT_SAVE };

  hydrate(): void {
    const raw = this.load();
    if (raw) {
      this.current = raw;
      eventBus.emit('save:restore', { data: raw });
    }

    // Auto-save on events
    eventBus.on('easter_egg:found', ({ eggId }) => {
      if (!this.current.discoveredEasterEggs.includes(eggId)) {
        this.current.discoveredEasterEggs.push(eggId);
        this.persist();
      }
    });

    eventBus.on('building:enter', ({ buildingId }) => {
      if (!this.current.visitedBuildings.includes(buildingId)) {
        this.current.visitedBuildings.push(buildingId);
        this.persist();
      }
    });

    eventBus.on('panel:open', ({ contentId }) => {
      if (!this.current.panelsOpened.includes(contentId)) {
        this.current.panelsOpened.push(contentId);
        this.persist();
      }
    });
  }

  save(data: Partial<SaveData>): void {
    this.current = { ...this.current, ...data };
    this.persist();
  }

  private persist(): void {
    try {
      this.current.lastVisited = new Date().toISOString();
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.current));
      eventBus.emit('save:write', undefined);
    } catch {
      // localStorage unavailable (incognito, quota exceeded) — silent fail
    }
  }

  load(): SaveData | null {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      return this.migrate(JSON.parse(raw));
    } catch {
      return null;
    }
  }

  migrate(raw: unknown): SaveData {
    const data = raw as Partial<SaveData>;
    // Version migration: future v1→v2 transformations go here
    return { ...DEFAULT_SAVE, ...data, version: CURRENT_VERSION };
  }

  clear(): void {
    localStorage.removeItem(SAVE_KEY);
    this.current = { ...DEFAULT_SAVE };
  }
}

export const saveStateSystem = new SaveStateSystemImpl();
```

### 10.4 Folder Ownership

```
src/game/save/
├── SaveStateSystem.ts    # Singleton — localStorage read/write + migration
├── useSaveState.ts       # React hook for component access
└── types.ts              # SaveData, ISaveStateSystem
```

**Rules:** No Three.js. No R3F. No Zustand directly — communicate exclusively via EventBus. Pure Web API + TypeScript.

---

## 11. Asset Streaming System

### 11.1 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     AssetStreamingSystem                        │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  AssetManifest (all assets declared upfront)            │   │
│  │  { id, path, type, priority, preload }                  │   │
│  └──────────────────────────┬──────────────────────────────┘   │
│                             │                                   │
│         ┌───────────────────┼──────────────────────┐            │
│         ▼                   ▼                      ▼            │
│   ┌──────────┐    ┌──────────────────┐   ┌──────────────────┐  │
│   │ Priority │    │  Three.js Cache  │   │  Loading Progress│  │
│   │ Queue    │    │  (built-in GLB   │   │  Tracker         │  │
│   │ (high/   │    │   + texture      │   │  (0–100%)        │  │
│   │  med/low)│    │   cache)         │   └──────────────────┘  │
│   └──────────┘    └──────────────────┘                         │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  DynamicImport via React Suspense + useGLTF / useTexture│   │
│  │  (Drei — lazy loads by consumer, cached on second use)  │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 11.2 TypeScript Contracts

```typescript
// src/game/assets/types.ts

export type AssetType = 'model' | 'texture' | 'audio' | 'font';
export type AssetPriority = 'critical' | 'high' | 'medium' | 'low';

export interface AssetDefinition {
  id: string;
  path: string;               // public/ relative path
  type: AssetType;
  priority: AssetPriority;
  preload: boolean;           // true = load at boot; false = lazy
  draco?: boolean;            // GLB draco compression
  ktx2?: boolean;             // texture compression
}

export interface AssetLoadState {
  id: string;
  status: 'pending' | 'loading' | 'loaded' | 'error';
  progress: number;           // 0–1
  error?: Error;
}

export interface IAssetStreamingSystem {
  preloadCritical(): Promise<void>;
  getProgress(): number;     // 0–1 overall progress
  isReady(): boolean;
}
```

### 11.3 Implementation Skeleton

```typescript
// src/game/assets/assetManifest.ts
import type { AssetDefinition } from './types';

export const ASSET_MANIFEST: AssetDefinition[] = [
  // Critical — load at boot
  { id: 'player_model',    path: '/assets/models/player.glb',     type: 'model',   priority: 'critical', preload: true,  draco: true },
  { id: 'ground_texture',  path: '/assets/textures/grass.ktx2',   type: 'texture', priority: 'critical', preload: true,  ktx2: true },
  { id: 'campus_ambient',  path: '/assets/audio/ambient_campus.mp3', type: 'audio', priority: 'critical', preload: false },

  // High — load after scene is visible
  { id: 'entrance_model',  path: '/assets/models/entrance.glb',   type: 'model',   priority: 'high',     preload: false, draco: true },
  { id: 'courtyard_model', path: '/assets/models/courtyard.glb',  type: 'model',   priority: 'high',     preload: false, draco: true },
  { id: 'fountain_model',  path: '/assets/models/fountain.glb',   type: 'model',   priority: 'high',     preload: false, draco: true },

  // Medium — lazy load when player is nearby
  { id: 'hoo_interior',    path: '/assets/models/hoo_interior.glb',  type: 'model', priority: 'medium', preload: false, draco: true },
  { id: 'lab_interior',    path: '/assets/models/lab_interior.glb',  type: 'model', priority: 'medium', preload: false, draco: true },
  { id: 'innovation_int',  path: '/assets/models/innovation_interior.glb', type: 'model', priority: 'medium', preload: false, draco: true },
];
```

```typescript
// src/game/assets/useAssetLoader.ts
'use client';

import { useGLTF, useTexture } from '@react-three/drei';
import { ASSET_MANIFEST } from './assetManifest';

// Pre-warm Three.js cache for all GLB assets
// Call this once at app root level (inside Canvas)
export function usePreloadAssets() {
  const glbPaths = ASSET_MANIFEST
    .filter(a => a.type === 'model' && a.preload)
    .map(a => a.path);

  // useGLTF.preload() pre-fetches and caches without suspending
  glbPaths.forEach(p => useGLTF.preload(p));
}

// Usage inside BuildingInstance: suspends until loaded
export function useInteriorModel(buildingId: string) {
  const asset = ASSET_MANIFEST.find(a => a.id === `${buildingId}_interior`);
  if (!asset) return null;
  return useGLTF(asset.path);
}
```

```typescript
// src/game/assets/LoadingOrchestrator.tsx
'use client';

import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { useGameStore } from '@/store/useGameStore';

export function LoadingOrchestrator() {
  const { progress, active } = useProgress();
  const setProgress = useGameStore(s => s.setLoadingProgress);
  const setLoading = useGameStore(s => s.setLoading);

  useEffect(() => {
    setProgress(progress / 100);
    if (!active && progress === 100) {
      setTimeout(() => setLoading(false), 800); // minimum 800ms for drama
    }
  }, [progress, active, setProgress, setLoading]);

  return null;
}
```

### 11.4 Folder Ownership

```
src/game/assets/
├── assetManifest.ts       # Static list of all assets + priorities
├── useAssetLoader.ts      # useGLTF/useTexture wrappers + preload
├── LoadingOrchestrator.tsx # useProgress → GameStore sync
└── types.ts               # AssetDefinition, AssetLoadState
```

---

## 12. Cross-System Data Flow

### 12.1 Complete Frame-Level Data Flow

```
User presses W key
  ↓
useInputLayer.ts: input.forward = true
  ↓
velocityResolver.ts: velocity.z = -walkSpeed (pure fn, no side effects)
  ↓
Player.tsx (useFrame): rigidBodyRef.setNextKinematicTranslation(newPos)
  ↓
GameStore.setPlayerPosition([x, y, z])
  ↓
CameraController.tsx (useFrame): reads playerPosition → lerps camera
  ↓
InteractionSystem.tsx (useFrame): reads playerPosition → checks zone proximity
  ↓ (if near zone)
GameStore.setNearestInteraction(zoneId)
  ↓
InteractionPrompt.tsx: reads nearestInteractionId → GSAP fade in
```

### 12.2 Interaction Trigger Flow

```
Player presses E key
  ↓
InteractionSystem: emit('interaction:trigger', { zoneId, panelType, contentId })
  ↓
EventBus notifies:
  ├── SceneManager: setSceneMode('panel_open')
  │     ↓ GameStore: isPanelOpen=true, isPlayerFrozen=true
  ├── AudioSystem: playSFX('panel_open')
  └── SaveStateSystem: panelsOpened.push(contentId) + persist()
  ↓
GameStore: activePanelType + activePanelContentId set
  ↓
PanelRouter.tsx: reads activePanelType → renders correct Panel
  ↓
Panel.tsx: usePortfolioContent(contentId) → renders typed data
  ↓
GSAP: panel slides in from right (0.4s, ease: 'power3.out')
```

### 12.3 Building Approach Flow

```
Player walks toward Hall of Origins
  ↓
BuildingManager (useFrame): dist < interiorLoadRadius (12 units)
  ↓
GameStore: buildingStates.hall_of_origins.isInteriorLoaded = true
  ↓
BuildingInstance: <Suspense> boundary resolved → useGLTF interior model loaded
  ↓
Interior meshes mounted (RigidBodies for walls added to physics)
  ↓
AssetStreamingSystem: emit('asset:loaded', { assetId: 'hoo_interior' })
  ↓
AudioSystem: (on building:enter) → crossfade ambient to hall_interior
  ↓
SaveStateSystem: visitedBuildings.push('hall_of_origins')
```

---

## 13. Global Zustand Store

### 13.1 Full Store Contract

```typescript
// src/store/useGameStore.ts
import { create } from 'zustand';
import type { SceneMode } from '@/game/scene/types';
import type { BuildingId, BuildingRuntimeState } from '@/world/buildings/types';
import type { PanelType } from '@/game/interaction/types';
import type { AudioSettings } from '@/game/audio/types';

interface GameStore {
  // Scene
  sceneMode: SceneMode;
  setSceneMode: (mode: SceneMode) => void;
  loadingProgress: number;
  setLoadingProgress: (progress: number) => void;
  isLoading: boolean;
  setLoading: (v: boolean) => void;

  // Player
  playerPosition: [number, number, number];
  setPlayerPosition: (pos: [number, number, number]) => void;
  isPlayerFrozen: boolean;
  setPlayerFrozen: (frozen: boolean) => void;

  // Interaction
  nearestInteractionId: string | null;
  setNearestInteraction: (id: string | null) => void;
  interactionZones: TriggerZoneConfig[];  // populated from buildingDefinitions
  setInteractionZones: (zones: TriggerZoneConfig[]) => void;

  // Panels
  isPanelOpen: boolean;
  activePanelType: PanelType | null;
  activePanelContentId: string | null;
  openPanel: (type: PanelType, contentId: string) => void;
  closePanel: () => void;

  // Buildings
  buildingStates: Partial<Record<BuildingId, BuildingRuntimeState>>;
  updateBuildingState: (id: BuildingId, state: Partial<BuildingRuntimeState>) => void;

  // Audio
  audioSettings: AudioSettings;
  setAudioSettings: (settings: Partial<AudioSettings>) => void;

  // Easter Eggs
  discoveredEasterEggs: string[];
  discoverEasterEgg: (id: string) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  // Scene
  sceneMode: 'loading',
  setSceneMode: (mode) => set({ sceneMode: mode }),
  loadingProgress: 0,
  setLoadingProgress: (p) => set({ loadingProgress: p }),
  isLoading: true,
  setLoading: (v) => set({ isLoading: v }),

  // Player
  playerPosition: [0, 1, 40],
  setPlayerPosition: (pos) => set({ playerPosition: pos }),
  isPlayerFrozen: false,
  setPlayerFrozen: (frozen) => set({ isPlayerFrozen: frozen }),

  // Interaction
  nearestInteractionId: null,
  setNearestInteraction: (id) => set({ nearestInteractionId: id }),
  interactionZones: [],
  setInteractionZones: (zones) => set({ interactionZones: zones }),

  // Panels
  isPanelOpen: false,
  activePanelType: null,
  activePanelContentId: null,
  openPanel: (type, contentId) => set({
    isPanelOpen: true,
    activePanelType: type,
    activePanelContentId: contentId,
  }),
  closePanel: () => set({
    isPanelOpen: false,
    activePanelType: null,
    activePanelContentId: null,
  }),

  // Buildings
  buildingStates: {},
  updateBuildingState: (id, state) => set(s => ({
    buildingStates: {
      ...s.buildingStates,
      [id]: { ...s.buildingStates[id], ...state },
    },
  })),

  // Audio
  audioSettings: { masterVolume: 0.8, ambientVolume: 0.4, sfxVolume: 1.0, enabled: true },
  setAudioSettings: (settings) => set(s => ({
    audioSettings: { ...s.audioSettings, ...settings },
  })),

  // Easter Eggs
  discoveredEasterEggs: [],
  discoverEasterEgg: (id) => set(s => ({
    discoveredEasterEggs: [...s.discoveredEasterEggs, id],
  })),
}));
```

---

## 14. Performance Budget Allocation

### 14.1 Per-System Frame Budget (60 FPS = 16.6ms total)

| System | Budget | Strategy |
|--------|--------|----------|
| Three.js render | 8ms | Draw calls < 300; instancing; frustum cull |
| Rapier physics | 3ms | Simple colliders only (box/capsule); fixed timestep |
| PlayerController useFrame | 0.5ms | Ref-only writes; no setState in frame loop |
| CameraController useFrame | 0.5ms | Pre-allocated Vector3s; lerp only |
| InteractionSystem useFrame | 0.5ms | Distance checks (no raycasts) |
| BuildingManager useFrame | 1ms | Early exit if dist unchanged |
| React re-renders (stores) | 2ms | Zustand subscriptions scoped to slices |
| Miscellaneous | 1.1ms | Audio gain, EventBus callbacks |

### 14.2 Memory Budget

| Asset Type | Limit | Strategy |
|------------|-------|----------|
| GLB models total | < 50 MB | Draco compression; lazy load per building |
| Textures in GPU | < 256 MB | KTX2/WebP; max 2048px; shared atlases |
| Audio buffers | < 20 MB | MP3 128kbps; load on demand |
| Zustand state | < 1 MB | No storing 3D objects in store (refs only) |

### 14.3 60 FPS Rules (Non-Negotiable)

**Never in useFrame:**
- `useState` / `setState` calls
- `new THREE.Vector3()` — pre-allocate outside the loop
- `document.querySelector` or any DOM access
- JSON.parse / JSON.stringify
- Network requests

**Always in useFrame:**
- Ref-based writes (`ref.current.x = ...`)
- Pre-allocated reusable Vector3/Quaternion
- Early returns when state hasn't changed

---

## 15. TypeScript Configuration

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 16. Summary: System–Folder–Sprint Mapping

| System | Folder | Sprint | Priority |
|--------|--------|--------|----------|
| Player Controller | `src/game/player/` | Sprint 01 | P0 |
| Third-Person Camera | `src/game/camera/` | Sprint 01 | P0 |
| Scene Manager | `src/game/scene/` | Sprint 01 | P0 |
| Global Store | `src/store/` | Sprint 01 | P0 |
| Asset Streaming | `src/game/assets/` | Sprint 01 | P0 |
| Building Manager | `src/world/buildings/` | Sprint 02 | P1 |
| Interaction Framework | `src/game/interaction/` | Sprint 03 | P1 |
| Portfolio Content | `src/portfolio/` | Sprint 03 | P1 |
| Event System | `src/lib/eventSystem.ts` | Sprint 01 | P0 |
| Audio System | `src/game/audio/` | Sprint 05 | P2 |
| Save State System | `src/game/save/` | Sprint 05 | P2 |

---

*End of GAME-SYSTEMS-ARCHITECTURE.md — Implementation Ready*