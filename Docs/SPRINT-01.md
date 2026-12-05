# Sprint 01 — Foundation & Scene

> **Duration:** 2 Weeks (Part-Time)  
> **Theme:** "The World Exists"  
> **Goal:** A working Next.js + R3F project with a ground plane, a sky, a main gate, and a player capsule that moves with WASD.

---

## Goals

1. Initialize production-grade Next.js 15 project with the full 3D stack.
2. Render a basic 3D scene with lighting, ground, and fog.
3. Build a placeholder Main Entrance (arch + sign).
4. Build a placeholder Central Courtyard (fountain base, paths).
5. Implement a basic player capsule with WASD movement and collision.
6. Implement a basic third-person camera that follows the player.
7. Establish folder structure, linting, and TypeScript strict mode.
8. Lock asset loading pipeline (GLB, textures, audio).

---

## Deliverables

| ID | Deliverable | Acceptance Criteria |
|----|-------------|---------------------|
| D1 | `package.json` with all dependencies locked | `npm run dev` starts cleanly; zero TypeScript errors |
| D2 | `src/app/page.tsx` renders `<Canvas>` with R3F | Canvas fills viewport; no scrollbars |
| D3 | `src/world/campus/Ground.tsx` | Ground plane at y=0; receives shadows; subtle grid texture or color |
| D4 | `src/world/campus/Lighting.tsx` | Directional sun + ambient + hemisphere; warm tone; shadows enabled |
| D5 | `src/world/campus/Environment.tsx` | Sky color #87CEEB; fog; no visible world edge |
| D6 | `src/world/buildings/MainEntrance.tsx` | Arch structure (primitive boxes); "Subash University" sign; spawn marker |
| D7 | `src/world/buildings/CentralCourtyard.tsx` | Fountain base (cylinder); 4+ tree placeholders; path planes |
| D8 | `src/game/player/Player.tsx` | Capsule mesh; responds to WASD; moves on XZ plane; no flying |
| D9 | `src/game/camera/CameraController.tsx` | Camera follows player at offset (0, 2.5, 6); no orbit yet |
| D10 | `src/ui/overlays/LoadingScreen.tsx` | Full-screen overlay; dismisses when scene ready |
| D11 | `src/store/useGameStore.ts` | Zustand store scaffolded with playerPosition, isLoading, settings |
| D12 | `src/lib/utils.ts` | Helper utilities (lerp, clamp, etc.) |

---

## Dependencies

- Node.js 20+ installed locally
- Vercel CLI (optional, for preview)
- AI agent environment configured for Next.js 15 + R3F
- No previous sprints required (this is Sprint 01)

---

## Daily Tasks

### Day 1 — Project Scaffold
- [ ] `npx create-next-app@latest` with TypeScript, Tailwind, App Router
- [ ] Install: `@react-three/fiber @react-three/drei three @types/three zustand gsap @react-three/rapier`
- [ ] Install dev deps: `leva` (debug only), `typescript @types/react`
- [ ] Configure `tsconfig.json` strict mode, `next.config.js` for static export / Vercel
- [ ] Set up `.gitignore`, `README.md`, `CLAUDE.md` symlinked to root
- [ ] Create full folder structure (`src/game`, `src/world`, `src/ui`, `src/portfolio`, `src/store`, `src/lib`, `assets/models`, `assets/textures`, `assets/audio`)
- [ ] Commit: `feat: project scaffold`

### Day 2 — Canvas & Scene Basics
- [ ] Build `src/app/page.tsx`: `<Canvas>` with `dpr={[1, 2]}`, `gl={{ antialias: true }}`
- [ ] Build `src/world/campus/Ground.tsx`: large plane (200x200), shadow-receiving, `#4a6741` (grass)
- [ ] Build `src/world/campus/Lighting.tsx`: `<ambientLight intensity={0.4} />`, `<directionalLight>` at (10, 20, 10) with shadows, warm color `#ffdfba`
- [ ] Build `src/world/campus/Environment.tsx`: `<color attach="background" args={['#87CEEB']} />`, `<fog attach="fog" args={['#87CEEB', 30, 90]} />`
- [ ] Verify: open browser, see ground + sky, no console errors
- [ ] Commit: `feat: basic scene with lighting and ground`

### Day 3 — Player Capsule (Movement)
- [ ] Build `src/game/player/Player.tsx`: capsule mesh (cylinder + sphere caps), height ~1.8, radius ~0.5
- [ ] Build `src/game/player/PlayerController.ts`: read WASD from `useKeyboardControls` or raw `window.addEventListener`
- [ ] Calculate velocity vector; apply to position each frame via `useFrame`
- [ ] Clamp movement to XZ plane (y stays at capsule height / 2)
- [ ] Add simple acceleration (not instant teleport)
- [ ] Verify: WASD moves player smoothly; no jitter
- [ ] Commit: `feat: player capsule with WASD movement`

### Day 4 — Basic Camera Follow
- [ ] Build `src/game/camera/CameraController.tsx`: `useFrame` to lerp camera position toward `playerPos + offset (0, 2.5, 6)`
- [ ] Use `THREE.Vector3.lerp()` for smooth follow
- [ ] Camera `lookAt` player position
- [ ] Add `useGameStore` slice for `playerPosition` (updated every frame)
- [ ] Verify: camera follows player smoothly; no snapping
- [ ] Commit: `feat: basic third-person camera follow`

### Day 5 — Main Entrance (Greybox)
- [ ] Build `src/world/buildings/MainEntrance.tsx` from primitives:
  - Two pillars (box, 2x8x2)
  - Arch top (cylinder segment or box)
  - Sign plane with text "SUBASH UNIVERSITY" (use Drei's `<Text>`)
  - Ground path leading inward (plane)
- [ ] Position at z = +40 (south of origin)
- [ ] Add 2 small trees flanking gate (cylinder trunk + cone foliage)
- [ ] Verify: gate is visually readable; player spawns just in front of it
- [ ] Commit: `feat: main entrance greybox`

### Day 6 — Central Courtyard (Greybox)
- [ ] Build `src/world/buildings/CentralCourtyard.tsx`:
  - Fountain base (cylinder, radius 3, height 1) at origin (0,0,0)
  - 4 paths (planes) leading N, S, E, W
  - 8+ tree placeholders scattered around
  - 4 bench placeholders (box)
- [ ] Place campus map sign (simple plane with text)
- [ ] Verify: courtyard is recognizable as a hub; paths clear
- [ ] Commit: `feat: central courtyard greybox`

### Day 7 — Physics Integration (Rapier)
- [ ] Wrap scene in `<Physics>` from `@react-three/rapier`
- [ ] Add `RigidBody` (fixed) to ground
- [ ] Add `RigidBody` (kinematicPositionBased or dynamic) to player capsule
- [ ] Replace manual position updates with `rigidBody.setTranslation()` or `setNextKinematicTranslation()`
- [ ] Add `Collider` (cylinder) to player; `Collider` (cuboid) to ground
- [ ] Verify: player walks on ground; no falling through; collisions feel solid
- [ ] Commit: `feat: rapier physics integration`

### Day 8 — Loading Screen & Store
- [ ] Build `src/ui/overlays/LoadingScreen.tsx`: full-screen div with "Loading Subash University…" and a progress bar
- [ ] Build `src/store/useGameStore.ts` with Zustand:
  - `playerPosition: [0, 0, 0]`
  - `isLoading: true`
  - `setLoading: (v) => void`
  - `setPlayerPosition: (pos) => void`
- [ ] Hide loading screen when scene mounts (useEffect 2-second minimum for drama)
- [ ] Verify: loading screen shows then fades; GSAP fade-out (0.5s)
- [ ] Commit: `feat: loading screen and zustand store`

### Day 9 — Polish & Debug
- [ ] Add `leva` debug panel for: player speed, camera offset, light intensity
- [ ] Refactor: extract constants to `src/lib/constants.ts` (player speed, camera offset, gravity)
- [ ] Add `src/lib/utils.ts`: `lerp`, `clamp`, `distance3D`, `mapRange`
- [ ] Run Lighthouse; fix any critical issues
- [ ] Test on different screen sizes (responsive canvas)
- [ ] Commit: `feat: debug utilities and constants`

### Day 10 — Buffer / Catch-up / Deploy Preview
- [ ] Fix any blockers from Days 1-9
- [ ] Deploy to Vercel preview (`vercel --pre` or Git push to preview branch)
- [ ] Share preview link; test on a second machine (friend's laptop)
- [ ] Verify 60 FPS on integrated graphics
- [ ] Document any issues in sprint retro notes
- [ ] Commit: `chore: sprint 01 cleanup and preview deploy`

---

## Acceptance Criteria

- [ ] `npm run dev` starts a 3D scene in < 3 seconds.
- [ ] Player moves with WASD on a ground plane without falling through.
- [ ] Camera follows the player smoothly from a third-person offset.
- [ ] Main Entrance and Central Courtyard are visually recognizable (greybox is fine).
- [ ] Loading screen appears and dismisses cleanly.
- [ ] No console errors or warnings.
- [ ] Frame rate stays ≥ 60 FPS on a mid-range laptop.
- [ ] Code follows folder ownership rules (no UI in `world/`, no game logic in `ui/`).
- [ ] TypeScript `strict` mode passes with zero errors.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| R3F + Rapier version conflicts on Next.js 15 | High | Pin exact versions; test on Day 1; use `use client` directives everywhere |
| TypeScript strict mode fights with R3F types | Medium | Use `@ts-expect-error` sparingly; install `@types/three` |
| Camera lerp feels "slippery" or "laggy" | Medium | Expose `cameraSmoothness` in leva; iterate daily |
| Player falls through ground | Medium | Verify Rapier collider shapes; use `cuboid` for ground, not infinite plane |
| Scope creep: adding polish too early | High | Sprint 01 rule: NO textures, NO animations, NO audio. Greybox only. |

---

## Testing Checklist

- [ ] **Movement:** Press W — player moves forward. Release — player stops. A/D — strafes.
- [ ] **Camera:** Camera stays behind player at ~6 units distance. No wall clipping yet (not expected).
- [ ] **Physics:** Player walks on ground. Jumping/running off edge not tested yet.
- [ ] **Scene:** Ground extends to fog horizon. No visible world edge.
- [ ] **Lighting:** Shadows visible under player and gate. Warm tone, not harsh.
- [ ] **Loading:** Screen shows on refresh, then fades. No blank white screen.
- [ ] **Performance:** Chrome DevTools FPS meter shows 60. Draw calls < 50.
- [ ] **Responsive:** Canvas resizes with browser window.
- [ ] **Code Quality:** No `any` types. Single-responsibility components.

---

## Sprint 01 → Sprint 02 Handoff

**Sprint 02 will receive:**
- Working project scaffold with all deps installed
- Greybox campus (gate + courtyard)
- Basic player + camera movement
- Physics world active
- Zustand store scaffolded
- Loading screen implemented

**Blockers for Sprint 02:**
- None expected. If physics is unstable, that becomes Sprint 02's Day 1 priority.
