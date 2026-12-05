# Stage 1 Engineering Review — Subash University

> **Scope:** Architecture, Folder Structure, Performance, Type Safety, Scalability, R3F Best Practices, Rapier, Zustand
> **Rule:** Review only. No rewrites. No redesigns.

---

## 🔴 Critical Bugs (Block Functionality)

### BUG-001: No Ground Physics Collider — Player Falls Through World
**Location:** `src/world/campus/CampusGround.tsx`
**Issue:** The ground is a `<mesh>` with no Rapier `RigidBody` or `Collider`. The player `RigidBody` has no surface to collide with.
**Impact:** Player falls through the world on spawn. The entire experience is broken.
**Fix:** Wrap the ground mesh in `<RigidBody type="fixed" colliders={false}>` and add `<CuboidCollider args={[100, 0.1, 100]} position={[0, -0.05, 0]} />`.

### BUG-002: Player Capsule Collider Dimensions Are Wrong
**Location:** `src/game/player/PlayerController.tsx:19`
**Issue:** `CapsuleCollider args={[0.3, 1.0]}` creates a capsule with radius=1.0 (2m wide) and halfHeight=0.3. Total height = 2×0.3 + 2×1.0 = 2.6m. The player is 2 meters wide.
**Impact:** Player collides with doorways they shouldn't fit through; float gap above ground is ~0.7m; movement feels wrong.
**Fix:** For a 1.8m person, use `args={[0.6, 0.3]}` (halfHeight=0.6, radius=0.3 → total=1.8m). Spawn at y=0.9 (radius + halfHeight) so feet touch ground.

### BUG-003: React Hooks Rules Violation — Conditional `useEffect`
**Location:** `src/ui/LoadingScreen.tsx:28-40`
**Issue:** `useEffect` is called inside `if (!isLoading)` conditional block. React hooks must be called unconditionally at the top level.
**Impact:** React Fast Refresh / hot reload crashes; future React versions may throw hard errors.
**Fix:** Move the `useEffect` to the top level. Check `isLoading` inside the effect body, or remove the conditional `useEffect` entirely and use CSS transitions.

### BUG-004: Tree Positions Teleport on Every Re-render
**Location:** `src/world/campus/TreeCluster.tsx:11-17`
**Issue:** `Math.random()` is called during render. Tree positions are not stable. Any state change that re-renders `World` or `TreeCluster` will teleport every tree to a new random position.
**Impact:** Trees jitter and move around the campus as the player explores.
**Fix:** Wrap tree generation in `useMemo` with empty dependency array: `const trees = useMemo(() => { ... }, [])`. Same fix needed for `WaterDroplets`.

### BUG-005: Interaction System Is Dead Code — Nothing Calls `setHoveredInteraction`
**Location:** `src/world/World.tsx` and all building files
**Issue:** `InteractionZone` and `useInteraction` are defined but never instantiated in any building component. The store's `activeInteraction` is always `null`. The `InteractionPrompt` will never appear.
**Impact:** The core interaction loop (approach → prompt → press E → panel) is completely non-functional.
**Fix:** Wire up `InteractionZone` or `useInteraction` inside each building component, passing the building's `interactions` array.

---

## 🟡 High-Priority Issues (Degrade Quality / Cause Future Pain)

### HP-001: GSAP Class Selector Anti-Pattern in React
**Location:** `src/ui/UIOverlay.tsx:17`, `src/ui/LoadingScreen.tsx:29`
**Issue:** `gsap.fromTo('.ui-element', ...)` and `document.querySelector('.loading-overlay')` query the global DOM. React does not own these nodes. This breaks React's reconciliation and causes race conditions with concurrent renders / strict mode.
**Impact:** Animation leaks, double-triggered tweens, hard-to-debug visual glitches, potential memory leaks.
**Fix:** Use `useRef` to get element references. Pass refs directly to GSAP: `gsap.fromTo(overlayRef.current, ...)`.

### HP-002: `Crosshair` GSAP Animation Never Cleaned Up
**Location:** `src/ui/Crosshair.tsx:8-20`
**Issue:** GSAP tween with `repeat: -1` is created in `useEffect` with no cleanup. The tween runs forever even after component unmounts.
**Impact:** Memory leak; orphaned GSAP ticker callbacks accumulate.
**Fix:** Store tween reference and kill it in cleanup: `return () => { tween.kill() }`.

### HP-003: Ground Plane Has 20,000 Triangles for a Flat Surface
**Location:** `src/world/campus/CampusGround.tsx:10`
**Issue:** `planeGeometry args={[200, 200, 100, 100]}` creates 10,000 faces (20,000 triangles). A flat ground plane needs 1 segment (2 triangles).
**Impact:** Wasted GPU budget. Every frame renders 19,998 unnecessary triangles.
**Fix:** Use `args={[200, 200]}` (default 1 segment = 2 triangles). If you need vertex displacement later, increase segments then.

### HP-004: `panelData: unknown` Is a Type Safety Hole
**Location:** `src/store/useGameStore.ts:23`
**Issue:** `unknown` forces every panel consumer to use type assertions or guards. No compile-time safety on what data a panel receives.
**Impact:** Runtime errors when panels access the wrong shape. Hard to refactor.
**Fix:** Use a discriminated union:
```typescript
type PanelData =
  | { type: 'about'; data: AboutData }
  | { type: 'skills'; data: Skill[] }
  | ...;
```

### HP-005: Console.log Left in Production Component
**Location:** `src/game/interaction/InteractionZone.tsx:18`
**Issue:** `console.log('InteractionZone: proximity-based')` ships to production.
**Impact:** Pollutes console; unprofessional in shipped builds.
**Fix:** Remove. Use a debug flag if logging is needed: `if (DEBUG) console.log(...)`.

### HP-006: Zustand Store Receives Mutable `Vector3` References
**Location:** `src/store/useGameStore.ts:42-43`, `src/game/player/PositionTracker.tsx:16-18`
**Issue:** `Vector3` is a mutable Three.js class. If the same instance is mutated and passed to `setPlayerPosition`, Zustand's reference equality check won't detect the change. Currently safe because `PositionTracker` always creates `new Vector3(...)`, but this is fragile.
**Impact:** Future refactor might accidentally mutate the stored vector, causing stale reads and missed re-renders.
**Fix:** Store position as `[number, number, number]` (tuple) instead of `Vector3`. Convert to `Vector3` only at consumption sites.

### HP-007: `PositionTracker` Writes to Zustand Every Frame
**Location:** `src/game/player/PositionTracker.tsx:14-18`
**Issue:** `setPlayerPosition(new Vector3(...))` is called every `useFrame` tick (60Hz). Any component subscribing to `playerPosition` will re-render 60 times per second.
**Impact:** Currently only `CameraRig` subscribes and uses `getState()`, so it's safe. But if any UI component or future feature subscribes to `playerPosition`, it will kill performance.
**Fix:** Document this constraint in a code comment. Add a selector-based subscription warning. Consider using a ref instead of state for position if only the camera needs it.

### HP-008: `InteractionPrompt` Captures 'E' Globally
**Location:** `src/ui/prompts/InteractionPrompt.tsx:13-22`
**Issue:** `window.addEventListener('keydown', ...)` captures 'E' on the entire document. If a future panel adds an `<input>` or `<textarea>`, pressing 'E' while typing will trigger interactions.
**Impact:** Keyboard input in panels will be broken.
**Fix:** Check `activePanel` in the handler: `if (activePanel) return;`. Or use a React context/keydown provider that respects focus.

---

## 🟢 R3F Best Practices

### R3F-001: Good — Shadow Configuration
**Status:** ✅ `castShadow` and `receiveShadow` are correctly used on meshes. `shadow-mapSize={[2048, 2048]}` is set on the directional light.

### R3F-002: Good — Drei Environment Usage
**Status:** ✅ `Environment preset="sunset"` and `ContactShadows` are used appropriately for PBR reflections and ground shadows.

### R3F-003: Missing — `<Suspense>` for Async Assets
**Status:** ⚠️ No `<Suspense>` boundary around the Canvas or within the scene. When GLBs/textures are added in future stages, this will cause frame drops during loading.
**Fix:** Add `<Suspense fallback={null}>` around the `<Experience>` tree.

### R3F-004: Missing — `useMemo` for Generated Geometry Data
**Status:** ⚠️ `CampusGate` creates `towerPositions` and `archSegments` arrays inside render. Values are deterministic, so no visual bug, but arrays are reallocated every frame. `TreeCluster` and `WaterDroplets` also regenerate arrays.
**Fix:** Wrap in `useMemo`.

### R3F-005: Missing — `frustumCulled` Explicit
**Status:** ⚠️ Three.js defaults `frustumCulled` to `true`, but explicitly setting it on large/countable meshes (ground, buildings) documents intent and prevents surprises if defaults change.
**Fix:** Add `frustumCulled` prop to all static meshes.

### R3F-006: Missing — `dpr` Control on Canvas
**Status:** ⚠️ `GameCanvas.tsx` does not set `dpr` on the `<Canvas>`. On high-DPI displays (MacBook Retina), this defaults to `devicePixelRatio` (2 or 3), doubling/tripling fragment shader cost.
**Fix:** Add `dpr={[1, 2]}` to cap at 2x for performance, or make it configurable.

### R3F-007: Good — `'use client'` Directives
**Status:** ✅ All R3F and UI components correctly declare `'use client'`. `layout.tsx` remains server-safe.

---

## 🟦 Rapier Usage

### RAP-001: Good — `lockRotations` Prevents Capsule Tipping
**Status:** ✅ `lockRotations` on the player `RigidBody` prevents the capsule from rolling or tipping over. Correct.

### RAP-002: Good — `setLinvel` with Wake Parameter
**Status:** ✅ `api.current.setLinvel(velocity, true)` passes `true` to wake the rigid body. Prevents the body from sleeping while controlled.

### RAP-003: Good — `fixed` Ground Is Missing (See BUG-001)
**Status:** ❌ The ground needs a `fixed` rigid body. Currently missing.

### RAP-004: Questionable — `type="dynamic"` for Player
**Status:** ⚠️ `dynamic` is correct for a physics-based character. Alternative is `kinematicPositionBased` for direct position control. `dynamic` is fine for Stage 1 but may need tuning (linear damping, mass) for responsive controls.
**Note:** `linearDamping={2}` is set, which helps prevent sliding. Good.

### RAP-005: Missing — No `ccd` (Continuous Collision Detection)
**Status:** ⚠️ At sprint speeds, the player can tunnel through thin colliders. `ccd` should be enabled on the player `RigidBody` when speed is high.
**Fix:** Add `ccd={true}` to the player's `<RigidBody>`.

---

## 🟪 Zustand Usage

### ZUS-001: Good — Store Segmentation
**Status:** ✅ Store is cleanly segmented: loading, player, interaction, UI, camera. Logical boundaries.

### ZUS-002: Good — `get()` in Actions
**Status:** ✅ `triggerInteraction` uses `get()` to read current state without subscribing. Correct pattern for action creators.

### ZUS-003: Good — Selectors Prevent Unnecessary Re-renders
**Status:** ✅ `useGameStore((s) => s.isLoading)` uses selectors. Good.

### ZUS-004: Missing — No `devtools` or `persist` Middleware
**Status:** ⚠️ No Redux DevTools integration. For a solo dev + AI agents, devtools are invaluable for debugging state. Also no persistence for settings.
**Fix:** Add `devtools` middleware in dev: `import { devtools } from 'zustand/middleware'`. Add `persist` for audio/settings later.

### ZUS-005: `closePanel` Calls `setCameraMode('free')` but Camera Is Already Free
**Location:** `src/store/useGameStore.ts:63-67`
**Issue:** `closePanel` unconditionally sets camera mode to `'free'`. If the camera was already in a cutscene mode (future feature), this would override it.
**Impact:** Minor for Stage 1, but the action should restore the previous mode, not hardcode `'free'`.
**Fix:** Store previous camera mode before opening a panel, or accept a `restoreMode` parameter.

---

## 🟫 Architecture & Folder Structure

### ARCH-001: Good — Layer Separation
**Status:** ✅ `game/`, `world/`, `ui/`, `store/`, `lib/`, `portfolio/` are cleanly separated. No 3D code in `ui/`. No UI code in `world/`.

### ARCH-002: Minor Inconsistency — `components/` vs `game/`
**Status:** ⚠️ `src/components/GameCanvas.tsx` is the Canvas wrapper. Per CAMPUS-BLUEPRINT, this could live in `game/` or `app/`. Not a bug, but `components/` is a generic name that doesn't signal "this is the R3F entry point."
**Suggestion:** Move to `src/game/GameCanvas.tsx` or `src/app/GameCanvas.tsx`.

### ARCH-003: Missing — `hooks/` Folder
**Status:** ⚠️ `CAMPUS-BLUEPRINT.md` specifies a `hooks/` folder. `useInteraction` is in `game/interaction/` which is fine, but a top-level `hooks/` directory is missing and may be needed for cross-cutting concerns (e.g., `useKeyPress`, `useWindowSize`).

### ARCH-004: Barrel Files (`index.ts`) Are Fine for Stage 1
**Status:** ✅ `game/index.ts`, `world/index.ts`, `ui/index.ts`, `store/index.ts`, `lib/index.ts` are clean barrel files. No circular imports detected.

### ARCH-005: `portfolio/data/buildings.ts` Mixes Config with Types
**Status:** ⚠️ The `buildings.ts` file exports `BuildingConfig` objects. This is data, not configuration. The naming is slightly off (should be `buildingData.ts` or `buildingsData.ts`), but acceptable.

### ARCH-006: `types.ts` Is Too Monolithic
**Status:** ⚠️ All types (game, UI, portfolio, camera) live in one file. At 179 lines, it's still manageable, but as the project grows, this will become a bottleneck for merge conflicts.
**Suggestion:** Split into `game.types.ts`, `ui.types.ts`, `portfolio.types.ts` when the file exceeds 300 lines.

---

## 🟨 Performance

### PERF-001: Ground Triangle Waste (See HP-003)
**Impact:** 20,000 triangles for a flat plane. **Fix immediately.**

### PERF-002: Tree Rendering — No Instancing
**Location:** `src/world/campus/TreeCluster.tsx`
**Issue:** Each tree is a `<group>` with 4 separate `<mesh>` elements. 8 trees × 4 meshes = 32 draw calls. At 20+ trees, this becomes a problem.
**Impact:** Draw call budget will be exceeded when campus fills out.
**Fix:** Use Drei's `<Instances>` for tree trunks and canopies, or at least merge geometries per tree variation. For Stage 1, acceptable; document as Stage 2 todo.

### PERF-003: No LOD (Level of Detail) on Buildings
**Status:** ⚠️ Acceptable for Stage 1. All buildings are full-detail meshes regardless of distance. Add LOD in Stage 3 or 4 when interiors are built.

### PERF-004: `CameraRig` Uses `getState()` in `useFrame` — Good
**Status:** ✅ Reading from Zustand via `getState()` inside `useFrame` avoids React re-renders. This is the correct pattern for R3F loops.

### PERF-005: `PositionTracker` Creates New `Vector3` Every Frame
**Status:** ⚠️ `new Vector3(t.x, t.y, t.z)` allocates a new object every frame (60Hz). This creates GC pressure.
**Impact:** Minor on desktop, but on lower-end devices, GC pauses can cause frame drops.
**Fix:** Use a pooled/reused `Vector3` or store as `[number, number, number]` tuple.

---

## 🟧 Type Safety

### TS-001: `tsconfig.json` — Good
**Status:** ✅ `"strict": true` is enabled. `### TS-001: `tsconfig.json` — Good
**Status:** ✅ `"strict": true` is enabled. `noEmit` for Next.js is correct. Path mapping `@/*` works.

### TS-002: No `any` Types Found
**Status:** ✅ Clean codebase. No explicit `any` usage in reviewed files.

### TS-003: `unknown` Is Correct But Needs Guards
**Location:** `src/store/useGameStore.ts:23`
**Status:** ⚠️ `panelData: unknown` is type-safe but pushes type checking to runtime. Every panel component will need a type guard.
**Fix:** Replace with discriminated union before Stage 3. See HP-004.

### TS-004: `Interactable.data?: unknown` Is Redundant
**Location:** `src/lib/types.ts:36`
**Issue:** `Interactable` already has `panelType: PanelType`. The `data` field is an untyped blob. If each interaction maps to a specific panel, the data shape should be tied to the panel type.
**Fix:** Make `Interactable` generic or use a union: `InteractableAbout | InteractableSkills | ...`.

### TS-005: `PlayerState` Interface Is Unused
**Location:** `src/lib/types.ts:51-65`
**Issue:** `PlayerState` is defined but never imported or used. Dead code.
**Fix:** Remove or use in `useGameStore`.

### TS-006: `CameraState` Interface Is Unused
**Location:** `src/lib/types.ts:68-81`
**Issue:** `CameraState` is defined but never imported or used. Dead code.
**Fix:** Remove or use in `useGameStore` instead of inline camera fields.

---

## 🟩 Scalability

### SCAL-001: Buildings Config Is Flat Array
**Location:** `src/portfolio/data/buildings.ts`
**Status:** ⚠️ `buildingsConfig` is a flat array. O(n) lookup by ID. With 5 buildings, irrelevant. With 50+ props, matters.
**Fix:** Export a `Map` or record for O(1) access: `export const buildingsById = new Map(buildingsConfig.map(b => [b.id, b]))`.

### SCAL-002: `World.tsx` Will Grow Unbounded
**Location:** `src/world/World.tsx`
**Status:** ⚠️ Currently imports and renders all buildings inline. As buildings multiply, this file becomes a god component.
**Fix:** In Stage 2, refactor to:
```typescript
{buildingsConfig.map(config => (
  <Building key={config.id} config={config} />
))}
```
where `Building` is a generic component that renders the correct subtype.

### SCAL-003: Interaction System Has Two Competing Approaches
**Location:** `src/game/interaction/InteractionZone.tsx` vs `src/game/interaction/useInteraction.ts`
**Status:** ⚠️ There are two interaction detection systems:
1. `InteractionZone` — pointer-based (`onPointerOver`/`onPointerOut`)
2. `useInteraction` — distance-based (proximity calculation)
Neither is wired up. When they are, they will conflict.
**Fix:** Choose one architecture. For a 3D game, distance-based is better (works without mouse hover). Delete `InteractionZone` if not used. Keep `useInteraction` but wire it into buildings.

### SCAL-004: Constants File Will Grow
**Location:** `src/lib/constants.ts`
**Status:** ⚠️ `COLORS` object mixes UI colors (`TEXT_PRIMARY`, `GLASS`) with 3D colors. As 3D materials grow, this will get messy.
**Fix:** Split into `ui.constants.ts` and `world.constants.ts` in Stage 2.

---

## 🟫 Future Risks

### RISK-001: No Error Boundary Around Canvas
**Location:** `src/app/page.tsx`, `src/components/GameCanvas.tsx`
**Issue:** A runtime error in any R3F component (e.g., a null ref in `PlayerController`) will crash the entire React tree and show a white screen.
**Impact:** User sees blank screen with no recovery path.
**Mitigation:** Add a React Error Boundary around the `<Canvas>` that renders a fallback UI: "Something went wrong. Please refresh."

### RISK-002: No Asset Loading System
**Location:** Entire project
**Issue:** No `useGLTF`, `useTexture`, or `preload` calls. When Stage 2 introduces GLB models, they will load synchronously and cause frame drops.
**Mitigation:** Introduce `useProgress` from Drei and a preloader in Stage 2. Wrap async assets in `<Suspense>`.

### RISK-003: Camera Collision Is Not Implemented
**Location:** `src/game/camera/CameraRig.tsx`
**Issue:** TODO comment on line 12: `// Collision detection: camera doesn't clip through walls`. Currently unimplemented.
**Impact:** Camera will clip through buildings, especially during orbit. Breaks immersion.
**Mitigation:** Implement in Stage 2 using `useThree().raycaster` or Rapier's `castRay`.

### RISK-004: Player Movement Has No Acceleration Curve
**Location:** `src/game/player/PlayerController.tsx`
**Issue:** Velocity is set directly from input: `api.current.setLinvel({ x: direction.x * speed, ... })`. This is instant teleportation to target speed.
**Impact:** Movement feels robotic, not game-like. The TRD specifies smooth acceleration (0.3s ramp-up).
**Mitigation:** Implement acceleration/deceleration in `PlayerController` using a velocity vector that lerps toward target each frame.

### RISK-005: No Accessibility Foundations
**Location:** `src/ui/`
**Issue:** No `aria-label` on buttons, no `role="dialog"` on panels, no keyboard trap, no focus management, no `prefers-reduced-motion` support.
**Impact:** MVP will fail WCAG AA and exclude keyboard/screen-reader users.
**Mitigation:** Add `aria-*` attributes and focus management in Stage 2 when panels are built. Test with axe DevTools.

### RISK-006: `useInteraction` Has a `scene` Dependency That Never Changes
**Location:** `src/game/interaction/useInteraction.ts:16`
**Issue:** The `useEffect` depends on `scene`. The `scene` object from `useThree()` is stable (same reference), but if `useInteraction` is refactored to use other deps, this might cause subtle bugs.
**Impact:** Minor, but worth noting if the effect needs to re-run when `interactions` changes.
**Mitigation:** When `useInteraction` is wired up, ensure the dependency array is correct.

### RISK-007: `LoadingScreen` Fakes Progress
**Location:** `src/ui/LoadingScreen.tsx:15-24`
**Issue:** `setTimeout(() => setLoadingProgress(100), 1500)` is a fake progress bar. It does not reflect actual asset loading.
**Impact:** On slow connections, the user sees "100%" but the scene is still not ready. On fast connections, the user waits 1.5 seconds unnecessarily.
**Mitigation:** Use Drei's `useProgress()` to track actual GLB/texture loading progress.

### RISK-008: `PlayerController` Keyboard Listeners Are Not in a Hook
**Location:** `src/game/player/PlayerController.tsx:25-32`
**Issue:** `useEffect` registers `keydown`/`keyup` on `window`. This is inline in a component. If another component also needs keyboard input, they will conflict.
**Impact:** Unscalable. Every keyboard listener is a potential conflict.
**Mitigation:** Extract a `useKeyboard` hook in `hooks/` that manages a shared `keys` state object. All components read from the same source.

---

## Summary Scorecard

| Category | Score | Notes |
|----------|-------|-------|
| **Architecture** | B+ | Clean layers, minor inconsistencies, some dead code |
| **Folder Structure** | B+ | Good separation, missing `hooks/`, `components/` is vague |
| **Performance** | C | Ground over-tessellated, no instancing, Vector3 alloc every frame, tree randomness bug |
| **Type Safety** | B+ | Strict mode on, no `any`, but `unknown` and unused interfaces |
| **Scalability** | B | Flat arrays will need indexing, god component risk in `World.tsx`, two competing interaction systems |
| **R3F Best Practices** | B+ | Good shadows, Environment, ContactShadows; missing Suspense, dpr control, useMemo |
| **Rapier** | C+ | Correct body types, but missing ground collider, wrong capsule dimensions, no CCD |
| **Zustand** | B+ | Good structure, selectors, get() usage; missing devtools, mutable Vector3 storage |

**Overall Stage 1 Assessment: B (Good foundation, 5 critical bugs to fix before Stage 2)**

**Priority order for fixes:**
1. BUG-001 (Ground collider) — experience is broken without it
2. BUG-003 (Hooks violation) — React will crash
3. BUG-002 (Capsule size) — player physics is wrong
4. BUG-004 (Tree randomness) — visual jitter
5. BUG-005 (Dead interaction system) — core feature non-functional
6. HP-001 (GSAP class selector) — will cause animation bugs as UI grows
7. HP-003 (Ground triangles) — free GPU savings
8. HP-002 (GSAP cleanup) — memory leak

---

*End of Engineering Review. Do not rewrite. Fix the bugs, then proceed to Stage 2.*
