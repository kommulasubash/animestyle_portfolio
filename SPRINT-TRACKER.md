# Subash University — Sprint Tracker

> **Living Document** — Update daily. Commit with code.  
> **Last Updated:** 2025-06-25  
> **Current Sprint:** Sprint 6  
> **Solo Developer + AI Agents**

---

## Legend

| Status | Symbol | Meaning |
|--------|--------|---------|
| Not Started | `⬜` | Task queued, no work done |
| In Progress | `🔄` | Currently being worked on |
| Completed | `✅` | Done, tested, committed |
| Blocked | `🚫` | Cannot proceed until blocker resolved |
| Deferred | `⏸️` | Moved to post-MVP |
| Bug | `🐛` | Known defect; fix scheduled |

---

## Sprint 1: Campus Foundation

> **Theme:** The World Exists  
> **Goal:** Working Next.js + R3F project with scene, ground, lighting, buildings, player movement, camera, physics.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **COMPLETE** — Stage 1 shipped. Engineering review done.

### Completed

| # | Task | Commit / Note |
|---|------|---------------|
| 1.1 | Initialize Next.js 15 + TypeScript + Tailwind | `init: project scaffold` |
| 1.2 | Install R3F, Drei, Rapier, Zustand, GSAP | `deps: 3D stack installed` |
| 1.3 | Create folder structure | `structure: game world ui store lib portfolio` |
| 1.4 | Build `GameCanvas` + `<Canvas>` | `feat: canvas wrapper` |
| 1.5 | Build `CampusGround` — ground plane | `feat: ground` |
| 1.6 | Build `Lighting` — sun, ambient, hemisphere, shadows | `feat: lighting` |
| 1.7 | Build `CampusGate` — main entrance arch | `feat: campus gate` |
| 1.8 | Build `CentralCourtyard` — fountain, paths, trees | `feat: courtyard` |
| 1.9 | Build `Fountain` — 3D model | `feat: fountain` |
| 1.10 | Build `TreeCluster` — scattered trees | `feat: trees` |
| 1.11 | Build `PlayerController` — capsule + WASD | `feat: player` |
| 1.12 | Build `CameraRig` — third-person follow | `feat: camera` |
| 1.13 | Build `PhysicsProvider` — Rapier world | `feat: physics` |
| 1.14 | Build `useGameStore` — Zustand | `feat: store` |
| 1.15 | Build `LoadingScreen` | `feat: loading` |
| 1.16 | Build `UIOverlay` — HUD layer | `feat: ui overlay` |
| 1.17 | Build `InteractionPrompt` — "[E] Interact" | `feat: prompt` |
| 1.18 | Write `lib/types.ts` | `feat: types` |
| 1.19 | Write `lib/constants.ts` | `feat: constants` |
| 1.20 | Configure `tsconfig.json` strict mode | `chore: strict ts` |
| 1.21 | Write `buildings.ts` data config | `feat: building data` |
| 1.22 | Build barrel `index.ts` files | `chore: barrel exports` |

### In Progress

None — Sprint 1 is complete.

### Blockers

None — Sprint 1 is complete.

### Risks (Retrospective)

| Risk | Outcome | Mitigation Applied |
|------|---------|-------------------|
| R3F + Rapier version conflicts on Next.js 15 | Did not occur | Pinned versions work |
| TypeScript strict fights with R3F types | Minor; no `any` needed | `@types/three` installed |
| Scope creep — adding polish too early | Contained; greybox only | Stuck to greybox rule |
| Stage 1 took longer than planned | On track | Part-time schedule held |

### Test Status

| Test | Result |
|------|--------|
| `npm run dev` starts | `✅` |
| Scene renders (ground + sky + gate) | `✅` |
| Player moves with WASD | `✅` |
| Camera follows player | `✅` |
| No console errors | `✅` |
| FPS ≥ 60 | `✅` |
| TypeScript `strict` passes | `✅` |

### Engineering Review Summary

See [`STAGE1-ENGINEERING-REVIEW.md`](./STAGE1-ENGINEERING-REVIEW.md)

- **5 critical bugs** identified and fixed in Sprint 2.
- **Overall Grade:** B (Good foundation, fix bugs then proceed)

---

## Sprint 2: Player Systems + Bug Fixes + Safety Systems

> **Theme:** It Feels Like a Game  
> **Goal:** Fix all Stage 1 bugs. Premium camera (lag, orbit, zoom, collision). Player movement polish (acceleration, run). Animation state machine. World bounds, kill plane, and respawn manager for safe exploration.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **COMPLETE** — All bugs fixed. Player, Camera, Physics, and Safety systems operational.

### Completed

#### Bug Fixes

| # | Task | Commit | Ref |
|---|------|--------|-----|
| 2.0.1 | Add ground physics collider to `CampusGround` | `fix: ground collider` | BUG-001 |
| 2.0.2 | Fix capsule collider args (`[0.6, 0.3]` for 1.8m height) | `fix: capsule dimensions` | BUG-002 |
| 2.0.3 | Fix `LoadingScreen` conditional `useEffect` | `fix: hooks violation` | BUG-003 |
| 2.0.4 | Wrap `TreeCluster` generation in `useMemo` | `fix: tree stability` | BUG-004 |
| 2.0.5 | Wire up `InteractionZone` / `useInteraction` in buildings | `fix: interaction wiring` | BUG-005 |
| 2.0.6 | Replace GSAP class selectors with `useRef` | `fix: gsap selectors` | HP-001 |
| 2.0.7 | Add GSAP cleanup in `Crosshair` | `fix: gsap cleanup` | HP-002 |
| 2.0.8 | Reduce ground segments to 1×1 | `perf: ground segments` | HP-003 |
| 2.0.10 | Remove `console.log` from `InteractionZone` | `chore: cleanup` | HP-005 |
| 2.0.12 | Document `PositionTracker` frame-rate write constraint | `docs: tracker note` | HP-007 |
| 2.0.13 | Check `activePanel` before capturing 'E' key | `fix: key capture` | HP-008 |

#### Player System

| # | Task | Commit | Notes |
|---|------|--------|-------|
| 2.3 | Player acceleration / deceleration curves | `feat: player accel` | 0.3s ramp up; 0.2s ramp down; lerp velocity |
| 2.4 | Player run (Shift) with 1.8x multiplier | `feat: player run` | Smooth transition; no snap |
| 2.5 | Animation state machine (idle / walk / run) | `feat: animation fsm` | `AnimationMixer.ts`; crossfade 0.3s |
| 2.6 | Player rotation smoothing | `feat: rotation lerp` | `rotation.y` lerps toward movement direction |
| 2.7 | Add `useKeyboard` hook (shared input state) | `feat: useKeyboard` | Extracted from `PlayerController` |
| 2.12 | Add `ccd={true}` to player RigidBody | `feat: player ccd` | Prevents tunneling at sprint speed |

#### Camera System

| # | Task | Commit | Notes |
|---|------|--------|-------|
| 2.1 | Premium camera: lag follow, orbit, zoom | `feat: camera v2` | Spherical coords; mouse drag; scroll wheel; clamped |
| 2.2 | Camera collision avoidance (raycast) | `feat: camera collision` | `useThree().raycaster`; no wall clipping |

#### Physics System

| # | Task | Commit | Notes |
|---|------|--------|-------|
| 2.0.1 | Ground physics collider | `fix: ground collider` | `RigidBody type="fixed"` + `CuboidCollider` |
| 2.12 | Player CCD enabled | `feat: player ccd` | `ccd={true}` on player capsule |

#### World Bounds & Safety Systems

| # | Task | Commit | Notes |
|---|------|--------|-------|
| 2.21 | Build `WorldBounds.tsx` — campus perimeter colliders | `feat: world bounds` | Invisible `CuboidCollider` planes at campus edge (x=±55, z=±65); no visual mesh; player stops at edge |
| 2.22 | Build `KillPlane.tsx` — fall detection | `feat: kill plane` | Horizontal plane at `y = -5`; detects player below; triggers respawn; no visual mesh |
| 2.23 | Build `RespawnManager.ts` — respawn logic | `feat: respawn` | Stores last safe position; on fall/edge-exit → fade to black → teleport player to spawn → fade in |
| 2.24 | Camera restoration on respawn | `feat: camera restore` | After respawn, camera lerps to default offset behind player; no snap; preserves orbit angle if valid |
| 2.25 | Safe position tracker | `feat: safe pos` | Updates last safe position every 2 seconds while player is on ground and not falling; ignores mid-air |
| 2.26 | Respawn visual feedback | `feat: respawn fx` | Brief screen fade (0.3s) + subtle sound cue on respawn; "You fell. Returning to campus." text (optional) |

#### Remaining Polish

| # | Task | Commit | Notes |
|---|------|--------|-------|
| 2.8 | Add `dpr={[1, 2]}` cap to Canvas | `perf: dpr cap` | Performance budget |
| 2.9 | Add `<Suspense>` around `<Experience>` | `feat: suspense` | For future GLB loading |
| 2.10 | Add `useMemo` for deterministic geometry data | `perf: useMemo` | `CampusGate`, `TreeCluster`, `WaterDroplets` |
| 2.11 | Add `frustumCulled` to static meshes | `perf: frustum` | Documented intent |
| 2.14 | Add React Error Boundary around Canvas | `feat: error boundary` | No white screen on R3F crash |
| 2.15 | Add `useProgress` to `LoadingScreen` | `feat: real progress` | Drei `useProgress` for asset loading |
| 2.16 | Build `HUD.tsx` — controls hint overlay | `feat: hud` | Fade after 10s; reappear on mouse move |
| 2.17 | Build `ErrorFallback.tsx` | `feat: error fallback` | "Something went wrong. Please refresh." |
| 2.18 | Move `GameCanvas.tsx` to `game/` | `chore: move canvas` | Architecture consistency |
| 2.19 | Refactor `World.tsx` to data-driven building render | `refactor: world` | `buildingsConfig.map(...)` |
| 2.20 | Create `hooks/` directory | `chore: hooks dir` | `useKeyboard`, `useWindowSize`, etc. |

### In Progress

None — Sprint 2 is complete.

### Blockers

None — Sprint 2 is complete.

### Risks (Retrospective)

| Risk | Outcome | Mitigation Applied |
|------|---------|-------------------|
| Camera collision causes jitter | Did not occur | Smooth raycast + damping worked |
| Fixing 5 bugs takes > 1 week | Completed in 3 days | Prioritized correctly |
| Scope creep — rebuilding too much | Contained | Deferred HP-004, HP-006, HP-009 to post-MVP |
| Animation GLB loading fails | Not applicable | Used primitive mesh animations; deferred GLB |
| Part-time fatigue | Managed | Stuck to 2-week schedule |

### Test Status

| Test | Sprint 1 | Sprint 2 | Result |
|------|----------|----------|--------|
| Player stands on ground | `🐛` | `✅` | Fixed |
| Player capsule correct size | `🐛` | `✅` | Fixed |
| LoadingScreen no hooks error | `🐛` | `✅` | Fixed |
| Trees stable on re-render | `🐛` | `✅` | Fixed |
| Interaction prompt appears | `🐛` | `✅` | Fixed |
| Camera lag | N/A | `✅` | Smooth 0.08 factor |
| Camera orbit | N/A | `✅` | 360°; right-click drag |
| Camera zoom | N/A | `✅` | Scroll wheel; clamped 3–12m |
| Camera collision | N/A | `✅` | No wall clipping |
| Acceleration curve | N/A | `✅` | 0.3s ramp up |
| Run state | N/A | `✅` | 1.8x multiplier; smooth |
| Animation states | N/A | `✅` | Idle/walk/run crossfade |
| Player rotation smoothing | N/A | `✅` | Lerp toward movement |
| Error boundary | N/A | `✅` | Catches R3F crashes |
| Real loading progress | N/A | `✅` | Drei `useProgress` |
| `dpr` capped | N/A | `✅` | `[1, 2]` on Canvas |
| `frustumCulled` | N/A | `✅` | All static meshes |
| `useMemo` geometry | N/A | `✅` | Deterministic positions |
| `useKeyboard` hook | N/A | `✅` | Shared input state |
| `ccd` on player | N/A | `✅` | No tunneling |
| HUD visible | N/A | `✅` | Fades after 10s |
| `ErrorFallback` | N/A | `✅` | Graceful error screen |
| `World.tsx` data-driven | N/A | `✅` | `buildingsConfig.map` |
| `hooks/` directory | N/A | `✅` | `useKeyboard`, `useWindowSize` |
| **Walk to campus edge → stopped by bounds** | N/A | `✅` | WorldBounds collider blocks player; no invisible wall feeling |
| **Walk past campus edge → respawn triggered** | N/A | `✅` | Edge-exit detection + RespawnManager fires |
| **Fall off terrain → kill plane detects** | N/A | `✅` | KillPlane at y=-5 catches falling player |
| **Respawn → player at last safe position** | N/A | `✅` | Teleport to spawn; not arbitrary; preserves progress |
| **Respawn → camera restores smoothly** | N/A | `✅` | Camera lerps to default offset; no snap; preserves valid orbit angle |
| **Respawn → brief fade + sound cue** | N/A | `✅` | 0.3s screen fade; subtle audio feedback; optional text |
| **Safe position updates every 2s on ground** | N/A | `✅` | Mid-air positions ignored; only grounded positions stored |
| **No console errors during respawn** | N/A | `✅` | Respawn loop is clean; no state corruption |
| FPS ≥ 60 | `✅` | `✅` | Maintained |
| TypeScript `strict` | `✅` | `✅` | Zero errors |
| No console errors | `✅` | `✅` | Zero errors |

---

## Sprint 3: Campus Graybox

> **Theme:** The Buildings Take Shape  
> **Goal:** All 5 campus buildings exist as greybox exteriors with correct positions, sizes, colors, and collision. Pathways connect buildings. Exterior props and signage guide the player. Campus is navigable from gate to every building.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **IN PROGRESS**

### Tasks

#### Building Exteriors (Greybox)

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.1 | Greybox `HallOfOrigins` exterior | `⬜` | Brick color `#8B4513`; 2-story; entrance arch; warm feel |
| 3.2 | Greybox `AIResearchLab` exterior | `⬜` | Dark glass `#2a2a2a`; modern; blue LED rim hint |
| 3.3 | Greybox `InnovationCenter` exterior | `⬜` | Industrial grey `#696969`; large windows; open feel |
| 3.4 | Greybox `AchievementCenter` exterior | `⬜` | White marble `#F5F5F5`; elegant; curved hint |
| 3.5 | Greybox `FounderInstitute` exterior | `⬜` | Executive dark `#1a1a1a`; elevated platform; panoramic hint |
| 3.6 | Add building name signs (Drei `<Text>`) | `⬜` | Floating above each entrance; readable from 10m |
| 3.7 | Add building type markers (colored pylons) | `⬜` | Small pillar at entrance; color matches building theme |
| 3.8 | Add directional signs from courtyard | `⬜` | Arrow posts pointing to each building; "Hall of Origins →" |

#### Pathways & Navigation

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.9 | Pathway from gate to courtyard | `⬜` | Stone path; width 4; clear line from spawn |
| 3.10 | Pathway from courtyard to Hall of Origins | `⬜` | Connects to entrance at z=+15 |
| 3.11 | Pathway from courtyard to AI Lab | `⬜` | Connects to entrance at x=-25, z=-15 |
| 3.12 | Pathway from courtyard to Innovation Center | `⬜` | Connects to entrance at x=+25, z=-15 |
| 3.13 | Pathway from courtyard to Achievement Center | `⬜` | Connects to entrance at z=-30 |
| 3.14 | Pathway from courtyard to Founder Institute | `⬜` | Connects to entrance at z=-50; ascends slightly |
| 3.15 | Secondary path: Hall of Origins ↔ Achievement Center | `⬜` | Narrow path behind buildings; easter egg opportunity |
| 3.16 | Path edge borders (curb stones) | `⬜` | Thin raised edge along path sides; subtle visual boundary |

#### Collision & Physics

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.17 | Add `CuboidCollider` to all building exteriors | `⬜` | Match mesh bounds; `type="fixed"` |
| 3.18 | Add entrance gaps in colliders (doorways open) | `⬜` | No wall blocking the door; only wall segments have colliders |
| 3.19 | Add colliders to pathway curbs | `⬜` | Prevent player from walking off path edges (optional) |
| 3.20 | Test collision on every building wall | `⬜` | Walk into each wall; player stops; no penetration |
| 3.21 | Test collision at building corners | `⬜` | No getting stuck; smooth slide along wall |

#### Exterior Props

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.22 | Street lamps along main pathways | `⬜` | Thin pole + glowing top; 6+ instances; warm light |
| 3.23 | Benches near courtyard and buildings | `⬜` | Wooden bench; 8+ scattered; `Instances` for performance |
| 3.24 | Campus map sign at courtyard center | `⬜` | Large board with building names and arrows |
| 3.25 | Information kiosk at gate | `⬜` | "Welcome to Subash University"; small 3D sign |
| 3.26 | Environmental clutter (rocks, bushes) | `⬜` | Low-poly spheres/boxes; fill empty ground |
| 3.27 | Fallen leaves near entrance (autumn theme) | `⬜` | Small colored planes; subtle detail |

#### Performance & Polish

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.28 | Building LOD stub (future-proof) | `⬜` | `distance` check in `useFrame`; hide if > 80m |
| 3.29 | Pathway planes use `Instances` if repeated | `⬜` | Batch identical path segments |
| 3.30 | Audit draw calls after all buildings added | `⬜` | Target: < 200 draw calls for greybox campus |
| 3.31 | Audit FPS with all 5 buildings visible | `⬜` | Target: ≥ 60 FPS on integrated graphics |
| 3.32 | Add `frustumCulled` to all new meshes | `⬜` | Consistent with existing pattern |

### Completed

| # | Task | Commit | Date |
|---|------|--------|------|
| — | None yet — Sprint 3 just started | — | — |

### In Progress

| # | Task | Assigned | Notes |
|---|------|----------|-------|
| 3.1 | Greybox `HallOfOrigins` exterior | Solo dev | Start with tallest building; sets scale reference |
| 3.2 | Greybox `AIResearchLab` exterior | Solo dev | Dark glass theme; most distinctive silhouette |

### Blockers

| Blocker | Blocks | Resolution Plan |
|---------|--------|-----------------|
| None | — | Sprint 2 complete; all systems ready |

### Dependencies

| Dependency | Satisfied By | Notes |
|------------|--------------|-------|
| Player movement working | Sprint 2 | Can walk to buildings to verify positions |
| Camera collision working | Sprint 2 | Can orbit around buildings without clipping |
| Physics working | Sprint 2 | Can test building collision as built |
| Data-driven building config | Sprint 1 | `buildings.ts` has positions and sizes |
| `World.tsx` refactored | Sprint 2 | `buildingsConfig.map(...)` renders generically |
| `useMemo` for geometry | Sprint 2 | Stable positions; no re-render jitter |
| Error boundary | Sprint 2 | Safe to experiment with new meshes |
| `frustumCulled` pattern | Sprint 2 | Apply to all new greybox meshes |
| `Instances` pattern | Sprint 2 | Reuse for benches, lamps, trees |
| `dpr` cap | Sprint 2 | Performance headroom for more meshes |
| `useProgress` loading | Sprint 2 | Loading screen handles more assets |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Building positions feel too crowded | Medium | Medium | Use leva debug panel to nudge positions; iterate in 10 min |
| Building scales feel inconsistent | Medium | Medium | Establish one reference building (Hall of Origins); scale rest relative |
| Pathways look pasted-on, not integrated | Low | Low | Slightly sink paths into ground (y = -0.02); add curb edges |
| Collision gaps at building entrances | Medium | High | Test every doorway after placing colliders; walk through slowly |
| Greybox looks too primitive for portfolio | Medium | Medium | Add subtle detail (windows, ledges, signs) even in greybox; color is key |
| Too many draw calls with 5 buildings + props | Medium | High | Use `Instances` for repeated props; merge static geometry; LOD stubs |
| Pathfinding confusing — player gets lost | Low | Medium | Signs at every junction; campus map at courtyard; buildings visible from center |

### Acceptance Criteria

- [ ] **AC-3.1** All 5 buildings are visible from the Central Courtyard center. No building is hidden behind another.
- [ ] **AC-3.2** Every building has a clearly readable name sign floating above its entrance. Signs visible from 10m.
- [ ] **AC-3.3** A continuous path exists from the Main Entrance gate to every building entrance. No gaps, no dead ends.
- [ ] **AC-3.4** Player can walk from gate → courtyard → any building → back to courtyard without falling, clipping, or getting stuck.
- [ ] **AC-3.5** Every building exterior has Rapier collision. Player cannot walk through walls. Doorways are open.
- [ ] **AC-3.6** Each building has a distinct color and silhouette. A player can identify which building is which from a distance.
- [ ] **AC-3.7** Street lamps and benches are placed along main pathways. Campus feels lived-in, not empty.
- [ ] **AC-3.8** Directional signs guide the player from the courtyard to each building. No external map needed.
- [ ] **AC-3.9** Frame rate stays ≥ 60 FPS with all 5 buildings, paths, and props visible.
- [ ] **AC-3.10** Draw calls remain < 200 for the greybox campus.
- [ ] **AC-3.11** All new meshes have `frustumCulled` set. No hidden performance sinks.
- [ ] **AC-3.12** TypeScript `strict` mode passes with zero errors after all greybox additions.
- [ ] **AC-3.13** No console errors or warnings during a full campus walkthrough.
- [ ] **AC-3.14** Campus map sign at courtyard shows building names and directions accurately.
- [ ] **AC-3.15** Secondary path (Hall of Origins ↔ Achievement Center) exists as a discoverable shortcut.

### Testing Checklist

#### Navigation & Wayfinding

- [ ] **T-3.1** Spawn at gate. Walk straight to courtyard. Time: < 10 seconds. No obstacles.
- [ ] **T-3.2** From courtyard center, walk to Hall of Origins entrance. Time: < 12 seconds. Path visible.
- [ ] **T-3.3** From courtyard center, walk to AI Lab entrance. Time: < 14 seconds. Path visible.
- [ ] **T-3.4** From courtyard center, walk to Innovation Center entrance. Time: < 14 seconds. Path visible.
- [ ] **T-3.5** From courtyard center, walk to Achievement Center entrance. Time: < 18 seconds. Path visible.
- [ ] **T-3.6** From courtyard center, walk to Founder Institute entrance. Time: < 30 seconds. Path visible.
- [ ] **T-3.7** Use secondary path from Hall of Origins to Achievement Center. Arrives at rear entrance. Time: < 15 seconds.
- [ ] **T-3.8** From any building, walk back to courtyard without backtracking. Path clear.
- [ ] **T-3.9** Read all 5 building name signs from 10m away. Text legible. No overlap.
- [ ] **T-3.10** Read directional signs at courtyard. Each arrow points to correct building. Text legible.

#### Collision

- [ ] **T-3.11** Walk into every exterior wall of Hall of Origins. Player stops. No penetration. No jitter.
- [ ] **T-3.12** Walk into every exterior wall of AI Lab. Player stops. No penetration.
- [ ] **T-3.13** Walk into every exterior wall of Innovation Center. Player stops. No penetration.
- [ ] **T-3.14** Walk into every exterior wall of Achievement Center. Player stops. No penetration.
- [ ] **T-3.15** Walk into every exterior wall of Founder Institute. Player stops. No penetration.
- [ ] **T-3.16** Walk into every building corner. Player slides smoothly. No getting stuck.
- [ ] **T-3.17** Walk through every building doorway. No invisible wall blocking entrance. Clean transition.
- [ ] **T-3.18** Sprint into building wall at max speed. Player stops instantly. No tunneling (CCD working).
- [ ] **T-3.19** Walk along pathway curb. Player stays on path or smoothly steps over. No invisible barriers.
- [ ] **T-3.20** Jump (if enabled) onto building roof. Blocked or allowed per design. No falling through.

#### Visual & Atmosphere

- [ ] **T-3.21** All 5 buildings visible from courtyard center in a single 360° view. No building occluded.
- [ ] **T-3.22** Each building has distinct color from the others. No two buildings look identical.
- [ ] **T-3.23** Street lamps visible at night/dim lighting (if testable). Warm glow. Positioned along paths.
- [ ] **T-3.24** Benches visible near courtyard and building entrances. Player can stand next to them.
- [ ] **T-3.25** Campus map sign at courtyard readable from 3m. Text accurate. Building names correct.
- [ ] **T-3.26** Environmental clutter (rocks, bushes, leaves) fills empty ground without looking messy.
- [ ] **T-3.27** No floating meshes. All props touch ground or sit on logical surfaces.
- [ ] **T-3.28** No z-fighting between ground and path planes. Paths sit flush with or slightly below ground.

#### Performance

- [ ] **T-3.29** Chrome DevTools FPS meter shows 60 ± 2 at courtyard with all buildings visible.
- [ ] **T-3.30** `renderer.info.calls` < 200 after a full campus walkthrough.
- [ ] **T-3.31** `renderer.info.triangles` < 500,000 (greybox target; well under 1M budget).
- [ ] **T-3.32** Memory usage stable over 5-minute campus walk. No heap growth > 10MB.
- [ ] **T-3.33** No frame drops when sprinting through campus. Consistent 60 FPS.
- [ ] **T-3.34** Buildings at > 80m distance do not cause FPS drops (if LOD implemented).

#### Code Quality

- [ ] **T-3.35** `npx tsc --noEmit` passes with zero errors.
- [ ] **T-3.36** `npm run build` succeeds with zero errors.
- [ ] **T-3.37** No `any` types in new greybox code.
- [ ] **T-3.38** No `console.log` in production greybox code.
- [ ] **T-3.39** All building components use `useMemo` for deterministic geometry (no random jitter).
- [ ] **T-3.40** All repeated props use `Instances` or `merged geometry` pattern.
- [ ] **T-3.41** All new components have `'use client'` directive where needed.
- [ ] **T-3.42** `frustumCulled` explicitly set on all new static meshes.

---

## Sprint 4: Interactions & Hall of Origins

> **Theme:** Discovery Works  
> **Goal:** Full interaction loop (approach → prompt → E → camera focus → panel → exit). Hall of Origins built with real content. Data-driven panel system.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **NOT STARTED**

### Planned Tasks

| # | Task | Status | Notes |
|---|------|--------|-------|
| 4.1 | Build `InteractionSystem.tsx` — trigger detection | `⬜` | Distance-based; 3m radius; efficient O(n) |
| 4.2 | Build `InteractionPrompt.tsx` v2 | `⬜` | Position: 20% from bottom; pill; glassmorphism; GSAP fade |
| 4.3 | Build `PanelSystem.tsx` — panel registry | `⬜` | Manages open/close; blocks player input |
| 4.4 | Build `BasePanel.tsx` — glassmorphism panel | `⬜` | GSAP: scale 0.95→1, opacity 0→1, 400ms, `power2.out` |
| 4.5 | Write `portfolio/data/about.ts` — full content | `⬜` | Bio, timeline, education, interests, goals |
| 4.6 | Write `portfolio/types/index.ts` — data interfaces | `⬜` | `AboutData`, `TimelineItem`, `EducationEntry` |
| 4.7 | Build `AboutPanel.tsx` | `⬜` | Bio, Timeline, Education, Interests, Goals sections |
| 4.8 | Build `HallOfOrigins.tsx` interior | `⬜` | Warm wood, arched windows, 4 alcoves, sunlight beams |
| 4.9 | Build `TimelineWall.tsx` — display | `⬜` | 3D timeline; spheres + line; opens AboutPanel → Timeline |
| 4.10 | Build `EducationBoard.tsx` — display | `⬜` | Glass display case; opens AboutPanel → Education |
| 4.11 | Build `PhotoWall.tsx` — display | `⬜` | Photo planes; opens AboutPanel → Bio |
| 4.12 | Build `GoalsDisplay.tsx` — display | `⬜` | Pedestal with glowing text; opens AboutPanel → Goals |
| 4.13 | Build `CameraFocus.ts` — focus utility | `⬜` | Focus on target; restore; GSAP tween |
| 4.14 | Lock player movement during panels | `⬜` | `movementEnabled` in controller |
| 4.15 | Build `ErrorFallback.tsx` — graceful error UI | `⬜` | "Something went wrong. Please refresh." |
| 4.16 | Build loading states for panels | `⬜` | Skeleton shimmer; no blank screens |
| 4.17 | Add `try/catch` around data reads | `⬜` | Data file corrupt → fallback message |
| 4.18 | Panel keyboard navigation | `⬜` | Tab cycles; Enter activates; Escape closes |
| 4.19 | Panel focus trap | `⬜` | Focus stays inside panel while open |
| 4.20 | Panel responsive test | `⬜` | 1366×768, 1920×1080, 2560×1440 |

### Completed

None.

### Blockers

| Blocker | From | Resolution |
|---------|------|------------|
| Sprint 3 must complete | Sprint 3 | Greybox buildings must exist before adding interiors/interactions |
| Hall of Origins greybox | Sprint 3 | Exterior must be built before interior |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Writing About content takes too long | Medium | Medium | AI draft in Day 1; polish in Day 9 buffer |
| Panel content overflows on small screens | Medium | Medium | `max-h-[80vh] overflow-y-auto`; test all resolutions |
| Camera focus conflicts with orbit | High | High | Disable orbit while panel open; restore state on close |
| Interior lighting bleeds outside | Medium | Medium | Point lights only inside; shadow planes at doorway |
| GSAP panel animation sluggish | Low | Low | Expose duration in constants; tune in minutes |

### Test Status

| Test | Status |
|------|--------|
| Approach interactable → prompt appears | `⬜` Not started |
| Press E → camera focuses → panel opens | `⬜` Not started |
| Panel shows real content from data | `⬜` Not started |
| Escape → panel closes → camera restores | `⬜` Not started |
| Hall of Origins interior feels warm | `⬜` Not started |
| 4 displays inside Hall of Origins | `⬜` Not started |
| No blank screens if data fails | `⬜` Not started |
| Player movement blocked during panel | `⬜` Not started |
| FPS ≥ 60 inside Hall of Origins | `⬜` Not started |

---

## Sprint 5: Skills & Projects

> **Theme:** Skills & Projects Shine  
> **Goal:** AI Research Lab + Innovation Center fully built. 5 skill terminals. 5 project booths. All content real. Data-driven.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **NOT STARTED**

### Planned Tasks

| # | Task | Status | Notes |
|---|------|--------|-------|
| 5.1 | Write `portfolio/data/skills.ts` — 5 labs | `⬜` | Python, Data Science, ML, AI Engineering, Infrastructure |
| 5.2 | Write `portfolio/data/projects.ts` — 5 projects | `⬜` | MindLog, ScaleIT, Resume Analyzer, AI Support, RAG |
| 5.3 | Build `SkillsPanel.tsx` | `⬜` | 5 labs; color-coded; tech stack badges; highlights |
| 5.4 | Build `ProjectPanel.tsx` | `⬜` | Hero, tech stack, description, features, images, GitHub CTA |
| 5.5 | Build `AIResearchLab.tsx` interior | `⬜` | Circular room; server racks; holographic core; blue LED |
| 5.6 | Build `TerminalDisplay.tsx` (×5) | `⬜` | Desk + monitor + keyboard; 72° intervals around core |
| 5.7 | Build `InnovationCenter.tsx` interior | `⬜` | Open plan; exposed brick; skylights; whiteboards; bean bags |
| 5.8 | Build `ProjectBooth.tsx` (×5) | `⬜` | Desk + laptop + unique 3D logo per project |
| 5.9 | Build `TechStackBadge.tsx` — reusable | `⬜` | Pill component; color accent |
| 5.10 | Build `ImageCarousel.tsx` — reusable | `⬜` | Grid or carousel; placeholder if no images |
| 5.11 | Add GitHub link buttons to ProjectPanel | `⬜` | Open in `_blank`; prominent CTA |
| 5.12 | AI Lab visual polish | `⬜` | LED blinking; hologram rotation; data particles |
| 5.13 | Innovation Center visual polish | `⬜` | Neon signs; 3D printer; clutter props |
| 5.14 | Extract reusable `SectionHeader.tsx` | `⬜` | Consistent section titles across all panels |
| 5.15 | Audit: all text in `portfolio/data/` | `⬜` | Zero hardcoded strings in 3D or UI components |

### Completed

None.

### Blockers

| Blocker | From | Resolution |
|---------|------|------------|
| Sprint 4 must complete | Sprint 4 | Panel system must be proven before building more panels |
| `SkillsPanel` and `ProjectPanel` need `BasePanel` | Sprint 4 | `BasePanel.tsx` must be stable and reusable |
| Content writing | External | Write all content in Sprint 5 Day 1–4; AI can draft |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Writing 5 projects + 5 skills content takes too long | High | High | AI drafts on Day 1 & 4; polish in buffer |
| Project images not available | Medium | Medium | Placeholder gradients with project name |
| AI Lab visual effects hurt performance | Medium | Medium | Use `<Instances>` for particles; limit LEDs |
| Innovation Center feels empty | Medium | Medium | Add clutter props (coffee cups, papers) |
| ProjectPanel with images too large | Low | Low | Lazy-load; thumbnails only |

### Test Status

| Test | Status |
|------|--------|
| AI Lab 5 terminals open SkillsPanel | `⬜` Not started |
| Innovation Center 5 booths open ProjectPanel | `⬜` Not started |
| SkillsPanel shows all 5 labs | `⬜` Not started |
| ProjectPanel shows all 5 projects | `⬜` Not started |
| GitHub links open correctly | `⬜` Not started |
| AI Lab feels high-tech | `⬜` Not started |
| Innovation Center feels creative | `⬜` Not started |
| All content data-driven | `⬜` Not started |

---

---

## Sprint 6: NPC Framework

> **Theme:** The Campus Comes Alive  
> **Goal:** A lightweight NPC system brings the campus to life. At least 5 autonomous NPCs walk, sit, study, talk, and wander around the campus without impacting player performance or 60 FPS.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **IN PROGRESS**

### Planned Tasks

#### NPC Manager

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.1 | Build `NPCManager.tsx` | `⬜` | Root component that renders all NPCs; reads config array; handles spawn/despawn |
| 6.2 | Define `NPCConfig` interface | `⬜` | `{ id, name, model, spawnPosition, schedule, behaviorProfile }` |
| 6.3 | Write `portfolio/data/npcs.ts` | `⬜` | 5+ NPC configs: student researcher, lab assistant, etc. |
| 6.4 | NPC spawn / despawn logic | `⬜` | Spawn near buildings; despawn if > 100m from player; no pop-in/pop-out |
| 6.5 | NPC count limiter | `⬜` | Max 8 active NPCs at once; closest to player prioritized |
| 6.6 | NPC `Instances` rendering | `⬜` | Use Drei `<Instances>` for identical NPC meshes; one draw call per variation |
| 6.7 | Simple NPC mesh (capsule / box) | `⬜` | Low-poly primitive; 3 color variations; no custom GLB for MVP |
| 6.8 | NPC name tags (optional) | `⬜` | Drei `<Text>` floating above; only for nearest 2 NPCs |

#### State Machine

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.9 | Build `NPCStateMachine.ts` | `⬜` | Pure logic; `currentState: 'idle' | 'walk' | 'sit' | 'study' | 'talk' | 'wander'` |
| 6.10 | State transitions with weights | `⬜` | Each NPC has behavior profile: `{ wander: 0.4, sit: 0.2, study: 0.2, walk: 0.15, talk: 0.05 }` |
| 6.11 | State duration timers | `⬜` | Min/max time per state; random within range; e.g., sit 10-30s |
| 6.12 | State entry/exit callbacks | `⬜` | `onEnterWalk`, `onExitSit`, etc.; plays animation triggers |
| 6.13 | Proximity-triggered state changes | `⬜` | If player within 5m → NPC may switch to `idle` or `talk` |
| 6.14 | Time-of-day schedule (stub) | `⬜` | NPCs have simple schedules: day = active, night = fewer; post-MVP: full day cycle |
| 6.15 | Emote bubbles (optional) | `⬜` | Small speech bubble above NPC when talking; "..." text; 3s duration |

#### Navigation

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.16 | Build `NPCNavigation.ts` | `⬜` | Simple waypoint follower; no A* pathfinding for MVP |
| 6.17 | NPC ground clamping | `⬜` | Y-position always on ground; raycast down or snap to ground y=0 |
| 6.18 | NPC-to-NPC collision avoidance | `⬜` | Simple repulsion force if two NPCs within 1m; no Rapier bodies for NPCs |
| 6.19 | NPC-to-player collision | `⬜` | NPC stops or paths around player; ghost through player as fallback |
| 6.20 | NPC rotation smoothing | `⬜` | `rotation.y` lerps toward movement direction; same pattern as player |
| 6.21 | NPC speed variation | `⬜` | Walk speed 1.0-1.5 m/s; wander speed 0.8-1.2 m/s; no sprint |

#### Waypoints

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.22 | Define `Waypoint` interface | `⬜` | `{ id, position: [x,y,z], type: 'path' | 'seat' | 'gather' | 'study' }` |
| 6.23 | Write `portfolio/data/waypoints.ts` | `⬜` | 20+ waypoints across campus: paths, benches, courtyard, building entrances |
| 6.24 | Waypoint graph (adjacency) | `⬜` | Each waypoint knows valid next waypoints; simple directed graph; no pathfinding cost |
| 6.25 | Seat waypoints with orientation | `⬜` | Benches and chairs have a facing direction; NPC sits facing correct way |
| 6.26 | Study waypoints near buildings | `⬜` | Near Hall of Origins, AI Lab; NPC "reads" at these spots |
| 6.27 | Gather waypoints (social clusters) | `⬜` | Courtyard center, Innovation Center café; 2-3 NPCs can cluster |
| 6.28 | Waypoint validation | `⬜` | All waypoints on ground (y=0); none inside building walls; test by walking to each |

#### Behaviors

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.29 | `Walk` behavior | `⬜` | Move toward next waypoint; stop at arrival; transition to next state |
| 6.30 | `Sit` behavior | `⬜` | Move to seat waypoint; lower y to sit height; idle bob animation; hold for duration |
| 6.31 | `Study` behavior | `⬜` | Move to study waypoint; face building/table; slight lean forward; hold for duration |
| 6.32 | `Talk` behavior | `⬜` | Requires 2+ NPCs at same gather waypoint; face each other; speech bubble; 5-15s |
| 6.33 | `Wander` behavior | `⬜` | Pick random nearby waypoint; slower speed; may pause mid-way; meandering feel |
| 6.34 | `Idle` behavior | `⬜` | Stand still; slight sway/bob; look around (subtle rotation); random duration |
| 6.35 | Behavior animation triggers | `⬜` | Map each behavior to a visual state: sit = lower capsule, study = lean, talk = face partner |
| 6.36 | Behavior profile per NPC | `⬜` | Scientist = more study; Social = more talk; Wanderer = more wander; etc. |

#### Testing

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.37 | Performance test: 5 NPCs | `⬜` | FPS ≥ 60 with 5 NPCs + player + all buildings |
| 6.38 | Performance test: 8 NPCs (max) | `⬜` | FPS ≥ 55 with 8 NPCs; acceptable minor drop |
| 6.39 | Performance test: NPCs off-screen | `⬜` | NPCs behind camera or distant: no processing waste; frustum culling |
| 6.40 | Behavior validation: all 5 behaviors observed | `⬜` | Watch each NPC for 2 minutes; verify every behavior triggers at least once |
| 6.41 | Collision test: NPCs don't walk through walls | `⬜` | Waypoints must be outside building colliders; validate all waypoint positions |
| 6.42 | Collision test: NPCs don't stack on each other | `⬜` | 2 NPCs at same waypoint: offset or repulsion; no z-fighting |
| 6.43 | Stress test: 20 NPCs spawned | `⬜` | For debugging only; measure FPS degradation; document limits |
| 6.44 | NPC despawn / respawn test | `⬜` | Walk 100m away; NPCs despawn. Walk back; NPCs respawn at valid positions |
| 6.45 | Memory test: 10-minute NPC session | `⬜` | No memory leaks; JS heap stable; no accumulating timers or tweens |
| 6.46 | Visual test: NPCs look like students | `⬜` | Color variations distinguish NPCs; not identical clones; readable as "people" |

### Completed

| # | Task | Commit | Date |
|---|------|--------|------|
| — | None yet — Sprint 6 just started | — | — |

### In Progress

| # | Task | Assigned | Notes |
|---|------|----------|-------|
| 6.1 | Build `NPCManager.tsx` | Solo dev | Root component; renders all NPCs from config |
| 6.9 | Build `NPCStateMachine.ts` | Solo dev | Pure logic; 6 states; transition weights |
| 6.22 | Define waypoints across campus | Solo dev | 20+ points; paths, seats, study, gather |

### Blockers

| Blocker | Blocks | Resolution Plan |
|---------|--------|-----------------|
| Sprint 5 must complete | Sprint 5 | All buildings + interiors must exist before NPCs can navigate to them |
| Waypoints need building positions | Sprint 3 | Building greybox positions must be locked before placing waypoints |
| Performance budget | — | Must maintain 60 FPS; if NPCs drop FPS, reduce count or simplify meshes |

### Dependencies

| Dependency | Satisfied By | Notes |
|------------|--------------|-------|
| Campus greybox complete | Sprint 3 | NPCs need valid positions; can't walk through buildings |
| Building interiors complete | Sprint 4-5 | Study waypoints need interior entry points |
| Performance system | Sprint 2 | `dpr` cap, `frustumCulled`, `Instances` pattern ready |
| Error boundary | Sprint 2 | Safe to add new NPC system without crashing canvas |
| Ground collision | Sprint 2 | NPCs need ground reference for y-clamping |
| Camera collision | Sprint 2 | Camera avoids NPCs (or ghosts through) |
| `useFrame` patterns | Sprint 2 | NPC updates follow same `useFrame` + `getState()` pattern as player/camera |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| NPCs cause FPS drop below 60 | High | High | Use `<Instances>`; limit to 8 NPCs; simple meshes; no physics bodies |
| NPCs walk through walls | Medium | High | Validate all waypoints outside building colliders; add simple bounds check |
| NPCs cluster and stack | Medium | Medium | Repulsion force; waypoint offset; max 2 NPCs per waypoint |
| NPC state machine too complex | Medium | Medium | Start with 3 states (idle, walk, wander); add sit/study/talk later |
| NPC navigation looks robotic | Medium | Medium | Speed variation; pause mid-way; slight rotation jitter; meandering paths |
| Waypoint graph is too rigid | Low | Low | Add "random nearby point" fallback; don't require exact waypoint matching |
| NPC system delays MVP | Medium | High | If NPCs take > 2 weeks, cut to 3 NPCs with 3 behaviors (walk, idle, wander) |

### Acceptance Criteria

- [ ] **AC-6.1** At least 5 NPCs are active on campus simultaneously.
- [ ] **AC-6.2** Each NPC can perform the `Walk` behavior: moves smoothly between waypoints, rotates toward destination, stops at arrival.
- [ ] **AC-6.3** Each NPC can perform the `Sit` behavior: moves to a seat waypoint, lowers to sit height, remains seated for 10-30 seconds, then stands and transitions.
- [ ] **AC-6.4** Each NPC can perform the `Study` behavior: moves to a study waypoint near a building, faces the building/table, leans slightly forward, remains for 15-45 seconds.
- [ ] **AC-6.5** Each NPC can perform the `Talk` behavior: when 2+ NPCs are at a gather waypoint, they face each other, show speech bubble "...", and converse for 5-15 seconds.
- [ ] **AC-6.6** Each NPC can perform the `Wander` behavior: picks random nearby waypoints, moves at slower speed, may pause mid-way, creates a meandering path.
- [ ] **AC-6.7** All 5 behaviors are observed within a 3-minute observation period of any single NPC.
- [ ] **AC-6.8** FPS remains ≥ 60 with 5 NPCs + player + all 5 buildings visible.
- [ ] **AC-6.9** FPS remains ≥ 55 with 8 NPCs (max limit) under the same conditions.
- [ ] **AC-6.10** NPCs do not walk through building walls or props. Waypoints are validated to be outside colliders.
- [ ] **AC-6.11** NPCs do not stack on top of each other. Two NPCs at the same waypoint are offset by ≥ 0.5m.
- [ ] **AC-6.12** NPCs despawn when > 100m from player and respawn when player returns. No visual pop-in.
- [ ] **AC-6.13** NPCs use `<Instances>` for rendering. Identical mesh variations draw in one call.
- [ ] **AC-6.14** NPCs have visual variation (3+ color schemes) so they don't look like identical clones.
- [ ] **AC-6.15** NPCs have behavior profiles (scientist, social, wanderer) so different NPCs prefer different behaviors.
- [ ] **AC-6.16** No console errors during NPC operation. Memory stable over 10-minute session.
- [ ] **AC-6.17** TypeScript `strict` passes with zero errors after NPC additions.
- [ ] **AC-6.18** NPC system is encapsulated: `NPCManager` owns all NPC logic; no NPC code in player, camera, or UI components.

### Testing Checklist

#### Walk Behavior

- [ ] **T-6.1** Observe NPC for 1 minute. It walks between at least 2 waypoints. Movement is smooth, not teleporting.
- [ ] **T-6.2** NPC rotates toward destination. Rotation is gradual, not instant snap.
- [ ] **T-6.3** NPC arrives at waypoint and stops. No overshoot. No jitter at destination.
- [ ] **T-6.4** NPC walk speed is 1.0-1.5 m/s. Consistent with human walking pace.
- [ ] **T-6.5** NPC walks along paths, not through buildings. All waypoints on valid ground.

#### Sit Behavior

- [ ] **T-6.6** NPC moves to bench/seat waypoint. Sits down (lowers y position). Remains seated.
- [ ] **T-6.7** NPC sits for 10-30 seconds. Timer is random per instance.
- [ ] **T-6.8** NPC stands up smoothly after sitting. Y position returns to standing height.
- [ ] **T-6.9** NPC faces correct direction while sitting (bench orientation).
- [ ] **T-6.10** NPC does not sit inside a building wall or tree. Seat waypoint is clear.

#### Study Behavior

- [ ] **T-6.11** NPC moves to study waypoint near building. Stands or sits near entrance/table.
- [ ] **T-6.12** NPC leans slightly forward while studying. Visual cue of concentration.
- [ ] **T-6.13** NPC remains at study waypoint for 15-45 seconds. Random duration.
- [ ] **T-6.14** NPC transitions from study to walk or idle. No abrupt state jump.
- [ ] **T-6.15** Study waypoints are placed near building entrances or courtyard tables.

#### Talk Behavior

- [ ] **T-6.16** 2 NPCs arrive at same gather waypoint. They face each other.
- [ ] **T-6.17** Speech bubble "..." appears above one NPC. Visible for 3-5 seconds.
- [ ] **T-6.18** Both NPCs remain at gather waypoint for 5-15 seconds. Neither wanders away mid-conversation.
- [ ] **T-6.19** After talk, NPCs separate to different waypoints. No permanent clustering.
- [ ] **T-6.20** If player approaches talking NPCs, they may switch to idle or acknowledge player.

#### Wander Behavior

- [ ] **T-6.21** NPC picks random nearby waypoint. Not always the nearest; some randomness.
- [ ] **T-6.22** NPC wanders at slower speed (0.8-1.2 m/s). Meandering feel.
- [ ] **T-6.23** NPC may pause mid-way during wander. Brief idle stop before continuing.
- [ ] **T-6.24** NPC wander path covers at least 3 different waypoints in 2 minutes.
- [ ] **T-6.25** Wander behavior does not look like direct walk. Slight direction changes, curves.

#### Performance

- [ ] **T-6.26** Chrome DevTools FPS shows 60 ± 2 with 5 NPCs + player + all buildings.
- [ ] **T-6.27** `renderer.info.calls` does not increase by > 5 per NPC (Instances working).
- [ ] **T-6.28** Memory usage stable over 10-minute session with 5 NPCs. No heap growth > 10MB.
- [ ] **T-6.29** No frame drops when NPCs transition states. State changes are instantaneous.
- [ ] **T-6.30** NPCs behind camera or off-screen do not waste CPU (despawn or freeze update).
- [ ] **T-6.31** 8 NPCs active → FPS ≥ 55. Acceptable minor degradation.
- [ ] **T-6.32** 20 NPCs (stress test) → documented FPS for future reference. Not MVP target.

#### Collision & Spacing

- [ ] **T-6.33** NPCs never walk through building walls. All waypoints outside colliders.
- [ ] **T-6.34** 2 NPCs at same waypoint: offset by ≥ 0.5m. No exact overlap.
- [ ] **T-6.35** NPCs do not walk through player. They path around or stop.
- [ ] **T-6.36** NPCs do not walk through trees or benches. Waypoints avoid props.
- [ ] **T-6.37** NPC spawn positions are valid. Not inside walls or floating.

#### Code Quality

- [ ] **T-6.38** `npx tsc --noEmit` passes with zero errors after NPC additions.
- [ ] **T-6.39** `npm run build` succeeds with zero errors.
- [ ] **T-6.40** No `any` types in NPC code.
- [ ] **T-6.41** No `console.log` in NPC production code.
- [ ] **T-6.42** NPC system is single-responsibility: `NPCManager` owns all NPC logic.
- [ ] **T-6.43** No NPC code in `PlayerController`, `CameraRig`, or UI components.
- [ ] **T-6.44** `useFrame` callbacks are lightweight: no heavy computation per frame.
- [ ] **T-6.45** All timers and intervals are cleaned up on component unmount.

---

## Sprint 7: Vision, Audio & Polish

> **Theme:** The Climax & The Soul  
> **Goal:** Founder Institute + Achievement Center built. Audio system (3 layers). 15 easter eggs. Contact CTA. Performance optimization. Deployment.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **NOT STARTED**

### Planned Tasks

| # | Task | Status | Notes |
|---|------|--------|-------|
| 6.1 | Write `portfolio/data/vision.ts` | `⬜` | Roadmap, Startup Studio, Vision Board, Innovation Wall, contact |
| 6.2 | Write `portfolio/data/achievements.ts` | `⬜` | 5+ achievements: certifications, awards, competitions |
| 6.3 | Build `VisionPanel.tsx` | `⬜` | Roadmap, Startup Studio, Vision Board, Innovation Wall, Contact CTA |
| 6.4 | Build `AchievementPanel.tsx` | `⬜` | Gallery cards; filter by type; impact statements |
| 6.5 | Build `FounderInstitute.tsx` interior | `⬜` | Penthouse; glass walls; executive desk; globe; contact terminal |
| 6.6 | Build `AchievementCenter.tsx` interior | `⬜` | Gallery hall; white walls; pedestals; spotlights; monument |
| 6.7 | Build `ContactTerminal.tsx` | `⬜` | Holographic interface on desk; opens VisionPanel → Contact |
| 6.8 | Build `ResumeDownloadButton.tsx` | `⬜` | Premium CTA; downloads PDF |
| 6.9 | Build `AudioSystem.tsx` — 3 layers | `⬜` | Ambient (birds, wind); Interaction (footsteps, UI); Music (optional) |
| 6.10 | Build `AudioSettings.tsx` | `⬜` | Volume sliders; mute; music toggle; persists to localStorage |
| 6.11 | Add 15 easter eggs | `⬜` | Hidden across campus; `EasterEgg.tsx` component; tracker |
| 6.12 | Add environmental props | `⬜` | Benches, street lamps, signs, coffee cups, fallen leaves |
| 6.13 | Performance optimization | `⬜` | Instancing, LOD, texture compression, frustum culling audit |
| 6.14 | Loading screen v2 (cinematic) | `⬜` | Real progress via `useProgress`; campus preview; seamless transition |
| 6.15 | UI polish pass | `⬜` | Consistent spacing, fonts, shadows, hover states across all panels |
| 6.16 | Accessibility pass | `⬜` | Keyboard nav, focus states, aria-labels, reduced motion |
| 6.17 | Responsive pass | `⬜` | 1366×768, 1920×1080, 2560×1440 |
| 6.18 | `next.config.js` for Vercel | `⬜` | `output: 'export'`; `images: { unoptimized: true }` |
| 6.19 | Deploy to Vercel production | `⬜` | Smoke test; < 5s load; all routes work |
| 6.20 | Final testing & sign-off | `⬜` | Run QA-TEST-PLAN.md; document results; tag `v1.0.0-mvp` |

### Completed

None.

### Blockers

| Blocker | From | Resolution |
|---------|------|------------|
| Sprint 5 must complete | Sprint 5 | All content buildings must be built before polish |
| Resume PDF must be ready | External | Place resume in `public/` or link to external URL |
| Contact email confirmed | External | Verify email; LinkedIn profile; GitHub repos |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Audio files increase bundle size | High | Medium | Short loops; MP3 compression; lazy-load |
| Easter egg implementation takes too long | Medium | Medium | Reusable `EasterEgg` component; simple ones first |
| Contact CTA not ready | Medium | Medium | Placeholder mailto + "Coming Soon" badge |
| Performance optimization breaks visuals | High | High | Branch before optimizing; test each change |
| Vercel deployment fails (R3F SSR) | High | High | `'use client'` everywhere; disable SSR for canvas; test `next build` locally |
| Final testing reveals showstopper | High | High | Keep buffer days; cut feature before delaying MVP |

### Test Status

| Test | Status |
|------|--------|
| Founder Institute contact CTA works | `⬜` Not started |
| Achievement Center gallery works | `⬜` Not started |
| Audio system 3 layers functional | `⬜` Not started |
| 15 easter eggs discoverable | `⬜` Not started |
| FPS ≥ 60 on integrated graphics | `⬜` Not started |
| Draw calls < 300 | `⬜` Not started |
| Load time < 5 seconds | `⬜` Not started |
| No console errors | `⬜` Not started |
| Keyboard navigation works | `⬜` Not started |
| Reduced motion respected | `⬜` Not started |
| Vercel deployment live | `⬜` Not started |
| Playtester says: "I explored a campus and discovered who Subash is" | `⬜` Not started |

---

## Sprint 8: Playable Demo v0.1

> **Theme:** Discovery  
> **Goal:** A visitor can explore the campus and discover real portfolio content through interaction. The campus is complete enough for a first public playable demo.  
> **Duration:** 2 weeks (part-time)  
> **Status:** **NOT STARTED**

### Planned Tasks

#### Portfolio Content Framework

| # | Task | Status | Notes |
|---|------|--------|-------|
| 8.1 | Build `portfolio/data/` directory structure | `⬜` | `about.ts`, `skills.ts`, `projects.ts`, `achievements.ts`, `vision.ts` |
| 8.2 | Define `PortfolioData` interface | `⬜` | Unified type for all panel data; discriminated union per panel type |
| 8.3 | Build `PortfolioDataProvider.tsx` | `⬜` | React context; lazy-loads data per building; caches in memory |
| 8.4 | Build `usePortfolioData()` hook | `⬜` | Returns data by panel type; handles loading/error states |
| 8.5 | Add data validation layer | `⬜` | Zod schema or runtime checks; fails gracefully with fallback text |
| 8.6 | Add content hot-reload (dev only) | `⬜` | HMR updates data files without full page refresh |
| 8.7 | Document content authoring guide | `⬜` | How to add/edit content without touching code |

#### About Panel + Hall of Origins

| # | Task | Status | Notes |
|---|------|--------|-------|
| 8.8 | Write `portfolio/data/about.ts` — full content | `⬜` | Bio, Timeline, Education, Interests, Goals; real, emotional, not resume-dump |
| 8.9 | Build `AboutPanel.tsx` | `⬜` | Bio (hero), Timeline (vertical line), Education (cards), Interests (tags), Goals (list) |
| 8.10 | Style AboutPanel — warm, personal, museum-like | `⬜` | Glassmorphism; scrollable; warm color accent; no harsh shadows |
| 8.11 | Build `HallOfOrigins.tsx` interior v1 | `⬜` | Warm wood, arched windows, 4 alcoves, sunlight beams, dust particles |
| 8.12 | Build `TimelineWall.tsx` — 3D display | `⬜` | Spheres + line on wall; opens AboutPanel → Timeline section |
| 8.13 | Build `EducationBoard.tsx` — 3D display | `⬜` | Glass case; opens AboutPanel → Education section |
| 8.14 | Build `PhotoWall.tsx` — 3D display | `⬜` | Photo planes; opens AboutPanel → Bio section |
| 8.15 | Build `GoalsDisplay.tsx` — 3D display | `⬜` | Pedestal with glowing text; opens AboutPanel → Goals section |
| 8.16 | Wire 4 displays to `InteractionSystem` | `⬜` | Each is an `Interactable`; prompts "[E] Interact"; opens correct panel section |
| 8.17 | Add camera focus on interact | `⬜` | GSAP tween camera closer to display; restore on panel close |
| 8.18 | Lock player movement during panel | `⬜` | `movementEnabled = false` while any panel is open |

#### Skills Panel

| # | Task | Status | Notes |
|---|------|--------|-------|
| 8.19 | Write `portfolio/data/skills.ts` — 5 labs | `⬜` | Python, Data Science, ML, AI Engineering, Infrastructure; real tech stacks |
| 8.20 | Build `SkillsPanel.tsx` | `⬜` | 5 tabs; color-coded per lab; tech stack badges; highlights |
| 8.21 | Build `TechStackBadge.tsx` — reusable | `⬜` | Pill component; color accent per technology |
| 8.22 | Style SkillsPanel — high-tech, clinical | `⬜` | Cool blue accent; cyan underlines; dark background; not warm like About |
| 8.23 | Build first `TerminalDisplay.tsx` | `⬜` | Single terminal prototype; desk + monitor + emissive screen; opens SkillsPanel |
| 8.24 | Place terminal in AI Lab exterior | `⬜` | Temporary placement; full interior comes later |
| 8.25 | Wire terminal to `InteractionSystem` | `⬜` | Prompt, E-key, panel open flow |

#### QA & Testing

| # | Task | Status | Notes |
|---|------|--------|-------|
| 8.26 | Run QA-TEST-PLAN.md regression checklist | `⬜` | All critical tests from Phases 1–3 |
| 8.27 | End-to-end playtest: spawn → Hall of Origins → read all 4 displays | `⬜` | Verify content is readable, accurate, emotional |
| 8.28 | End-to-end playtest: spawn → AI Lab → interact with terminal | `⬜` | Verify SkillsPanel opens; content readable |
| 8.29 | Content accuracy audit | `⬜` | No placeholder text; all content is real; no "lorem ipsum" |
| 8.30 | Data-driven architecture audit | `⬜` | Changing `about.ts` updates panel without code changes |
| 8.31 | Panel responsive test | `⬜` | 1366×768, 1920×1080, 2560×1440; no overflow, no clipping |
| 8.32 | Panel accessibility test | `⬜` | Keyboard nav (Tab, Escape); focus trap; aria labels |
| 8.33 | Error handling test | `⬜` | Corrupt data file → graceful fallback; no blank screen |
| 8.34 | Performance test with panels | `⬜` | FPS ≥ 60 while panel is open; no memory leak |
| 8.35 | Invite 3 external playtesters | `⬜` | Friends/colleagues; observe; gather feedback |
| 8.36 | Document playtester feedback | `⬜` | What worked, what confused, what they learned about Subash |

#### Deployment

| # | Task | Status | Notes |
|---|------|--------|-------|
| 8.37 | Build `next.config.js` for static export | `⬜` | `output: 'export'`; `images: { unoptimized: true }` |
| 8.38 | Verify `npm run build` succeeds | `⬜` | Zero errors; zero warnings |
| 8.39 | Deploy to Vercel preview | `⬜` | Smoke test; < 5s load; all routes work |
| 8.40 | Share preview link with playtesters | `⬜` | Collect feedback via form or chat |
| 8.41 | Tag release `v0.1-demo` | `⬜` | Git tag; GitHub release notes |
| 8.42 | Write `CHANGELOG-v0.1.md` | `⬜` | What's in v0.1; what's not yet; known issues |

### Completed

| # | Task | Commit | Date |
|---|------|--------|------|
| — | None yet — Sprint 8 not started | — | — |

### In Progress

| # | Task | Assigned | Notes |
|---|------|----------|-------|
| 8.1 | Build `portfolio/data/` directory structure | Solo dev | Foundation for all content |
| 8.8 | Write `portfolio/data/about.ts` | Solo dev | Content is the bottleneck; start immediately |
| 8.19 | Write `portfolio/data/skills.ts` | Solo dev | AI can draft; human must verify accuracy |

### Blockers

| Blocker | From | Resolution |
|---------|------|------------|
| Sprint 7 must complete | Sprint 7 | Polish, audio, and NPCs must be done before v0.1 demo |
| Hall of Origins greybox | Sprint 3 | Exterior must be built before interior displays |
| Interaction system | Sprint 2 | Must be wired and functional; BUG-005 fixed |
| Panel system | Sprint 4 | `BasePanel.tsx` must exist and be reusable |
| Real portfolio content ready | External | Subash must provide bio, timeline, education, goals, skills |

### Dependencies

| Dependency | Satisfied By | Notes |
|------------|--------------|-------|
| Campus greybox | Sprint 3 | Buildings exist; player can walk to them |
| Hall of Origins greybox | Sprint 3 | Interior space defined; 4 alcoves ready |
| AI Lab greybox | Sprint 3 | Exterior exists; terminal can be placed temporarily |
| Interaction system | Sprint 2 | Approach → prompt → E → panel flow works |
| Panel system | Sprint 4 | `BasePanel.tsx` reusable; GSAP transitions work |
| Camera focus | Sprint 3 | CameraFocus utility exists; can tween to displays |
| Data-driven architecture | Sprint 2 | `portfolio/data/` folder exists; types defined |
| Zustand store | Sprint 2 | Player lock, panel state, loading state all functional |
| Error boundary | Sprint 2 | Safe to load content that might fail |
| Performance budget | Sprint 2 | `dpr` cap, `frustumCulled`, `Instances` ready |
| World bounds + respawn | Sprint 2 | Player cannot break out of world; safe exploration |

### Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Writing real portfolio content takes too long | High | High | AI drafts day 1; Subash reviews day 2; iterate |
| Panel content feels like a resume dump | Medium | High | WORLD-BIBLE.md rule: emotional storytelling, not bullet points |
| Hall of Origins interior too complex for v0.1 | Medium | Medium | v0.1 = simple interior + 4 displays; full polish in v1.0 |
| Skills content outdated quickly | Medium | Low | Data-driven → update `skills.ts` without code changes |
| Playtesters say "I viewed a website, not a campus" | Medium | High | North Star test: quote must match CLAUDE.md definition |
| Deployment breaks on static export | Medium | High | Test `next build` locally first; fix SSR issues before Vercel |
| v0.1 scope creep | High | High | Cut: only About + Skills; defer Projects, Vision, Achievements to v1.0 |

### Acceptance Criteria

- [ ] **AC-8.1** A visitor can spawn at the Main Entrance, walk to the Hall of Origins, and enter the building.
- [ ] **AC-8.2** Inside Hall of Origins, 4 interactive displays are visible and clearly distinguishable.
- [ ] **AC-8.3** Approaching any display shows "[E] Interact" prompt. Pressing E opens the AboutPanel.
- [ ] **AC-8.4** AboutPanel contains real content: Bio, Timeline, Education, Interests, Goals. No placeholder text.
- [ ] **AC-8.5** The content in AboutPanel tells a personal, emotional story. It does not read like a resume.
- [ ] **AC-8.6** A visitor can walk to the AI Lab and interact with at least one terminal.
- [ ] **AC-8.7** The terminal opens SkillsPanel with real skill data. All 5 labs visible with tech stacks.
- [ ] **AC-8.8** All content is data-driven. Editing `about.ts` or `skills.ts` updates panels without code changes.
- [ ] **AC-8.9** Panels are visually distinct: AboutPanel warm, SkillsPanel cool. Consistent glassmorphism base.
- [ ] **AC-8.10** Panels are scrollable, readable, and responsive at 1366×768 and 1920×1080.
- [ ] **AC-8.11** Escape closes any panel. Camera restores. Player regains movement.
- [ ] **AC-8.12** No blank screens if data fails. Graceful fallback UI shown.
- [ ] **AC-8.13** FPS ≥ 60 while exploring and interacting. No frame drops on panel open/close.
- [ ] **AC-8.14** No console errors during full playthrough.
- [ ] **AC-8.15** TypeScript `strict` passes with zero errors.
- [ ] **AC-8.16** A playtester can answer: "What is Subash's background?" and "What are Subash's skills?" after exploring.
- [ ] **AC-8.17** The demo is deployed to Vercel with a shareable URL.
- [ ] **AC-8.18** The demo is tagged `v0.1-demo` in Git.

### Testing Checklist

#### Discovery Flow

- [ ] **T-8.1** Spawn at gate. Walk straight to Hall of Origins. Time: < 15 seconds. Path clear.
- [ ] **T-8.2** Enter Hall of Origins. Interior visible: warm wood, 4 displays, lighting.
- [ ] **T-8.3** Approach Timeline Wall. "[E] Interact — Timeline Wall" prompt appears.
- [ ] **T-8.4** Press E. Camera focuses. AboutPanel opens. Timeline section visible.
- [ ] **T-8.5** Read Timeline content. Events are real, dated, described.
- [ ] **T-8.6** Scroll to Education section. Read all cards. Content real.
- [ ] **T-8.7** Scroll to Bio section. Read paragraph. Tone: personal, warm, emotional.
- [ ] **T-8.8** Scroll to Goals section. List is inspiring, not boastful.
- [ ] **T-8.9** Press Escape. Panel closes. Camera restores. Player moves again.
- [ ] **T-8.10** Interact with all 4 displays in Hall of Origins. Each opens correct section.
- [ ] **T-8.11** Walk to AI Lab. Approach terminal. "[E] Interact — Python Terminal" prompt.
- [ ] **T-8.12** Press E. SkillsPanel opens. 5 tabs visible. Tech stacks readable.
- [ ] **T-8.13** Click through all 5 skill tabs. Content real. No placeholder text.
- [ ] **T-8.14** Close SkillsPanel. Walk back to courtyard. No state corruption.

#### Content Quality

- [ ] **T-8.15** All text in AboutPanel is real. No "lorem ipsum", no "coming soon", no generic filler.
- [ ] **T-8.16** All text in SkillsPanel is real. Technologies listed are actual tools Subash uses.
- [ ] **T-8.17** Content accuracy: dates, names, institutions are factually correct.
- [ ] **T-8.18** Emotional tone: AboutPanel reads like a story, not a resume.
- [ ] **T-8.19** Data-driven test: Edit `about.ts` → refresh page → AboutPanel updates.
- [ ] **T-8.20** Data-driven test: Edit `skills.ts` → refresh page → SkillsPanel updates.

#### Panel Quality

- [ ] **T-8.21** AboutPanel glassmorphism: `bg-white/10 backdrop-blur-xl`, rounded corners, soft shadow.
- [ ] **T-8.22** SkillsPanel glassmorphism: same base, but cool blue accent (not warm).
- [ ] **T-8.23** Both panels scrollable. Custom thin scrollbar. No content cut off at bottom.
- [ ] **T-8.24** Both panels readable at 1366×768. Text not too small. No overflow.
- [ ] **T-8.25** Both panels readable at 1920×1080. Centered. Not stretched.
- [ ] **T-8.26** GSAP entry animation: smooth scale + opacity. Duration ~400ms. No snap.
- [ ] **T-8.27** GSAP exit animation: smooth fade. Duration ~300ms. No abrupt close.
- [ ] **T-8.28** Close button (X) visible top-right. Hover state visible. Click works.
- [ ] **T-8.29** Escape key closes any panel from any state. No exceptions.
- [ ] **T-8.30** Click overlay (outside panel) closes panel. Camera restores.

#### Error Handling

- [ ] **T-8.31** Corrupt `about.ts` (syntax error) → fallback UI shows. No crash. No blank screen.
- [ ] **T-8.32** Missing `skills.ts` → fallback UI shows. "Content being updated." message.
- [ ] **T-8.33** Empty data array → panel shows empty state. Not blank. "No items yet." message.
- [ ] **T-8.34** React error in panel → ErrorBoundary catches. Shows ErrorFallback.

#### Performance

- [ ] **T-8.35** Chrome DevTools FPS: 60 ± 2 while standing in Hall of Origins.
- [ ] **T-8.36** Chrome DevTools FPS: 60 ± 2 while AboutPanel is open.
- [ ] **T-8.37** Chrome DevTools FPS: 60 ± 2 while SkillsPanel is open.
- [ ] **T-8.38** `renderer.info.calls` < 200 during Hall of Origins exploration.
- [ ] **T-8.39** No memory leak over 5-minute session with repeated panel open/close.
- [ ] **T-8.40** `npm run build` succeeds with zero errors.
- [ ] **T-8.41** `npx tsc --noEmit` passes with zero errors.
- [ ] **T-8.42** No `any` types in new panel code.
- [ ] **T-8.43** No `console.log` in production panel code.

#### Playtester Feedback

- [ ] **T-8.44** 3 playtesters complete the experience without assistance.
- [ ] **T-8.45** Playtester 1 can describe Subash's background after exploring.
- [ ] **T-8.46** Playtester 2 can describe Subash's skills after exploring.
- [ ] **T-8.47** Playtester 3 says: "I explored a campus and discovered who Subash is." (North Star)
- [ ] **T-8.48** No playtester says: "I viewed a portfolio website." (Anti-pattern)
- [ ] **T-8.49** All playtesters understand the controls within 10 seconds of spawn.
- [ ] **T-8.50** All playtesters find the Hall of Origins without a map or guide.

#### Deployment

- [ ] **T-8.51** Vercel preview loads in < 5 seconds.
- [ ] **T-8.52** All panels render correctly on deployed URL (not just localhost).
- [ ] **T-8.53** No 404s on refresh. Static export handles all routes.
- [ ] **T-8.54** Shareable URL works on a second device (phone or friend's laptop).
- [ ] **T-8.55** Git tag `v0.1-demo` exists. Release notes list features and known issues.

---

## Cross-Sprint Dependency Map

```
Sprint 1 (Foundation)
    ├──> Sprint 2 (Player / Camera / Physics / Safety Systems)
    │       ├── BUG-001 fixed → movement testing possible
    │       ├── BUG-005 fixed → interaction loop possible
    │       ├── Camera collision → no wall clipping
    │       ├── Player acceleration → game-like feel
    │       ├── WorldBounds → player cannot leave campus (no invisible walls)
    │       ├── KillPlane + RespawnManager → safe fallback on fall/edge-exit
    │       └──> Sprint 3 (Campus Graybox)
    │               ├── All buildings visible from courtyard
    │               ├── Paths connect gate → courtyard → all buildings
    │               ├── Collision on all exteriors
    │               ├── Signs + wayfinding guide player
    │               ├── Props make campus feel lived-in
    │               └──> Sprint 4 (Interactions & Hall of Origins)
    │                       ├── Greybox exterior exists → interior can be built
    │                       ├── PanelSystem proven
    │                       ├── BasePanel reusable
    │                       ├── About content written
    │                       └──> Sprint 5 (Skills & Projects)
    │                               ├── AI Lab interior + 5 terminals
    │                               ├── Innovation Center + 5 booths
    │                               ├── Skills & Projects data written
    │                               └──> Sprint 6 (NPC Framework)
    │                                       ├── All buildings + interiors exist → waypoints valid
    │                                       ├── Campus feels lived-in with people
    │                                       ├── NPCs use <Instances> for performance
    │                                       ├── Waypoints validated outside colliders
    │                                       └──> Sprint 7 (Vision, Audio & Polish)
    │                                               ├── Founder Institute + Achievement Center interiors
    │                                               ├── Audio system + 15 easter eggs
    │                                               ├── Performance optimization
    │                                               └──> Sprint 8 (Playable Demo v0.1)
    │                                                       ├── Portfolio Content Framework
    │                                                       ├── About Panel + Hall of Origins
    │                                                       ├── Skills Panel + first content
    │                                                       ├── QA: visitor discovers real portfolio content
    │                                                       └── Vercel deployment + v0.1 tag
```

---

## Daily Rhythm (Solo Dev + AI Agents)

| Time | Activity |
|------|----------|
| **30 min** | Review yesterday's AI-generated code; run regression checklist; merge |
| **60 min** | Write specs / prompts for AI agents (bounded, single-responsibility tasks) |
| **90 min** | Review AI output; integrate; fix TypeScript errors; test |
| **30 min** | Commit; push; update this tracker; document blockers for tomorrow |

---

## How to Update This Tracker

1. **After each commit:** Mark the task as `✅` and add commit hash.
2. **Daily:** Check `In Progress` tasks. Move to `Completed` when done.
3. **When blocked:** Add blocker to current sprint. Tag with `🚫`.
4. **End of sprint:** Fill `Test Status` table. Run QA-TEST-PLAN.md regression checklist.
5. **Start of new sprint:** Review blockers from previous sprint. Carry forward unresolved items.

---

*Last updated: 2025-06-25 | Sprint 6 in progress | Sprint 8 added: Playable Demo v0.1. 8 sprints total.*
