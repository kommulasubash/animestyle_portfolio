# Subash University — Antigravity Execution Plan

> **Version:** 1.0  
> **Purpose:** Execution-ready blueprint for a solo developer using AI coding agents to build the Subash University MVP.  
> **Stack:** Next.js 15 · TypeScript · React Three Fiber · Three.js · React Three Rapier · Zustand · GSAP · TailwindCSS  
> **MVP Definition (from CLAUDE.md):** A visitor can enter the campus, explore freely, visit 3 core buildings, learn about Subash, view projects, and understand future goals — without assistance.

---

## How to Use This Document

1. **Work sequentially through phases.** Do not skip ahead.
2. **Copy each AI Prompt verbatim** into your AI agent tool. The prompts are self-contained.
3. **After the AI generates code, review it** against the Testing Criteria before accepting.
4. **Only mark a phase complete** when every Completion Criteria checkbox is checked.
5. **If a phase fails testing, stop.** Fix it before moving to the next phase.

---

## Global Rules (Apply to Every Phase)

| # | Rule | Violation = Redo |
|---|------|------------------|
| 1 | **Environment First.** World before UI. | Opening a huge modal without exploring = redo. |
| 2 | **Data-Driven.** No hardcoded text in 3D components or JSX. | Biography text inside a mesh = redo. |
| 3 | **Single Responsibility.** One component per system. | `CampusAndPlayerAndUI.tsx` = redo. |
| 4 | **Performance First.** 60 FPS is mandatory. | < 60 FPS on desktop = optimize before proceeding. |
| 5 | **More Polish > More Features.** | Adding a new building before camera feels right = redo. |
| 6 | **Strict TypeScript.** No `any` types. No disabled errors. | `any` or `@ts-ignore` = redo. |
| 7 | **Folder Ownership.** `game/` has no portfolio content. `ui/` has no 3D code. `world/` has no UI logic. | Mixed concerns = refactor. |

---

## Phase 1: Campus Foundation

> **Goal:** The world exists. A Next.js project renders a 3D scene with a ground plane, sky, warm lighting, and greybox buildings. The player can walk around with WASD and collide with walls.

---

### Exact Tasks

| # | Task | Output File(s) |
|---|------|-----------------|
| 1.1 | Initialize Next.js 15 + full 3D stack | `package.json`, `tsconfig.json`, `next.config.js` |
| 1.2 | Create folder structure per TRD/CLAUDE.md | All `src/` folders |
| 1.3 | Build scene root: Canvas, ground, sky, fog | `src/app/page.tsx`, `src/world/campus/*` |
| 1.4 | Build Main Entrance greybox | `src/world/buildings/MainEntrance.tsx` |
| 1.5 | Build Central Courtyard greybox | `src/world/buildings/CentralCourtyard.tsx` |
| 1.6 | Build 5 building greyboxes with positions | `src/world/buildings/BuildingSystem.tsx`, `Building.tsx` |
| 1.7 | Integrate Rapier physics + player collider | `src/game/physics/PhysicsWorld.tsx` |
| 1.8 | Build player capsule with WASD movement | `src/game/player/Player.tsx`, `PlayerController.ts` |
| 1.9 | Build basic camera follow | `src/game/camera/CameraController.tsx` |
| 1.10 | Build loading screen + Zustand store | `src/ui/overlays/LoadingScreen.tsx`, `src/store/useGameStore.ts` |

---

### Dependencies

- Node.js 20+ installed
- Vercel CLI (optional)
- Git initialized
- Empty GitHub repo created

---

### AI Prompts (Copy-Paste Ready)

#### Prompt 1.1 — Project Scaffold

```
You are a senior full-stack developer. Initialize a production-ready Next.js 15 project with the following exact specifications:

**Project Name:** subash-university
**Location:** Create in the current directory.

**Stack:**
- Next.js 15 (App Router)
- TypeScript (strict mode enabled)
- TailwindCSS
- React Three Fiber (@react-three/fiber)
- Three.js
- Drei (@react-three/drei)
- React Three Rapier (@react-three/rapier)
- Zustand (zustand)
- GSAP (gsap)
- Leva (leva) — for debug only

**Requirements:**
1. Run `npx create-next-app@latest subash-university` with TypeScript, Tailwind, App Router, and src/ directory enabled.
2. `cd subash-university` and install the additional packages above with exact versions.
3. Configure `tsconfig.json` with `"strict": true` and `"noImplicitAny": true`.
4. Configure `next.config.js` for Vercel deployment with `output: 'export'` and `images: { unoptimized: true }`.
5. Create the complete folder structure inside `src/`:
   - app/
   - game/player/
   - game/camera/
   - game/interaction/
   - game/physics/
   - game/animation/
   - world/campus/
   - world/buildings/
   - world/props/
   - portfolio/data/
   - portfolio/types/
   - portfolio/components/
   - ui/panels/
   - ui/overlays/
   - ui/prompts/
   - store/
   - lib/
6. Create `assets/` at project root with: models/, textures/, audio/.
7. Write a `README.md` with the project name, stack, and `npm run dev` instructions.
8. Ensure `npm run dev` starts with zero errors and zero warnings.

**Output:** Return the complete contents of `package.json`, `tsconfig.json`, `next.config.js`, and the directory tree.
```

#### Prompt 1.2 — Scene, Ground, Lighting, Environment

```
You are a React Three Fiber developer. Build the foundational 3D scene for Subash University.

**Context:**
- This is an interactive 3D portfolio experience. The world must feel warm, welcoming, and alive.
- Style: Stylized realism. Warm sunlight. Soft shadows. Green campus. Modern university design.
- Avoid: cyberpunk, dark aesthetics, sci-fi futurism.

**Files to create:**

1. `src/world/campus/Ground.tsx`
   - Large ground plane at y=0, size 200x200.
   - Color: `#4a6741` (warm grass green).
   - Receives shadows. Use `meshStandardMaterial`.

2. `src/world/campus/Lighting.tsx`
   - `<ambientLight intensity={0.4} />`
   - `<directionalLight>` at position (10, 20, 10), intensity 1.2, warm color `#ffdfba`.
   - Directional light must cast shadows with `shadow-mapSize-width={2048}` and `shadow-mapSize-height={2048}`.
   - `<hemisphereLight>` args={['#87CEEB', '#4a6741', 0.3]} for sky/ground color bleed.

3. `src/world/campus/Environment.tsx`
   - `<color attach="background" args={['#87CEEB']} />` for sky.
   - `<fog attach="fog" args={['#87CEEB', 40, 100]} />` for distance fade.
   - No world edge visible.

4. `src/app/page.tsx`
   - Root page with `<div className="w-screen h-screen">` containing `<Canvas>`.
   - Canvas props: `dpr={[1, 2]}`, `gl={{ antialias: true }}`, `camera={{ position: [0, 2.5, 6], fov: 60 }}`.
   - Inside Canvas: `<Physics>` (from @react-three/rapier), then `<Ground />`, `<Lighting />`, `<Environment />`.
   - All components must be imported. Use `'use client'` at the top of page.tsx.

5. `src/lib/constants.ts`
   - Export `GROUND_SIZE = 200`, `FOG_COLOR = '#87CEEB'`, `GRASS_COLOR = '#4a6741'`.

**Rules:**
- No `any` types.
- All components are single-responsibility.
- Use `mesh` + `meshStandardMaterial` (not raw geometry where possible).

**Output:** Return the complete TypeScript code for all 5 files.
```

#### Prompt 1.3 — Building System + All Greybox Buildings

```
You are a React Three Fiber architect. Build the data-driven Building System for a university campus.

**Context:**
- The campus has 5 buildings: HallOfOrigins, AIResearchLab, InnovationCenter, AchievementCenter, FounderInstitute.
- Plus 2 outdoor areas: MainEntrance (gate), CentralCourtyard (hub).
- Buildings must be positioned per the campus blueprint (top-down map).
- Every building must have a Rapier collider so the player cannot walk through it.

**Files to create:**

1. `src/world/buildings/BuildingSystem.tsx`
   - Define a `BuildingConfig` interface:
     ```typescript
     interface BuildingConfig {
       id: string;
       name: string;
       type: 'ABOUT' | 'SKILLS' | 'PROJECTS' | 'EXPERIENCE' | 'VISION';
       position: [number, number, number]; // [x, y, z]
       size: [number, number, number]; // [width, height, depth]
       color: string;
       interiorColor?: string;
     }
     ```
   - Export a `BUILDINGS` array with these exact configs:
     - MainEntrance: position [0, 0, 45], size [12, 8, 4], color `#C4A484` (stone)
     - HallOfOrigins: position [0, 0, 15], size [14, 8, 10], color `#8B4513` (brick)
     - CentralCourtyard: position [0, 0, 0], size [30, 0.1, 30], color `#4a6741` (grass hub)
     - AIResearchLab: position [-20, 0, -15], size [16, 8, 12], color `#2a2a2a` (dark glass)
     - InnovationCenter: position [20, 0, -15], size [18, 7, 14], color `#696969` (industrial)
     - AchievementCenter: position [0, 0, -35], size [14, 7, 10], color `#F5F5F5` (white marble)
     - FounderInstitute: position [0, 2, -55], size [16, 9, 12], color `#1a1a1a` (executive), elevated y=2
   - Render all buildings using a `Building` component.

2. `src/world/buildings/Building.tsx`
   - Props: `{ config: BuildingConfig }`
   - Renders a `<mesh>` at `config.position` with a `<boxGeometry args={config.size} />` and `<meshStandardMaterial color={config.color} />`.
   - Wraps the mesh in a `<RigidBody type="fixed">` with a `<CuboidCollider args={[config.size[0]/2, config.size[1]/2, config.size[2]/2]} />`.
   - If `config.id === 'MainEntrance'`, add an arch on top: a cylinder or box spanning the top.
   - If `config.id === 'FounderInstitute'`, add a platform beneath it: a box at y=-1, size [18, 2, 14], color `#333333`.

3. `src/world/buildings/MainEntrance.tsx`
   - Props: `{ config: BuildingConfig }`
   - Extends `Building.tsx` with a large arch (two pillars + curved top) and a sign with text "SUBASH UNIVERSITY" using Drei's `<Text>`.
   - Two small trees flanking the gate (cylinder trunk + cone leaves, colored green).
   - Add `RigidBody` + `CuboidCollider` for the pillars and arch.

4. `src/world/buildings/CentralCourtyard.tsx`
   - Renders:
     - A fountain base: cylinder at [0, 0.5, 0], radius 3, height 1, color `#A9A9A9`.
     - 4 paths: planes at z=±20 (north/south) and x=±20 (east/west), width 4, color `#D3D3D3`.
     - 8 trees scattered around (cylinder + cone).
     - 4 benches: boxes, color `#8B4513`.
   - No colliders needed for decorative elements (paths, benches, trees) — keep movement free.

5. `src/world/campus/Campus.tsx`
   - Assembles everything: `<Ground />`, `<BuildingSystem />`, `<MainEntrance />`, `<CentralCourtyard />`, `<Lighting />`, `<Environment />`.

**Rules:**
- All buildings must have collision.
- No `any` types.
- Use `meshStandardMaterial` for all surfaces (not `meshBasicMaterial`).
- Add `frustumCulled` to all meshes.

**Output:** Return the complete TypeScript code for all files.
```

#### Prompt 1.4 — Player + Camera + Physics Integration

```
You are a game systems developer. Build the player controller, camera, and physics integration for a 3D exploration game.

**Context:**
- Stack: React Three Fiber, React Three Rapier, Zustand.
- Player is a capsule that moves with WASD on the XZ plane.
- Camera is third-person, follows from behind.
- Physics prevents falling through ground and walking through buildings.

**Files to create:**

1. `src/store/useGameStore.ts`
   - Use Zustand. Create a `GameStore` interface:
     ```typescript
     interface GameStore {
       playerPosition: [number, number, number];
       isLoading: boolean;
       setPlayerPosition: (pos: [number, number, number]) => void;
       setLoading: (v: boolean) => void;
     }
     ```
   - Initialize: `playerPosition: [0, 1, 42]` (just in front of gate), `isLoading: true`.

2. `src/game/player/PlayerController.ts`
   - Pure logic module (no React).
   - Exported class `PlayerController`:
     - Constructor takes ` rigidBody: RapierRigidBody` (use `useRef<RapierRigidBody>(null)` in React).
     - Methods:
       - `handleInput(keys: { w: boolean; a: boolean; s: boolean; d: boolean; shift: boolean })`
       - `update(delta: number)` — calculates velocity vector, applies to rigidBody via `setNextKinematicTranslation` or `setLinvel`
     - Constants: `WALK_SPEED = 4`, `RUN_SPEED = 8`, `ACCELERATION = 10`, `DECELERATION = 8`.
     - Movement is on XZ plane only. Y position is maintained by physics (gravity).
     - Rotation: player mesh rotates toward movement direction using `THREE.MathUtils.lerp` on rotation.y.
   - Export `getInputState()` that reads `window` keydown/keyup events and returns the keys object.

3. `src/game/player/Player.tsx`
   - React Three Fiber component.
   - Uses `useRef<RapierRigidBody>(null)`.
   - Renders a capsule: `<CapsuleCollider args={[0.5, 0.9]}>` (total height ~2.8) inside `<RigidBody>`.
   - `RigidBody` props: `type="dynamic"`, `position={[0, 2, 42]}`, `lockRotations={true}`, `linearDamping={2}`.
   - In `useFrame((_, delta) => { ... })`: read input, call `controller.update(delta)`, read rigidBody position, call `setPlayerPosition` from Zustand.
   - Player mesh: a simple group containing a capsule mesh (or use `mesh` with cylinder + 2 spheres).

4. `src/game/camera/CameraController.tsx`
   - React Three Fiber component.
   - Reads `playerPosition` from Zustand store.
   - In `useFrame`, smooths camera position toward `playerPosition + offset [0, 2.5, 6]` using `THREE.Vector3.lerp` with factor 0.1.
   - Camera always `lookAt` player position.
   - Use `useThree()` to get the camera.

5. `src/game/physics/PhysicsWorld.tsx`
   - Wraps children in `<Physics gravity={[0, -9.81, 0]}>` from `@react-three/rapier`.
   - Adds `<GroundCollider>`: a fixed `CuboidCollider` at y=-0.05, size [100, 0.1, 100].

6. `src/ui/overlays/LoadingScreen.tsx`
   - Full-screen overlay: `fixed inset-0 z-50 flex items-center justify-center bg-black`.
   - Text: "Subash University" in large white font, subtitle "Loading..."
   - Uses `useGameStore` to read `isLoading`.
   - When `isLoading` is false, fade out over 1 second using GSAP (or CSS transition).

**Rules:**
- No `any` types.
- Player must not fall through ground.
- Player must not jitter when colliding with buildings.
- Camera must never snap — always interpolate.

**Output:** Return the complete TypeScript code for all 6 files.
```

---

### Testing Criteria (Phase 1)

- [ ] `npm run dev` starts with zero errors.
- [ ] Open browser → see ground plane + sky + warm lighting.
- [ ] See Main Entrance (gate with arch) at the south.
- [ ] See Central Courtyard with fountain and trees at center.
- [ ] See 5 buildings at correct positions, colored distinctly.
- [ ] Press W → player moves forward on ground. No flying.
- [ ] Press A/D → player strafes left/right.
- [ ] Press S → player moves backward.
- [ ] Camera follows player smoothly from behind.
- [ ] Walk into a building → player stops (collision works).
- [ ] Loading screen shows on load, then fades.
- [ ] Chrome DevTools FPS meter shows 60.
- [ ] Zero `any` types in code.

### Completion Criteria (Phase 1)

- [ ] All files from Exact Tasks exist and compile.
- [ ] All Testing Criteria checkboxes are checked.
- [ ] Git commit: `feat: campus foundation — scene, buildings, player, camera, physics`.
- [ ] Vercel preview deployed (optional but recommended).

---

## Phase 2: Player Systems

> **Goal:** Movement feels premium. The camera is cinematic. The player has weight, momentum, and animation states.

---

### Exact Tasks

| # | Task | Output File(s) |
|---|------|-----------------|
| 2.1 | Premium camera: lag, orbit, zoom, collision | `src/game/camera/CameraController.tsx` v2 |
| 2.2 | Player movement polish: acceleration, run, rotation | `src/game/player/PlayerController.ts` v2 |
| 2.3 | Animation state machine: idle → walk → run | `src/game/animation/AnimationMixer.ts`, `Player.tsx` v2 |
| 2.4 | HUD overlay | `src/ui/overlays/HUD.tsx` |
| 2.5 | Error boundary + fallback UI | `src/ui/overlays/ErrorFallback.tsx`, `src/app/ErrorBoundary.tsx` |
| 2.6 | Debug utilities (leva) | `src/lib/debug.ts` |

---

### Dependencies

- Phase 1 complete and passing all tests.
- Player capsule moves with WASD.
- Camera follows player.
- Buildings have collision.

---

### AI Prompts (Copy-Paste Ready)

#### Prompt 2.1 — Premium Third-Person Camera

```
You are a 3D camera engineer. Rebuild the CameraController for a premium third-person experience.

**Context:**
- The camera must feel cinematic — never jitter, never clip, never snap.
- Inspired by: Life is Strange, indie exploration games.
- Features: smooth lag follow, mouse-drag orbit, scroll zoom, raycast collision avoidance.

**File to modify:** `src/game/camera/CameraController.tsx`

**Requirements:**

1. **Camera State:** Use a local `useRef` for spherical coordinates:
   - `radius` (distance from player), default 6.
   - `theta` (horizontal angle), default 0.
   - `phi` (vertical angle), default ~0.3 radians (slightly above player).

2. **Lag Follow:** In `useFrame`, compute target camera position from spherical coords around player. Lerp current camera position toward target with factor 0.08 (smooth but not sluggish).

3. **Orbit:** On `pointerdown` + right-click (or drag with left-click if no interactable), track mouse movement. Change `theta` by mouse delta X * 0.005, `phi` by mouse delta Y * 0.005. Clamp `phi` between 0.1 (above ground) and 1.2 (not too high).

4. **Zoom:** On `wheel` event, change `radius` by wheel delta * 0.01. Clamp `radius` between 3 (close) and 10 (far).

5. **Collision Avoidance:** Raycast from player position to camera target position. If a building collider is hit (use `useThree().raycaster`), pull camera closer to player along the ray until clear. Use `THREE.Raycaster` with `intersectObjects(buildingMeshes, true)`.

6. **Look At:** Camera always looks at player position + `[0, 1.5, 0]` (look at head, not feet).

7. **Smoothness:** All transitions use `THREE.MathUtils.lerp` or `THREE.Vector3.lerp`. No instant snaps.

**Rules:**
- Camera must never go below ground (y < 0.5).
- Camera must never clip through building walls.
- If player is running, camera can lag slightly more (factor 0.06) for dynamism.

**Output:** Return the complete rewritten `CameraController.tsx`.
```

#### Prompt 2.2 — Player Movement Polish

```
You are a gameplay programmer. Polish the player movement to feel weighty and responsive.

**File to modify:** `src/game/player/PlayerController.ts`

**Requirements:**

1. **Acceleration:** When a movement key is pressed, velocity ramps up over 0.3 seconds, not instant.
   - Use `currentVelocity.lerp(targetVelocity, acceleration * deltaTime)`.
   - `ACCELERATION = 10` for walk, `15` for run.

2. **Deceleration:** When key is released, velocity ramps down to zero over 0.2 seconds.
   - `DECELERATION = 12`.

3. **Run:** Hold Shift → speed multiplier 2.0x. Target speed changes from 4 to 8.

4. **Rotation Smoothing:** Player mesh's `rotation.y` lerps toward the movement direction angle.
   - `rotationSpeed = 8` (radians per second).
   - If velocity is near zero, do not rotate.

5. **Momentum:** At run speed, when key is released, keep 20% of velocity for 0.1 seconds (slight slide).

6. **Input Deadzone:** If input magnitude < 0.1, treat as zero.

7. **Update Method:** `update(deltaTime: number, keys: InputState)` should:
   - Compute input vector from WASD.
   - Determine target speed (walk or run).
   - Smoothly interpolate current velocity toward target.
   - Apply velocity to rigidBody via `setLinvel` or `setNextKinematicTranslation`.
   - Update rotation.

**Rules:**
- Movement must feel "grounded" — not ice skating, not too stiff.
- Must work with Rapier `RigidBody` (dynamic, not kinematic).
- Y-axis (gravity) must be handled by physics, not overwritten.

**Output:** Return the complete rewritten `PlayerController.ts`.
```

#### Prompt 2.3 — Animation State Machine

```
You are an animation programmer. Build a state machine that transitions the player mesh between idle, walk, and run.

**Context:**
- We do not have a GLB yet. Use primitive mesh animations as placeholders.
- The state machine must be designed so that swapping in a GLB later is trivial.

**Files to create/modify:**

1. `src/game/animation/AnimationMixer.ts`
   - Define `AnimationState = 'idle' | 'walk' | 'run'`.
   - Define `AnimationConfig` interface:
     ```typescript
     interface AnimationConfig {
       onIdle: () => void;
       onWalk: () => void;
       onRun: () => void;
       getVelocity: () => number;
       walkThreshold: number;
       runThreshold: number;
     }
     ```
   - Class `AnimationStateMachine`:
     - `currentState: AnimationState = 'idle'`.
     - `update(deltaTime: number)`:
       - Read velocity from `getVelocity()`.
       - If velocity < 0.1 → state = 'idle'.
       - If 0.1 ≤ velocity < `runThreshold` (6.0) → state = 'walk'.
       - If velocity ≥ `runThreshold` → state = 'run'.
       - On state change, call the corresponding callback.
       - `crossfadeDuration = 0.3` seconds.
   - The state machine should prevent rapid toggling by using a `stateChangeTimer` (minimum 0.2s in a state before switching back).

2. `src/game/player/Player.tsx` (modify)
   - Add `const playerMeshRef = useRef<THREE.Group>(null)`.
   - In `useFrame`, call `animationMachine.update(delta)`.
   - Implement placeholder animations in callbacks:
     - `onIdle`: mesh scale = [1, 1, 1], slight bob (sin wave, amplitude 0.02, speed 1).
     - `onWalk`: mesh bounces more (amplitude 0.05, speed 4), slight wobble.
     - `onRun`: mesh bounces even more (amplitude 0.08, speed 6), leans forward slightly (rotate x by 0.1).
   - These are temporary until a real GLB is loaded.

**Rules:**
- State transitions must be smooth. No snapping.
- The architecture must make it easy to later replace callbacks with GLB animation mixers.
- No `any` types.

**Output:** Return the complete code for `AnimationMixer.ts` and the modified `Player.tsx`.
```

#### Prompt 2.4 — HUD + Error Handling + Debug

```
You are a UI developer. Build the HUD, error handling, and debug utilities.

**Files to create:**

1. `src/ui/overlays/HUD.tsx`
   - Position: bottom-left of screen, `fixed`.
   - Style: semi-transparent black bg (`bg-black/40`), rounded-lg, p-4.
   - Text (white, small, monospace):
     ```
     WASD — Move
     SHIFT — Run
     MOUSE — Orbit Camera
     SCROLL — Zoom
     E — Interact
     ```
   - Fades out after 10 seconds of gameplay (GSAP opacity to 0 over 2s). Reappears on mouse movement.
   - Must not block pointer events on the canvas (`pointer-events-none` on container, `pointer-events-auto` on the HUD itself if needed).

2. `src/ui/overlays/ErrorFallback.tsx`
   - Full-screen overlay: `fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 text-white`.
   - Title: "Something went wrong."
   - Subtitle: "The campus is temporarily unavailable. Please refresh to explore."
   - Button: "Reload Experience" (refreshes page).
   - Styled as a premium error screen — not a browser default.

3. `src/app/ErrorBoundary.tsx`
   - React class component extending `React.Component` with `static getDerivedStateFromError` and `componentDidCatch`.
   - When error occurs, render `<ErrorFallback />`.
   - Wrap the entire app in `layout.tsx`.

4. `src/lib/debug.ts`
   - Export `useDebugPanel()` hook.
   - Uses Leva to create a debug panel with controls:
     - Player Speed (slider: 1-10)
     - Camera Lag (slider: 0.01-0.2)
     - Camera Offset Y (slider: 1-5)
     - Camera Offset Z (slider: 3-12)
     - Show Colliders (boolean)
   - Returns the current values so other components can read them.

**Rules:**
- HUD must be minimal and unobtrusive.
- Error boundary must catch ALL React errors in the tree.
- Leva must only appear in development (`process.env.NODE_ENV === 'development'`).

**Output:** Return the complete code for all 4 files.
```

---

### Testing Criteria (Phase 2)

- [ ] Camera follows with noticeable but smooth lag when running.
- [ ] Right-click drag orbits camera around player 360°.
- [ ] Scroll wheel zooms in/out smoothly (clamped at 3m and 10m).
- [ ] Run toward a building wall → camera pulls forward before clipping through.
- [ ] Press Shift → player moves ~2x faster.
- [ ] Release keys → player decelerates smoothly (not instant stop).
- [ ] Player rotates smoothly toward movement direction (no snap).
- [ ] Idle: player mesh bobs slightly. Walk: bobs more. Run: bobs most + leans forward.
- [ ] HUD visible on spawn, fades after 10s, reappears on mouse move.
- [ ] Throw a React error in a component → ErrorBoundary catches it, shows ErrorFallback.
- [ ] Leva debug panel visible in dev mode with all sliders working.
- [ ] FPS stays ≥ 60 during all camera movement.

### Completion Criteria (Phase 2)

- [ ] All Testing Criteria checkboxes are checked.
- [ ] Git commit: `feat: player systems — premium camera, movement polish, animations, HUD, error boundaries`.
- [ ] No console errors or warnings during playthrough.

---

## Phase 3: Interactions

> **Goal:** The player can approach an object, see "[E] Interact", press E, and a beautiful panel opens. The camera focuses on the object. The first building (Hall of Origins) is fully interactive with real content.

---

### Exact Tasks

| # | Task | Output File(s) |
|---|------|-----------------|
| 3.1 | Interaction trigger system | `src/game/interaction/InteractionSystem.tsx`, `useInteractionStore.ts` |
| 3.2 | Interaction prompt UI | `src/ui/prompts/InteractionPrompt.tsx` |
| 3.3 | Panel system (BasePanel + GSAP) | `src/ui/panels/PanelSystem.tsx`, `BasePanel.tsx` |
| 3.4 | Portfolio data layer (About) | `src/portfolio/data/about.ts`, `src/portfolio/types/index.ts` |
| 3.5 | AboutPanel | `src/ui/panels/AboutPanel.tsx` |
| 3.6 | Hall of Origins interior + 4 displays | `src/world/buildings/HallOfOrigins.tsx` v2, `TimelineWall.tsx`, `EducationBoard.tsx`, `PhotoWall.tsx`, `GoalsDisplay.tsx` |
| 3.7 | Camera focus on interact | `src/game/camera/CameraFocus.ts` |
| 3.8 | Player movement lock during panels | `src/game/player/PlayerController.ts` v3 |

---

### Dependencies

- Phase 2 complete and passing all tests.
- Player moves with weight and momentum.
- Camera is premium (lag, orbit, zoom, collision).
- All buildings have collision.

---

### AI Prompts (Copy-Paste Ready)

#### Prompt 3.1 — Interaction System Architecture

```
You are a gameplay systems engineer. Build the complete interaction system for a 3D exploration game.

**Context:**
- Interaction radius: 3 meters.
- Flow: Player approaches → prompt appears → press E → camera focuses → UI opens → read → exit.
- Every interactable must support onEnter(), onExit(), onInteract().

**Files to create:**

1. `src/game/interaction/types.ts`
   ```typescript
   export interface Interactable {
     id: string;
     title: string;
     description: string;
     position: [number, number, number];
     type: 'display' | 'terminal' | 'booth' | 'panel' | 'easter';
     onEnter?: () => void;
     onExit?: () => void;
     onInteract: () => void;
   }
   ```

2. `src/store/useInteractionStore.ts`
   ```typescript
   interface InteractionStore {
     nearestInteractable: Interactable | null;
     isInRange: boolean;
     activePanel: string | null; // panel ID currently open
     setNearest: (i: Interactable | null) => void;
     setInRange: (v: boolean) => void;
     setActivePanel: (id: string | null) => void;
   }
   ```

3. `src/game/interaction/InteractionSystem.tsx`
   - React Three Fiber component.
   - Accepts `interactables: Interactable[]` as props.
   - In `useFrame`, computes distance from player (from Zustand `playerPosition`) to each interactable.
   - If distance < 3m: set `nearestInteractable` and `isInRange = true`. Call `onEnter()` if not already entered.
   - If distance > 3.5m: set `isInRange = false`, `nearestInteractable = null`. Call `onExit()` if was in range.
   - Listen for 'keydown' event on window. If 'e' or 'E' is pressed and `isInRange` is true:
     - Call `nearestInteractable.onInteract()`.
     - Set `activePanel` to the interactable's ID.
   - Must be efficient: do not iterate all interactables every frame if there are > 20. Use spatial partitioning or simple early exit.

4. `src/game/interaction/InteractionPrompt.tsx`
   - Reads `nearestInteractable` and `isInRange` from Zustand.
   - Renders a UI element near the center of the screen (slightly above center).
   - Style: pill-shaped (`rounded-full`), glassmorphism (`bg-white/10 backdrop-blur-md`), white text, border `border-white/20`.
   - Text: `[E] Interact — {title}` where title is `nearestInteractable.title`.
   - GSAP: fade in 0.2s when `isInRange` becomes true. Fade out 0.2s when false.
   - Position: fixed, `top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-16` (above center).

**Rules:**
- Interaction system must be separate from UI. UI only reads state.
- No `any` types.
- Keyboard listener must be added/removed correctly (useEffect cleanup).
- Performance: distance checks must be cheap (squared distance, no sqrt until needed).

**Output:** Return the complete code for all 4 files.
```

#### Prompt 3.2 — Panel System + AboutPanel

```
You are a senior UI developer. Build the panel system and the first content panel for a premium 3D portfolio.

**Context:**
- UI style: Apple + Notion + Modern Museum.
- Characteristics: glassmorphism, smooth transitions, soft shadows, rounded corners, minimal clutter.
- Transitions: GSAP. Effects: fade, slide, scale, blur.
- Avoid: RPG menus, inventory systems, HUD overload.

**Files to create:**

1. `src/portfolio/types/index.ts`
   ```typescript
   export interface TimelineItem { year: string; title: string; description: string; }
   export interface EducationEntry { institution: string; degree: string; year: string; highlights: string[]; }
   export interface AboutData {
     bio: string;
     timeline: TimelineItem[];
     education: EducationEntry[];
     interests: string[];
     goals: string[];
   }
   ```

2. `src/portfolio/data/about.ts`
   - Export a constant `aboutData: AboutData` with real, meaningful content about Subash.
   - Bio: 2-3 paragraphs. Personal, warm, emotional storytelling. Not a resume dump.
   - Timeline: 4-6 key life events (learning to code, first project, first internship, etc.).
   - Education: 2-3 entries.
   - Interests: 6-8 items (AI, startups, open source, etc.).
   - Goals: 4-5 long-term goals.
   - Write this as if you are Subash, a passionate AI engineer and entrepreneur.

3. `src/ui/panels/BasePanel.tsx`
   - Props: `title: string; children: React.ReactNode; onClose: () => void; isOpen: boolean;`
   - When `isOpen` is true:
     - Dark overlay behind panel: `fixed inset-0 bg-black/50 z-40` (pointer-events: none for canvas, auto for overlay).
     - Panel container: `fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50`.
     - Panel style: `w-[90vw] max-w-2xl max-h-[80vh] bg-white/8 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col`.
     - GSAP entry: `from { opacity: 0, scale: 0.95 } to { opacity: 1, scale: 1 }` over 0.4s, ease `power2.out`.
     - GSAP exit: reverse over 0.3s.
   - Header: title (left) + close X button (right).
   - Body: scrollable content area with custom thin scrollbar (`scrollbar-thumb-white/20`).
   - Close: X button, Escape key, or clicking overlay.
   - When panel opens, player movement is disabled. When closes, re-enabled.

4. `src/ui/panels/AboutPanel.tsx`
   - Extends `BasePanel`. Reads `aboutData` from `src/portfolio/data/about.ts`.
   - Sections (in order):
     - **Bio**: Large text, leading-relaxed, `text-gray-100`. Warm, personal tone.
     - **Timeline**: Vertical line with dots. Each event: year (bold) + title + description.
     - **Education**: Cards. Institution name, degree, year, highlights as bullet points.
     - **Interests**: Tag cloud. Each tag is a pill (`rounded-full bg-white/10 px-3 py-1 text-sm`).
     - **Goals**: Inspirational list. Numbered. Each with a short motivational description.
   - All content comes from `aboutData`. No hardcoded strings.

5. `src/ui/panels/PanelSystem.tsx`
   - Reads `activePanel` from `useInteractionStore`.
   - Renders the correct panel based on `activePanel`:
     - `'about'` → `<AboutPanel />`
     - `'skills'` → `<SkillsPanel />` (placeholder for now)
     - `'project'` → `<ProjectPanel />` (placeholder)
     - `'achievement'` → `<AchievementPanel />` (placeholder)
     - `'vision'` → `<VisionPanel />` (placeholder)
   - When `activePanel` is set, disable player movement in Zustand store.
   - When `activePanel` is null, re-enable player movement.

**Rules:**
- No `any` types.
- All text must come from data files. No hardcoded text in JSX.
- GSAP animations must be interruptible (kill previous tweens before starting new ones).
- Panel must be scrollable if content exceeds height.
- Must work at 1366×768 resolution (test by shrinking browser).

**Output:** Return the complete code for all 5 files.
```

#### Prompt 3.3 — Hall of Origins Interior + 4 Displays + Camera Focus

```
You are a 3D environment artist and gameplay programmer. Build the Hall of Origins interior and its 4 interactive displays.

**Context:**
- The Hall of Origins is Subash's personal story building. It must feel warm, nostalgic, and scholarly.
- Architecture: Traditional Ivy League. Brick, wood paneling, arched windows, dusty sunlight.
- Atmosphere: Quiet, scholarly, smelling of old paper and wood polish.
- Rule: Emotional storytelling. Not a resume dump.

**Files to create/modify:**

1. `src/world/buildings/HallOfOrigins.tsx` (rewrite)
   - Building exterior: 14×8×10 box, color `#8B4513` (brick). Position [0, 0, 15].
   - Interior space: carve out an open hallway. For MVP, use an interior box approach:
     - Render the building as 5 separate meshes (floor, ceiling, back wall, left wall, right wall) with a gap for the entrance.
     - Floor: `#5C4033` (dark wood). Ceiling: `#4a3728`. Walls: `#8B4513`.
     - Entrance: opening at z=+20 (front), width 4, height 3. No wall there.
   - Interior details:
     - 4 alcoves (recessed areas) along the side walls.
     - Warm point lights inside (3 lights, intensity 0.8, color `#ffdfba`).
     - Sunlight beams: use Drei's `<SpotLight>` from entrance angle, color `#ffdfba`, cast shadows.
     - Optional: floating dust particles (small spheres, very subtle, slow drift).
   - Add 4 interactables inside, positioned at the alcoves.
   - Add interior colliders: only the doorway is open; all other walls have `CuboidCollider`.

2. `src/world/buildings/displays/TimelineWall.tsx`
   - Position: inside left wall alcove 1.
   - 3D display: a large plane (4×3) with text headings. Below it, 4-6 spheres connected by a line (3D timeline).
   - Each sphere represents a year from `aboutData.timeline`.
   - Interactable: opens `AboutPanel` scrolled to Timeline section.
   - Title: "Timeline Wall".

3. `src/world/buildings/displays/EducationBoard.tsx`
   - Position: inside right wall alcove 1.
   - 3D display: glass display case (transparent box) with planes showing institution names and degrees.
   - Interactable: opens `AboutPanel` scrolled to Education section.
   - Title: "Education Board".

4. `src/world/buildings/displays/PhotoWall.tsx`
   - Position: inside left wall alcove 2.
   - 3D display: wall of 4 "photo" planes (2×2 grid) with colored rectangles representing photos.
   - Interactable: opens `AboutPanel` scrolled to Bio section.
   - Title: "Photo Wall".

5. `src/world/buildings/displays/GoalsDisplay.tsx`
   - Position: inside right wall alcove 2 (end of hall).
   - 3D display: elegant pedestal with a glowing text plane above it. Text rotates through goals from `aboutData.goals`.
   - Emissive glow: `#ffdfba` at low intensity.
   - Interactable: opens `AboutPanel` scrolled to Goals section.
   - Title: "Goals Display".

6. `src/game/camera/CameraFocus.ts`
   - Pure utility module.
   - `focusOn(targetPosition: [number, number, number], duration: number = 0.5)`:
     - Stores current camera position and offset.
     - Smoothly animates camera to a position closer to the target (offset [0, 1.5, 3] from target).
     - Uses GSAP to tween camera position and lookAt over `duration` seconds.
   - `restoreFocus(duration: number = 0.5)`:
     - Restores camera to its original follow state (offset from player).
     - Called when panel closes.

7. `src/game/player/PlayerController.ts` (modify)
   - Add `movementEnabled: boolean` to the controller.
   - When `movementEnabled` is false, ignore all input and decelerate to zero.
   - Expose `setMovementEnabled(enabled: boolean)` method.
   - The `PanelSystem` will call this when opening/closing panels.

**Rules:**
- Interior must feel enclosed. No light leaks through walls.
- All 4 displays must be visually distinct.
- Camera focus must be smooth (0.5s). Restore must be smooth.
- No `any` types.
- All interactable data comes from `aboutData`.

**Output:** Return the complete code for all 7 files.
```

---

### Testing Criteria (Phase 3)

- [ ] Approach Timeline Wall within 3m → "[E] Interact — Timeline Wall" prompt appears.
- [ ] Walk away → prompt fades out.
- [ ] Press E near Timeline Wall → camera smoothly focuses on wall → AboutPanel opens.
- [ ] AboutPanel shows Bio, Timeline, Education, Interests, Goals sections. All real content.
- [ ] Press Escape → AboutPanel closes → camera restores → player can move again.
- [ ] While panel is open, WASD does nothing. Camera does not orbit.
- [ ] Click overlay (outside panel) → panel closes.
- [ ] Hall of Origins interior feels warm and enclosed. No visible gaps in walls.
- [ ] All 4 displays inside Hall of Origins are interactable and open the correct panel section.
- [ ] Panel scrolls smoothly. No content cut off at 1366×768.
- [ ] Zero `any` types. All content from `aboutData.ts`.

### Completion Criteria (Phase 3)

- [ ] All Testing Criteria checkboxes are checked.
- [ ] Git commit: `feat: interactions — system, panels, hall of origins, camera focus, about content`.
- [ ] A friend can playtest and understand Subash's story from the Hall of Origins alone.

---

## Phase 4: Portfolio Content

> **Goal:** All remaining buildings are fully built with real content. The AI Lab has 5 skill terminals. The Innovation Center has 5 project booths. The Achievement Center and Founder Institute have their content and contact CTA.

---

### Exact Tasks

| # | Task | Output File(s) |
|---|------|-----------------|
| 4.1 | Skills data + SkillsPanel | `src/portfolio/data/skills.ts`, `src/ui/panels/SkillsPanel.tsx` |
| 4.2 | AI Research Lab interior + 5 terminals | `src/world/buildings/AIResearchLab.tsx` v2, `TerminalDisplay.tsx` |
| 4.3 | Projects data + ProjectPanel | `src/portfolio/data/projects.ts`, `src/ui/panels/ProjectPanel.tsx` |
| 4.4 | Innovation Center interior + 5 booths | `src/world/buildings/InnovationCenter.tsx` v2, `ProjectBooth.tsx` |
| 4.5 | Achievements data + AchievementPanel | `src/portfolio/data/achievements.ts`, `src/ui/panels/AchievementPanel.tsx` |
| 4.6 | Vision data + VisionPanel + Contact CTA | `src/portfolio/data/vision.ts`, `src/ui/panels/VisionPanel.tsx` |
| 4.7 | Founder Institute interior + Achievement Center interior | `src/world/buildings/FounderInstitute.tsx` v2, `AchievementCenter.tsx` v2 |
| 4.8 | Reusable UI components | `src/ui/components/TechStackBadge.tsx`, `ImageCarousel.tsx`, `SectionHeader.tsx` |

---

### Dependencies

- Phase 3 complete and passing all tests.
- Interaction system works (prompt, E, panel open/close).
- Camera focus works.
- Panel system is reusable.
- Zustand store handles player lock during panels.

---

### AI Prompts (Copy-Paste Ready)

#### Prompt 4.1 — Skills Data + AI Lab Interior + Terminals

```
You are a full-stack developer and 3D artist. Build the AI Research Lab with 5 interactive skill terminals and the Skills Panel.

**Context:**
- The AI Research Lab is the pinnacle of technical capability. It must feel high-tech, clinical, and powerful.
- Architecture: High-tech minimalist. Glass, steel, blue LEDs. Cool blue and deep purple neon accents.
- Atmosphere: Focused, humming with energy, slightly futuristic but grounded.
- Rule: Demonstrate concepts visually. Not walls of text.

**Files to create:**

1. `src/portfolio/data/skills.ts`
   - Export `skillsData: SkillLab[]` with 5 labs:
     - Python Lab: technologies ["Python", "FastAPI", "Celery", "Poetry"], description about Python ecosystem, automation, scripting. Highlights: ["Automated 100+ workflows", "Built CLI tools for team productivity"].
     - Data Science Lab: technologies ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"], description about EDA, visualization, data pipelines. Highlights: ["Processed 10M+ row datasets", "Built interactive dashboards"].
     - Machine Learning Lab: technologies ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost"], description about model training, evaluation, deployment. Highlights: ["Trained and deployed 20+ models", "Reduced inference time by 40%"].
     - AI Engineering Lab: technologies ["LangChain", "LlamaIndex", "OpenAI API", "Hugging Face", "RAG"], description about agents, LLM systems, prompt engineering. Highlights: ["Built autonomous research agents", "Designed multi-step reasoning pipelines"].
     - Infrastructure Room: technologies ["Docker", "Kubernetes", "AWS", "Supabase", "Terraform"], description about cloud architecture, CI/CD, deployment. Highlights: ["Scaled infra to 100k users", "Reduced deployment time to < 5 min"].
   - Use the `SkillLab` interface from `portfolio/types/index.ts` (add it if missing).

2. `src/portfolio/types/index.ts` (add)
   ```typescript
   export interface SkillLab {
     id: string;
     name: string;
     color: string; // hex color for the lab
     technologies: string[];
     description: string;
     highlights: string[];
   }
   ```

3. `src/ui/panels/SkillsPanel.tsx`
   - Reads `skillsData`.
   - 5 sections, one per lab. Each section:
     - Lab name (large, bold) with color accent (left border of that color).
     - Description paragraph.
     - Tech stack: row of `TechStackBadge` components.
     - Highlights: bullet list with check icons.
   - Scrollable. GSAP entry animation (staggered fade-in per section).
   - Close button + Escape.

4. `src/world/buildings/AIResearchLab.tsx` (rewrite)
   - Exterior: 16×8×12 box at [-20, 0, -15], color `#2a2a2a`.
   - Interior: circular room. Render as a cylinder section (open front) or use curved wall segments.
     - Floor: polished dark grey `#1a1a1a` with subtle grid lines (thin white planes).
     - Ceiling: panel lights (point lights, cool white `#e0f7fa`, intensity 0.6).
     - Glass walls: transparent planes with blue rim light (`#00FFFF` emissive, intensity 0.3).
   - Central hologram: rotating wireframe icosahedron (Drei `Wireframe` or custom `Edges` geometry). Color `#00FFFF`. Position at center, height 2.
   - Server racks: 8 rectangular prisms along the back wall. Color `#1a1a1a`. Each has a blinking LED strip (small emissive plane, animated intensity via `useFrame`).
   - Interior collision: doorway open, walls blocked.

5. `src/world/buildings/displays/TerminalDisplay.tsx`
   - Props: `{ config: SkillLab; position: [number, number, number]; rotation: [number, number, number] }`
   - 3D terminal: desk (box 2×1×1) + monitor (box 1×0.8×0.1) + keyboard (thin box).
   - Monitor screen: emissive plane with the lab's color and lab name in Drei `<Text>`.
   - 5 instances positioned around the central hologram at 72° intervals (radius 6 from center).
   - Each terminal is an `Interactable`:
     - `title`: `${config.name} Terminal`
     - `onInteract`: opens `SkillsPanel` scrolled to this lab's section.
   - Add floating label above each terminal.

6. `src/ui/components/TechStackBadge.tsx`
   - Props: `{ name: string; color?: string }`
   - Pill shape: `rounded-full px-3 py-1 text-xs font-medium`.
   - Background: `bg-white/10`. Border: `border border-white/20`.
   - If `color` prop provided, use it as left border accent.

**Rules:**
- No `any` types.
- All content from `skillsData`. No hardcoded strings.
- AI Lab must feel futuristic but not cyberpunk.
- Blinking LEDs must be subtle (intensity 0.2 to 0.8, sine wave).
- Hologram must rotate slowly (1 rotation per 8 seconds).

**Output:** Return the complete code for all 6 files.
```

#### Prompt 4.2 — Projects Data + Innovation Center + Project Booths

```
You are a full-stack developer and 3D artist. Build the Innovation Center with 5 project booths and the Project Panel.

**Context:**
- The Innovation Center showcases shipped projects. It must feel energetic, creative, and collaborative.
- Architecture: Industrial chic. Exposed brick, huge skylights, open concept.
- Atmosphere: Chaotic creativity, "startup garage" meets "Apple Park."
- Rule: Projects must feel interactive. Not static posters.

**Files to create:**

1. `src/portfolio/data/projects.ts`
   - Export `projectsData: Project[]` with 5 projects:
     - MindLog: mood tracking, journaling, AI reflections, analytics. Tech: ["React Native", "FastAPI", "PostgreSQL", "OpenAI"]. GitHub: (real URL or placeholder). Features: ["Daily mood check-ins", "AI-powered journaling insights", "Mood trend analytics", "Guided reflection prompts"].
     - ScaleIT: SaaS architecture, CRM, operations dashboard, growth engine. Tech: ["Next.js", "Node.js", "Redis", "Stripe", "Docker"]. Features: ["Multi-tenant CRM", "Real-time dashboards", "Automated billing", "Growth analytics"].
     - Resume Analyzer: resume scoring, AI feedback, ATS analysis. Tech: ["Python", "LangChain", "OpenAI", "React"]. Features: ["ATS score calculation", "AI rewrite suggestions", "Keyword optimization", "Format analysis"].
     - AI Customer Support: live chatbot, knowledge retrieval. Tech: ["Next.js", "OpenAI", "Pinecone", "FastAPI"]. Features: ["24/7 chatbot", "Knowledge base retrieval", "Multi-channel support", "Sentiment analysis"].
     - RAG Research: embeddings, vector databases, retrieval pipeline. Tech: ["Python", "LangChain", "ChromaDB", "Hugging Face"]. Features: ["Custom embedding pipeline", "Hybrid retrieval", "Context-aware ranking", "Evaluation framework"].
   - Each project has: id, title, summary (1 sentence), description (2-3 sentences), technologies, githubUrl, images (empty array for MVP), features (4-5 items).

2. `src/portfolio/types/index.ts` (add)
   ```typescript
   export interface Project {
     id: string;
     title: string;
     summary: string;
     description: string;
     technologies: string[];
     githubUrl?: string;
     images: string[];
     features: string[];
   }
   ```

3. `src/ui/panels/ProjectPanel.tsx`
   - Props: `{ projectId: string }` (reads from `projectsData` by ID).
   - Sections:
     - Hero: project title (text-3xl bold) + summary (text-lg, text-gray-300).
     - Tech stack: row of `TechStackBadge`.
     - Description: 2-3 paragraphs.
     - Features: bullet list with check icons, colored accent.
     - Images: if `images.length > 0`, show a grid. If empty, show a placeholder message: "Screenshots coming soon. Explore the GitHub repo instead."
     - GitHub CTA: prominent button at bottom. Text: "View on GitHub →". Opens `githubUrl` in `_blank`. If no URL, show "Coming Soon" badge.
   - Close: Escape, X, or overlay click.
   - Style: same glassmorphism as BasePanel. Scrollable.

4. `src/world/buildings/InnovationCenter.tsx` (rewrite)
   - Exterior: 18×7×14 box at [20, 0, -15], color `#696969`.
   - Interior: open plan, no internal walls.
     - Floor: polished concrete `#555555`.
     - Ceiling: exposed steel beams (box primitives, `#4a4a4a`).
     - Skylight: large transparent plane on ceiling, bright diffuse light from above.
     - Exposed brick: some wall sections colored `#8B4513`.
   - Props:
     - Large communal table: wooden box, `#8B4513`.
     - Whiteboards: white planes on walls with colorful marker scribbles (random colored lines).
     - Bean bag chairs: spheres, assorted colors (blue, red, yellow, green).
     - 3D printer placeholder: box with moving extruder hint (small box oscillating up/down).
     - Coffee cups: small cylinders on desks.
   - Interior collision: only outer walls.

5. `src/world/buildings/displays/ProjectBooth.tsx`
   - Props: `{ project: Project; position: [number, number, number]; index: number }`
   - 3D desk: box 2×1×1, color `#8B4513`.
   - Laptop: small box (1×0.05×0.7) on desk, emissive screen with project name.
   - Notebook: small plane beside laptop.
   - 3D logo: unique geometric shape per project:
     - MindLog: sphere (mental health = round, soft)
     - ScaleIT: cube (scalability = solid)
     - Resume Analyzer: triangle pyramid (analysis = sharp)
     - AI Support: torus (connection = loop)
     - RAG Research: dodecahedron (complexity = many facets)
   - Each booth is an `Interactable`:
     - `title`: project.title
     - `onInteract`: opens `ProjectPanel` with this project.
   - 5 booths in a semi-circle or grid layout inside the Innovation Center.
   - Floating label above each with project name.

6. `src/ui/components/ImageCarousel.tsx` (placeholder)
   - Props: `{ images: string[]; projectName: string }`
   - If images exist: simple grid of 2-3 images.
   - If empty: show a colored gradient card with `projectName` and "Screenshots coming soon."

**Rules:**
- No `any` types.
- All content from `projectsData`.
- Innovation Center must feel messy but productive.
- Each project booth must be visually distinct (different logo shape + color).
- GitHub links must open in new tab.

**Output:** Return the complete code for all 6 files.
```

#### Prompt 4.3 — Achievements + Founder Institute + Vision + Contact CTA

```
You are a full-stack developer and 3D artist. Build the Achievement Center, Founder Institute, and all remaining panels with content.

**Context:**
- Achievement Center: Trust building. Highlight impact, not just certificates.
- Founder Institute: Show future ambition. Inspire, not boast. Premium executive penthouse.
- Both must be data-driven and interactive.

**Files to create:**

1. `src/portfolio/data/achievements.ts`
   - Export `achievementsData: Achievement[]` with 5+ real achievements:
     - Types: certificate, award, competition, internship, milestone.
     - Each: title, date (YYYY-MM), type, description, impact (1 sentence).
   - Examples: "AWS Certified Solutions Architect", "Hackathon Winner", "Google Summer of Code", "First 1000 users", etc.

2. `src/portfolio/data/vision.ts`
   - Export `visionData: VisionData` with:
     - roadmap: array of { year, milestone, description }.
     - startupStudio: array of { name, status: 'Exploring' | 'Building' | 'Launched', description, targetMarket }.
     - visionBoard: array of { goal, timeframe: '5-year' | '10-year' }.
     - innovationWall: array of { idea, category, description }.
     - contact: { email, linkedIn, resumeUrl }.
   - Content: real, inspiring, not boastful. Show ambition and vision.

3. `src/portfolio/types/index.ts` (add)
   ```typescript
   export interface Achievement {
     id: string;
     title: string;
     date: string;
     type: 'certificate' | 'award' | 'competition' | 'internship' | 'milestone';
     description: string;
     impact: string;
   }
   export interface VisionData {
     roadmap: { year: string; milestone: string; description: string }[];
     startupStudio: { name: string; status: string; description: string; targetMarket: string }[];
     visionBoard: { goal: string; timeframe: string }[];
     innovationWall: { idea: string; category: string; description: string }[];
     contact: { email: string; linkedIn: string; resumeUrl: string };
   }
   ```

4. `src/ui/panels/AchievementPanel.tsx`
   - Reads `achievementsData`.
   - Gallery layout: cards in a responsive grid.
   - Each card:
     - Icon based on type (use colored circles or emoji placeholders).
     - Title (bold).
     - Date (small, gray).
     - Description.
     - Impact statement (italic, accent color).
   - Filter tabs: All / Certificates / Awards / Competitions / Internships / Milestones.
   - Style: clean, prestigious, museum-like. White space.

5. `src/ui/panels/VisionPanel.tsx`
   - Reads `visionData`.
   - Sections:
     - **Roadmap**: vertical timeline with years and milestones.
     - **Startup Studio**: project cards with status badges (color-coded: Exploring = yellow, Building = blue, Launched = green).
     - **Vision Board**: inspirational grid with large typography. 5-year and 10-year sections.
     - **Innovation Wall**: tag cloud of ideas being explored.
     - **Contact CTA**: prominent section at bottom.
       - Email: mailto link, styled as secondary button.
       - LinkedIn: external link, styled as secondary button.
       - Resume Download: primary button (accent color), large, with download icon. Links to `visionData.contact.resumeUrl`.
       - Text above buttons: "Let's build the future together. Reach out for collaboration, hiring, or just to say hello."
   - Style: visionary, premium, forward-looking.

6. `src/world/buildings/AchievementCenter.tsx` (rewrite)
   - Exterior: 14×7×10 at [0, 0, -35], color `#F5F5F5`.
   - Interior: long curved gallery hall.
     - White walls: `#F5F5F5`.
     - Floor: polished white marble `#e8e8e8`.
     - Pedestals: 5+ boxes with achievement "trophies" (geometric shapes, gold `#FFD700` or silver `#C0C0C0`).
     - Spotlights: Drei `<SpotLight>` pointing at each pedestal.
     - Graduation Monument: large central structure at end of hall (pyramid or obelisk, `#DAA520`).
   - Interactables: each pedestal triggers `AchievementPanel` filtered to that type.

7. `src/world/buildings/FounderInstitute.tsx` (rewrite)
   - Exterior: 16×9×12 at [0, 2, -55], color `#1a1a1a`. Platform beneath at y=-1, size [18, 2, 14], color `#333333`.
   - Interior: executive penthouse.
     - Glass walls: transparent planes on 3 sides.
     - Floor: matte black marble `#1a1a1a`.
     - Executive desk: large dark wood box `#3d2817`, centered.
     - Digital globe: sphere with wireframe texture, rotating slowly.
     - Contact terminal: glowing holographic interface on desk. Emissive plane, color `#00FFFF`, pulsing.
     - Warm interior spotlights: 2-3 point lights, color `#ff8c42`, intensity 0.7.
   - Interactable: contact terminal opens `VisionPanel` scrolled to Contact section.
   - Title: "Contact Terminal".

**Rules:**
- No `any` types.
- All content from data files.
- Achievement Center must feel respectful and prestigious.
- Founder Institute must feel like a climax — the most premium space.
- Contact CTA must be visually prominent. A visitor should not miss it.
- Resume download button must work. If resume URL is not ready, use a placeholder and mark it clearly.

**Output:** Return the complete code for all 7 files.
```

---

### Testing Criteria (Phase 4)

- [ ] AI Research Lab: 5 terminals visible. Each opens SkillsPanel to correct lab.
- [ ] SkillsPanel: all 5 labs with real tech stacks, descriptions, highlights.
- [ ] Innovation Center: 5 project booths visible. Each opens ProjectPanel with correct project.
- [ ] ProjectPanel: all 5 projects with title, summary, description, tech stack, features, GitHub link.
- [ ] GitHub links open correct repos in new tab.
- [ ] Achievement Center: 5+ pedestals. Each opens AchievementPanel.
- [ ] AchievementPanel: filter by type works. All achievements have impact statements.
- [ ] Founder Institute: contact terminal visible. Opens VisionPanel.
- [ ] VisionPanel: Roadmap, Startup Studio, Vision Board, Innovation Wall sections present.
- [ ] Contact CTA: email link works, LinkedIn opens, resume download works (or shows placeholder).
- [ ] All content is real and accurate. No placeholder text (except images/screenshots).
- [ ] Frame rate ≥ 60 FPS in all buildings.

### Completion Criteria (Phase 4)

- [ ] All Testing Criteria checkboxes are checked.
- [ ] Git commit: `feat: portfolio content — all buildings, all panels, all data, contact CTA`.
- [ ] A visitor can complete the full journey: spawn → Hall of Origins → AI Lab → Innovation Center → Achievement Center → Founder Institute → Contact CTA.
- [ ] All 5 panel types are fully functional and data-driven.

---

## Phase 5: Polish

> **Goal:** The MVP is unforgettable. Audio brings the world to life. Easter eggs reward exploration. Performance is locked at 60 FPS. The deployment is seamless.

---

### Exact Tasks

| # | Task | Output File(s) |
|---|------|-----------------|
| 5.1 | Audio system (ambient + interaction + music) | `src/game/audio/AudioSystem.tsx`, `AudioSettings.tsx` |
| 5.2 | Easter eggs (15 hidden) | `src/portfolio/components/EasterEgg.tsx`, scattered across buildings |
| 5.3 | Performance optimization | `src/lib/performance.ts`, instanced props, LOD, texture compression |
| 5.4 | Loading screen v2 (cinematic) | `src/ui/overlays/LoadingScreen.tsx` v2 |
| 5.5 | UI polish (accessibility, responsive, consistency) | All panel files, `src/ui/overlays/HUD.tsx` |
| 5.6 | Vercel deployment + README | `next.config.js`, `README.md`, `TEST-RESULTS.md` |

---

### Dependencies

- Phase 4 complete and passing all tests.
- All buildings built. All panels functional. All content real.
- Contact CTA works.
- Git repo clean on `main` branch.
- Vercel account ready.

---

### AI Prompts (Copy-Paste Ready)

#### Prompt 5.1 — Audio System + Settings

```
You are an audio engineer and game developer. Build the audio system for a 3D exploration experience.

**Context:**
- Audio layers: Ambient (birds, wind, campus), Interaction (footsteps, UI clicks, interaction chime), Music (soft instrumental, optional).
- Never autoplay loud music. Music must be off by default.
- Audio must support volume controls per layer.

**Files to create:**

1. `src/game/audio/AudioSystem.tsx`
   - React context/provider pattern.
   - `AudioContext` with:
     ```typescript
     interface AudioContextType {
       ambientVolume: number; // 0-1
       sfxVolume: number;
       musicVolume: number;
       isMuted: boolean;
       isMusicPlaying: boolean;
       setAmbientVolume: (v: number) => void;
       setSfxVolume: (v: number) => void;
       setMusicVolume: (v: number) => void;
       toggleMute: () => void;
       toggleMusic: () => void;
       playFootstep: (isRunning: boolean) => void;
       playUI: () => void;
       playInteraction: () => void;
     }
     ```
   - Ambient layer:
     - Use `useEffect` to create `Audio` elements or Web Audio API oscillators.
     - Birds: random interval chirps (2-8 seconds apart). Use short `<audio>` elements with `src` pointing to `/audio/birds.mp3` (placeholder path; create a dummy if file doesn't exist).
     - Wind: low looping drone. Volume very low (0.1-0.2).
   - Interaction layer:
     - Footsteps: trigger on player velocity change. Use `setTimeout` to pace footsteps (0.4s for walk, 0.25s for run). Randomize pitch slightly (0.9-1.1).
     - UI click: short tick sound on panel open/close.
     - Interaction chime: pleasant bell sound on E press.
   - Music layer:
     - Soft piano/guitar loop. Off by default.
     - When toggled on, fade in over 2 seconds. Fade out over 2 seconds when toggled off.
   - All audio must respect `isMuted` and per-layer volume.

2. `src/ui/overlays/AudioSettings.tsx`
   - Settings panel or section within existing settings.
   - 3 sliders: Ambient, SFX, Music. Range 0-100.
   - Mute toggle button.
   - Music on/off toggle.
   - Persist to `localStorage` via Zustand middleware.
   - Style: consistent with glassmorphism UI.

3. `src/store/useGameStore.ts` (modify)
   - Add audio settings to the store:
     ```typescript
     audioSettings: { ambient: number; sfx: number; music: number; muted: boolean; musicOn: boolean };
     setAudioSettings: (settings: Partial<AudioSettings>) => void;
     ```
   - Add Zustand `persist` middleware to save settings to localStorage.

**Rules:**
- No autoplay of music. Music must start only after user interaction (browser policy).
- Audio files are optional for MVP. If files don't exist, use synthetic sounds (Web Audio API oscillators) as fallbacks.
- Footsteps must not play when player is stationary.
- All audio must be clean (no clicks, no clipping).

**Output:** Return the complete code for all 3 files.
```

#### Prompt 5.2 — Easter Eggs (15 Hidden Discoveries)

```
You are a game designer and 3D developer. Hide 15 easter eggs across the campus that reward exploration.

**Context:**
- Each easter egg reveals a meaningful detail about Subash's journey.
- Some trigger a console message, some show a UI toast, some open a mini-panel.
- They should be discoverable but not obvious.

**File to create:** `src/portfolio/components/EasterEgg.tsx`
- Props: `{ id: string; position: [number, number, number]; triggerType: 'proximity' | 'interact'; revealType: 'message' | 'panel'; message: string; panelContent?: ReactNode; }`
- If `triggerType === 'proximity'`: shows a subtle glow when player is within 2m. No prompt. Auto-reveals message.
- If `triggerType === 'interact'`: shows "[E] Interact" prompt when within 2m. Press E to reveal.
- `revealType === 'message'`: logs to console and shows a small toast notification (bottom-right, 3 seconds).
- `revealType === 'panel'`: opens a small mini-panel with the content.
- Track discoveries in Zustand store: `easterEggsFound: string[]`, `addEasterEgg(id: string)`.

**Place these 15 easter eggs in the world (edit the building files to include them):**

1. **The First Python Script** (Hall of Origins, bench): proximity. Message: "print('Hello, World!') — It all started here."
2. **Hidden Notebook** (Courtyard, under a tree): proximity. Message: "Early sketches of an app idea. Some ideas never die."
3. **The Dream Board** (Founder Institute, hidden corner): interact. Panel: "Build AGI. Start a Company. Change the World."
4. **Startup Sketches** (Innovation Center, café table): proximity. Message: "Napkin wireframes. Every startup starts on a napkin."
5. **Secret Rooftop** (AI Lab, hidden fire escape): interact. Message: "The best view of the campus. The stars are the limit."
6. **The Bug Jar** (AI Lab, shelf): proximity. Message: "99 bugs in the code, 99 bugs in the code…"
7. **Over-caffeinated Mug** (Innovation Center, desk): interact. Message: "Still warm. The fuel of creation."
8. **The Commit Tree** (Courtyard, tree): proximity. Message: "Green leaves. Every commit is a step forward."
9. **Rubber Duck** (Courtyard, fountain edge): interact. Message: "Quack! Here's a tip: always explain your problem out loud."
10. **The Rejected Pitch Deck** (Innovation Center, trash can): proximity. Message: "Rejection is redirection. This one became ScaleIT."
11. **Hidden AI Laboratory** (AI Lab, sub-basement door): interact. Message: "The door hums with blue light. Some depths are not yet ready."
12. **The First Server** (Hall of Origins, doorstop): proximity. Message: "An old PC tower. It served its purpose."
13. **Graduation Tassel** (Main Entrance, bicycle): proximity. Message: "The journey from student to builder."
14. **Sticky Note Trail** (Behind Achievement Center): proximity. Message: "A trail of ideas. Follow the yellow notes."
15. **The 404 Room** (Back alley, hidden door): interact. Message: "Room not found. But the journey continues."

**Zustand additions:**
- `easterEggsFound: string[]`
- `addEasterEgg: (id: string) => void`
- `totalEasterEggs: 15`
- Optional: show a toast when count increases: "Easter Egg Found! X/15"

**Rules:**
- Easter eggs must not interfere with main gameplay.
- They must be small and subtle.
- No `any` types.
- Messages should be meaningful, not random jokes.

**Output:** Return the complete `EasterEgg.tsx` component and the list of where to place each egg in the world (with exact positions).
```

#### Prompt 5.3 — Performance Optimization + Loading Screen + Deployment

```
You are a performance engineer and DevOps specialist. Optimize the Subash University 3D experience for 60 FPS and deploy it.

**Files to create/modify:**

1. `src/lib/performance.ts`
   - Export `usePerformanceMonitor()` hook:
     - Uses `useFrame` to track FPS every second.
     - Logs warning if FPS < 55 for 3 consecutive seconds.
     - Exposes `drawCalls`, `triangles`, `fps` via refs.
   - Export `optimizeScene(scene: THREE.Scene)`:
     - Sets `frustumCulled = true` on all meshes recursively.
     - Disables matrix auto updates on static objects.

2. `src/world/props/InstancedProps.tsx`
   - Use Drei's `<Instances>` for repeated props:
     - Trees: 20 instances (3 variations).
     - Benches: 8 instances.
     - Street lamps: 6 instances.
   - Each instance has random slight rotation/scale variation for natural look.

3. `src/world/buildings/Building.tsx` (modify)
   - Add LOD (Level of Detail):
     - If distance from player > 40, render a simplified box (no interior details, no props).
     - If distance > 80, hide the building entirely (or render as a single plane silhouette).
   - Use `useFrame` to check distance and toggle visibility/simplification.

4. `src/ui/overlays/LoadingScreen.tsx` (rewrite)
   - Cinematic loading screen:
     - Background: dark gradient `#0a0a0a` → `#1a1a2e`.
     - Center: "Subash University" in large font (use Geist or Inter).
     - Subtitle: "An Interactive Portfolio Experience".
     - Progress bar: GSAP animated fill. Duration 2-3 seconds minimum.
     - Tip text rotating: "Press WASD to move", "Explore every building", "Look for hidden secrets…"
     - Transition: loading screen fades out (1.5s), then scene fades in with light intensity ramp (sunrise effect).
   - Preload: use `useProgress` from Drei to track asset loading. Show real progress if available.

5. `src/ui/overlays/HUD.tsx` (modify)
   - Add responsive scaling: font size adapts to viewport width (`text-xs` on small screens, `text-sm` on large).
   - Add a subtle compass or building indicator (optional, simple text: "North: Future | South: Past").
   - Ensure HUD never blocks canvas interactions (`pointer-events-none`).

6. Accessibility polish (modify all panel files):
   - Add `aria-label` to all icon buttons.
   - Add `role="dialog"` and `aria-modal="true"` to panels.
   - Add `aria-live="polite"` to loading screen.
   - Respect `prefers-reduced-motion: reduce`:
     - If user prefers reduced motion: disable GSAP animations, disable camera lag, disable dust particles.
   - Ensure all panels are keyboard navigable (Tab cycles focus, Enter activates, Escape closes).

7. `next.config.js` (modify for deployment)
   - Ensure `output: 'export'` is set for static deployment.
   - `images: { unoptimized: true }`.
   - `trailingSlash: true`.
   - Add `headers` for CORS if needed.

8. `README.md` (rewrite)
   - Project title: "Subash University — Interactive 3D Portfolio"
   - Description: 2-3 sentences about the project.
   - Tech stack list.
   - Local development: `npm install`, `npm run dev`.
   - Deployment: Vercel instructions.
   - Credits: libraries used, asset sources, inspirations.
   - Screenshot placeholder.

9. `TEST-RESULTS.md`
   - Create a markdown checklist of all testing criteria from Phases 1-4.
   - Mark each as PASS or FAIL.
   - Document known issues and deferred items.

**Rules:**
- Performance budget: Draw Calls < 300, Triangles < 1,000,000, Lights < 8.
- Must maintain 60 FPS on a mid-range laptop (Intel Iris Xe or equivalent).
- No `any` types.
- Deployment must be zero-config (push to GitHub, Vercel auto-deploys).

**Output:** Return the complete code for all modified files and the text content for `README.md` and `TEST-RESULTS.md`.
```

---

### Testing Criteria (Phase 5)

- [ ] Ambient sounds (birds, wind) audible on spawn.
- [ ] Footsteps play on walk and run. Different pace for each.
- [ ] UI click plays on every panel open/close.
- [ ] Interaction chime plays on every E press.
- [ ] Music toggle works. Off by default. Fades in/out smoothly.
- [ ] Audio settings persist after reload.
- [ ] Find 5+ easter eggs organically. Each reveals a message.
- [ ] Easter egg counter tracks discoveries (if implemented).
- [ ] Frame rate ≥ 60 FPS on integrated graphics.
- [ ] Draw calls < 300 across entire campus.
- [ ] Loading screen is cinematic and transitions smoothly.
- [ ] No blank screens on any error. Error boundary catches crashes.
- [ ] Keyboard navigation works in all panels.
- [ ] Reduced motion respected (no animations if user prefers).
- [ ] Responsive at 1366×768, 1920×1080, 2560×1440.
- [ ] Vercel deployment loads in < 5 seconds.
- [ ] All contact links work (email, LinkedIn, resume).
- [ ] A playtester says: "I explored a university campus and discovered who Subash is."

### Completion Criteria (Phase 5)

- [ ] All Testing Criteria checkboxes are checked.
- [ ] Git commit: `release: v1.0.0 MVP — Subash University`.
- [ ] Git tag: `v1.0.0-mvp`.
- [ ] Vercel production URL live and shared.
- [ ] `TEST-RESULTS.md` complete with all PASS.
- [ ] README.md published.
- [ ] The MVP is shipped. 🎓

---

## Appendix A: Quick Reference — Project Rules

| Document | Purpose | When to Reference |
|----------|---------|-------------------|
| `CLAUDE.md` | Source of truth for all decisions | Every implementation conflict |
| `PRD.md` | Product requirements and vision | Scope decisions |
| `TRD.md` | Technical architecture and systems | System design |
| `WORLD-BIBLE.md` | Lore, emotional tone, easter eggs | Content writing and atmosphere |
| `CAMPUS-BLUEPRINT.md` | Building positions, layouts, interiors | 3D world building |

## Appendix B: AI Agent Best Practices

1. **One prompt per task.** Never ask an AI to "build the whole game." Break it into the prompts above.
2. **Provide the interface first.** Show the AI the `interface` or `type` before asking it to implement.
3. **Review every output.** Check for `any` types, hardcoded strings, and mixed concerns.
4. **Test before accepting.** Run the code. If it fails, paste the error back into the AI with context.
5. **Commit after every prompt.** Never accumulate uncommitted changes.
6. **If stuck, simplify.** Cut a feature before cutting polish. The "Absolute Rule" from CLAUDE.md always applies.

## Appendix C: File Structure (Final State)

```
subash-university/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── globals.css
│   ├── game/
│   │   ├── player/
│   │   │   ├── Player.tsx
│   │   │   └── PlayerController.ts
│   │   ├── camera/
│   │   │   ├── CameraController.tsx
│   │   │   └── CameraFocus.ts
│   │   ├── interaction/
│   │   │   ├── InteractionSystem.tsx
│   │   │   ├── InteractionPrompt.tsx
│   │   │   └── types.ts
│   │   ├── physics/
│   │   │   └── PhysicsWorld.tsx
│   │   ├── animation/
│   │   │   └── AnimationMixer.ts
│   │   └── audio/
│   │       └── AudioSystem.tsx
│   ├── world/
│   │   ├── campus/
│   │   │   ├── Campus.tsx
│   │   │   ├── Ground.tsx
│   │   │   ├── Lighting.tsx
│   │   │   └── Environment.tsx
│   │   ├── buildings/
│   │   │   ├── BuildingSystem.tsx
│   │   │   ├── Building.tsx
│   │   │   ├── MainEntrance.tsx
│   │   │   ├── CentralCourtyard.tsx
│   │   │   ├── HallOfOrigins.tsx
│   │   │   ├── AIResearchLab.tsx
│   │   │   ├── InnovationCenter.tsx
│   │   │   ├── AchievementCenter.tsx
│   │   │   └── FounderInstitute.tsx
│   │   ├── buildings/displays/
│   │   │   ├── TimelineWall.tsx
│   │   │   ├── EducationBoard.tsx
│   │   │   ├── PhotoWall.tsx
│   │   │   ├── GoalsDisplay.tsx
│   │   │   ├── TerminalDisplay.tsx
│   │   │   └── ProjectBooth.tsx
│   │   └── props/
│   │       ├── InstancedProps.tsx
│   │       ├── Fountain.tsx
│   │       └── EasterEgg.tsx
│   ├── portfolio/
│   │   ├── data/
│   │   │   ├── about.ts
│   │   │   ├── skills.ts
│   │   │   ├── projects.ts
│   │   │   ├── achievements.ts
│   │   │   └── vision.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── components/
│   │       └── EasterEgg.tsx
│   ├── ui/
│   │   ├── panels/
│   │   │   ├── PanelSystem.tsx
│   │   │   ├── BasePanel.tsx
│   │   │   ├── AboutPanel.tsx
│   │   │   ├── SkillsPanel.tsx
│   │   │   ├── ProjectPanel.tsx
│   │   │   ├── AchievementPanel.tsx
│   │   │   └── VisionPanel.tsx
│   │   ├── overlays/
│   │   │   ├── LoadingScreen.tsx
│   │   │   ├── HUD.tsx
│   │   │   ├── ErrorFallback.tsx
│   │   │   └── AudioSettings.tsx
│   │   ├── prompts/
│   │   │   └── InteractionPrompt.tsx
│   │   └── components/
│   │       ├── TechStackBadge.tsx
│   │       ├── ImageCarousel.tsx
│   │       └── SectionHeader.tsx
│   ├── store/
│   │   └── useGameStore.ts
│   ├── lib/
│   │   ├── constants.ts
│   │   ├── utils.ts
│   │   ├── debug.ts
│   │   └── performance.ts
│   └── hooks/
│       └── (custom hooks if needed)
├── assets/
│   ├── models/
│   ├── textures/
│   └── audio/
├── public/
│   └── resume.pdf
├── next.config.js
├── tsconfig.json
├── package.json
├── README.md
└── TEST-RESULTS.md
```

---

*End of Antigravity Execution Plan. Build the campus. Ship the MVP. 🚀*
