# Sprint 02 — Player, Camera & Building System

> **Duration:** 2 Weeks (Part-Time)  
> **Theme:** "It Feels Like a Game"  
> **Goal:** A premium third-person camera, smooth player movement with animations, physics colliders for all buildings, and a reusable Building System that can register and manage every campus structure.

---

## Goals

1. Replace the basic camera with a **premium third-person camera** (lag, orbit, zoom, collision).
2. Add **run** (Shift) and **smooth rotation** to the player controller.
3. Implement **animation states** (idle, walk, run) with crossfade blending.
4. Build a **Building System** that registers all buildings with metadata and collision bounds.
5. Greybox all 5 remaining buildings with primitive colliders.
6. Add **collision detection** so the player cannot walk through walls.
7. Add a **minimal HUD** showing controls hint.
8. Establish the **interaction architecture** (trigger zones, no UI yet).

---

## Deliverables

| ID | Deliverable | Acceptance Criteria |
|----|-------------|---------------------|
| D1 | `CameraController.tsx` v2 | Smooth lag follow, mouse-drag orbit, scroll zoom, raycast collision avoidance |
| D2 | `PlayerController.ts` v2 | WASD + Shift-to-run, smooth rotation, acceleration/deceleration curves |
| D3 | `Player.tsx` with animations | Idle / Walk / Run states crossfading; no sliding feet |
| D4 | `BuildingSystem.tsx` | Registry of all buildings; each building has id, name, type, position, bounds |
| D5 | `HallOfOrigins.tsx` (greybox) | Brick-colored box structure, entrance, interior space, collision walls |
| D6 | `AIResearchLab.tsx` (greybox) | Glass-blue box structure, circular interior hint, collision walls |
| D7 | `InnovationCenter.tsx` (greybox) | Industrial grey box, open interior, collision walls |
| D8 | `AchievementCenter.tsx` (greybox) | White marble-like box, curved interior hint, collision walls |
| D9 | `FounderInstitute.tsx` (greybox) | Dark executive box, elevated position, collision walls |
| D10 | `src/game/interaction/InteractionSystem.tsx` | Detects when player enters a trigger zone; logs to console |
| D11 | `src/ui/overlays/HUD.tsx` | Minimal bottom-left text: "WASD = Move | Shift = Run | Mouse = Camera" |
| D12 | `src/lib/constants.ts` | All game constants centralized (speeds, camera bounds, interaction radius) |

---

## Dependencies

- Sprint 01 complete (project scaffold, scene, basic player, camera, physics)
- Player capsule and camera already following player
- Rapier physics world stable

---

## Daily Tasks

### Day 1 — Camera Premium Pass
- [ ] Add **camera lag**: store target position; lerp toward it each frame (factor 0.05-0.1)
- [ ] Add **orbit**: right-click drag rotates camera around player (spherical coordinates)
- [ ] Add **zoom**: scroll wheel changes radius (clamp between 3 and 10)
- [ ] Add **collision avoidance**: raycast from camera to player; if wall intersects, pull camera closer
- [ ] Add **min/max angles**: prevent camera from going below ground or flipping
- [ ] Verify: camera feels "cinematic", never clips walls, smooth on all axes
- [ ] Commit: `feat: premium camera with lag, orbit, zoom, collision`

### Day 2 — Player Movement Polish
- [ ] Add **Shift to run**: speed multiplier 2.0x when Shift held
- [ ] Add **smooth acceleration**: velocity ramps up over 0.3s, not instant
- [ ] Add **smooth deceleration**: velocity ramps down when key released
- [ ] Add **rotation smoothing**: player mesh rotates toward movement direction (lerp rotation.y)
- [ ] Add **momentum**: slight slide at run-stop for game feel
- [ ] Verify: movement feels responsive but weighty; no ice-skating
- [ ] Commit: `feat: player movement with acceleration, run, momentum`

### Day 3 — Animation System (Idle / Walk / Run)
- [ ] Load a simple player GLB (Mixamo "Idle", "Walking", "Running" — or use primitive cube animations as fallback)
- [ ] Build `AnimationMixer.ts`: maps velocity to animation state thresholds
  - `|velocity| < 0.1` → Idle
  - `0.1 < |velocity| < walkSpeed` → Walk
  - `|velocity| >= walkSpeed` → Run
- [ ] Implement crossfade between states (0.3s transition)
- [ ] If no GLB yet, animate scale/rotation as placeholder (bobbing for walk, still for idle)
- [ ] Verify: animation transitions are smooth, no snapping
- [ ] Commit: `feat: animation state machine with crossfade`

### Day 4 — Building System Architecture
- [ ] Create `src/world/buildings/BuildingSystem.tsx`:
  - Array of building configs: `{ id, name, type, position, size, color, interiorBounds }`
  - Render each building from config via `Building.tsx` generic component
- [ ] Create `src/world/buildings/Building.tsx`:
  - Props: `config: BuildingConfig`
  - Renders primitive box with color, position, size
  - Adds Rapier `Collider` (cuboid) matching exterior size
- [ ] Register all 5 buildings in config array with correct positions from CAMPUS-BLUEPRINT
- [ ] Verify: buildings render at correct positions; player cannot walk through them
- [ ] Commit: `feat: data-driven building system with collision`

### Day 5 — Hall of Origins + AI Research Lab Greybox
- [ ] `HallOfOrigins.tsx`: ivy-league brick color (`#8B4513`), 2-story box, entrance arch, warm interior light point
- [ ] `AIResearchLab.tsx`: glass-blue color (`#00FFFF` emissive tint), modern box, interior hint with cylinder core
- [ ] Add interior collision (separate colliders for walls, not just outer shell)
- [ ] Add entrance triggers (invisible boxes at doorways)
- [ ] Verify: player can walk around both buildings; enter/exits feel natural
- [ ] Commit: `feat: hall of origins and ai lab greybox`

### Day 6 — Innovation Center + Achievement Center Greybox
- [ ] `InnovationCenter.tsx`: industrial grey (`#696969`), open-plan single story, large windows (transparent planes)
- [ ] `AchievementCenter.tsx`: white marble (`#F5F5F5`), curved wall hint (multiple box segments), spotlights
- [ ] Add interior props placeholders: desk planes, screen planes, trophy pedestals
- [ ] Verify: buildings are distinguishable by color and shape
- [ ] Commit: `feat: innovation center and achievement center greybox`

### Day 7 — Founder Institute + Campus Layout Polish
- [ ] `FounderInstitute.tsx`: dark executive (`#1a1a1a`), elevated on a platform, panoramic glass walls (transparent planes with emissive rim)
- [ ] Position all buildings per CAMPUS-BLUEPRINT top-down map:
  - Main Entrance: z = +40
  - Hall of Origins: z = +15
  - Courtyard: z = 0
  - AI Lab: x = -25, z = -15
  - Innovation Center: x = +25, z = -15
  - Achievement Center: z = -30
  - Founder Institute: z = -50, elevated y = 2
- [ ] Add connecting paths between buildings (plane strips)
- [ ] Verify: campus layout matches blueprint; walking between buildings is intuitive
- [ ] Commit: `feat: founder institute and full campus layout`

### Day 8 — Interaction System (Trigger Detection)
- [ ] Build `src/game/interaction/InteractionSystem.tsx`:
  - Query Rapier colliders near player each frame (or use distance check)
  - When player enters 3m radius of an interactable → log "Enter: [name]"
  - When player exits → log "Exit: [name]"
- [ ] Define `Interactable` interface: `{ id, title, type, position, onEnter, onExit, onInteract }`
- [ ] Add 2 test interactables inside Hall of Origins (e.g., "Timeline Board", "Photo Wall")
- [ ] Verify: console logs show enter/exit events when approaching objects
- [ ] Commit: `feat: interaction trigger detection system`

### Day 9 — HUD + Settings + Polish
- [ ] Build `src/ui/overlays/HUD.tsx`: bottom-left, semi-transparent, controls hint
- [ ] Add `src/ui/overlays/SettingsPanel.tsx` (optional): audio toggle, mouse sensitivity, camera invert
- [ ] Add `src/game/physics/CollisionDebugger.tsx` (leva toggle): wireframe colliders for debugging
- [ ] Performance pass: check draw calls; add `frustumCulled` to all meshes
- [ ] Verify: HUD is minimal, unobtrusive; settings persist in Zustand store
- [ ] Commit: `feat: hud, settings, and debug tools`

### Day 10 — Buffer / Integration / Preview Deploy
- [ ] Integrate all Sprint 02 work into a single branch; resolve conflicts
- [ ] Full playthrough test: spawn → walk around → collide with all buildings → no clipping
- [ ] Test camera extremes: zoom in, zoom out, orbit 360°, run toward walls
- [ ] Deploy preview to Vercel
- [ ] Record a 30-second screen capture for personal review
- [ ] Document blockers for Sprint 03
- [ ] Commit: `chore: sprint 02 integration and deploy`

---

## Acceptance Criteria

- [ ] Camera feels premium: lag, orbit, zoom, collision avoidance all working.
- [ ] Player movement has weight: acceleration, run, smooth rotation, momentum.
- [ ] Player plays correct animation for idle/walk/run with smooth transitions.
- [ ] All 5 buildings exist with correct positions and collision.
- [ ] Player cannot walk through any building wall.
- [ ] Interaction system detects when player is near an interactable (console log).
- [ ] HUD shows controls without cluttering the screen.
- [ ] Frame rate ≥ 60 FPS; draw calls < 100.
- [ ] Zero TypeScript errors; no `any` types.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Camera collision causes jitter near walls | High | Smooth raycast result; add damping to collision response; use sphere-cast not raycast |
| Rapier colliders too complex for 5 buildings | Medium | Use simple cuboids; composite colliders for L-shapes; avoid trimesh colliders for dynamic bodies |
| Animation GLB loading fails / too large | Medium | Fallback: animate primitive mesh (scale/rotation); defer Mixamo GLB to post-MVP if blocked |
| Building positions feel too crowded or too far | Low | Leva debug panel to nudge positions; iterate in 10 minutes |

---

## Testing Checklist

- [ ] **Camera Lag:** Run in a circle; camera trails slightly behind, catches up smoothly.
- [ ] **Orbit:** Right-click drag rotates 360° around player; never goes underground.
- [ ] **Zoom:** Scroll changes distance smoothly; min 3m, max 10m.
- [ ] **Collision:** Run player into a building wall; camera pulls forward instead of clipping through.
- [ ] **Run:** Hold Shift; player moves ~2x faster; animation switches to run.
- [ ] **Rotation:** Tap A then D; player turns smoothly, not instant snap.
- [ ] **Animation:** Stand still → idle. Walk → walk anim. Run → run anim. Transitions are 0.3s crossfade.
- [ ] **Building Collision:** Walk into every building wall; player stops; no penetration.
- [ ] **Trigger:** Approach a test interactable within 3m; console shows "Enter". Walk away; shows "Exit".
- [ ] **Performance:** 60 FPS sustained while running through campus.
- [ ] **HUD:** Visible on screen; does not block world view.

---

## Sprint 02 → Sprint 03 Handoff

**Sprint 03 will receive:**
- Premium camera and player movement
- Complete campus with 5 buildings + collision
- Working interaction trigger detection
- HUD and settings scaffold

**Blockers for Sprint 03:**
- If interaction system is unstable, Day 1 of Sprint 03 becomes "stabilize triggers" before building UI.
- If animation GLB is not ready, Sprint 03 will use primitive animations; no hard dependency.
