# Subash University — QA Test Plan

> **Version:** 1.0  
> **Purpose:** Living document for continuous quality assurance throughout development.  
> **Audience:** Solo developer, AI coding agents, future QA contributors.  
> **Sources:** PRD.md, TRD.md, CLAUDE.md, WORLD-BIBLE.md, CAMPUS-BLUEPRINT.md, LEVEL-DESIGN-PACK.md, MOTION-DESIGN-BIBLE.md, ART-DIRECTION-BIBLE.md, R3F-ENGINEERING-SPEC.md, UI-COMPONENT-SPEC.md, UI-BIBLE.md, ASSET-PRODUCTION-BIBLE.md

---

## How to Use This Document

| Rule | Description |
|------|-------------|
| **Run Before Commit** | Execute the relevant regression checklist before every `git commit`. |
| **Run After Sprint** | Execute the full acceptance criteria at the end of each sprint. |
| **Fail = Stop** | If any acceptance criterion fails, fix it before proceeding. No exceptions. |
| **Update As You Build** | Add new test cases as new features are implemented. |

---

## Legend

```
✅ PASS — Feature works as specified
❌ FAIL — Feature does not work; block release
⚠️ PARTIAL — Feature works but has known issues; document and schedule fix
🚫 N/A — Not applicable for current build phase
```

---

## 1. Unit Testing Plan

> **Scope:** Pure logic modules, data transformations, utility functions, state management. No 3D rendering.

---

### 1.1 PlayerController Logic

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-01 | WASD input → velocity | Input vector normalized; velocity applied on XZ plane only | Diagonal keys (W+A) → magnitude still 1.0 after normalize | ✅ Velocity vector magnitude = 1.0 when any movement key pressed | Run controller with W only, WA, WD, all four keys |
| UT-02 | Run multiplier | Shift held → speed multiplier 1.8x applied | Rapid Shift tap-tap → no stuck state | ✅ Speed increases by 1.8x when Shift held; returns to normal when released | Tap Shift 10 times rapidly; verify no state lock |
| UT-03 | Acceleration curve | Velocity lerps toward target over 0.3s | Delta time very small (< 0.016) → no division by zero | ✅ No NaN or Infinity in velocity values | Test with delta = 0.001, delta = 0.1 |
| UT-04 | Deceleration curve | Released keys → velocity lerps to zero over 0.2s | Deceleration while new key pressed → smooth transition | ✅ Velocity reaches < 0.01 within 0.5s of key release | Release keys at max speed; measure time to stop |
| UT-05 | Rotation smoothing | `rotation.y` lerps toward movement angle | Velocity near zero → no rotation change | ✅ Rotation remains stable when idle; smooth when moving | Stand still → tap W once → rotation changes smoothly |
| UT-06 | Movement lock | `movementEnabled = false` → zero velocity | Lock toggled mid-sprint → velocity decelerates, not snaps | ✅ Velocity decelerates naturally when locked; no teleport | Sprint → toggle lock → verify deceleration curve |
| UT-07 | Y-axis preservation | Physics controls Y; controller never overwrites Y | Player jumps (if enabled) → Y unaffected by XZ logic | ✅ Y velocity only modified by Rapier gravity | Verify `setLinvel` always passes `y: rb.current.linvel().y` |
| UT-08 | Input deadzone | Magnitude < 0.1 → treated as zero | Partial analog input (if gamepad added) | ✅ Input below threshold produces zero velocity | Test with magnitude 0.05, 0.1, 0.15 |

### 1.2 CameraController Logic

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-09 | Spherical offset | Camera computes position from spherical coords around player | Player at origin, camera at offset [0, 2.5, 6] | ✅ Camera position = playerPosition + sphericalVector | Verify with player at (0,0,0) and (10,0,20) |
| UT-10 | Zoom clamping | Scroll changes radius; clamped between 3 and 10 | Scroll wheel spam → radius stays within bounds | ✅ Radius never < 3 or > 10 | Rapid scroll up 20 times; check radius |
| UT-11 | Phi clamping | Vertical angle clamped 0.1–1.2 radians | Mouse dragged to bottom of screen → phi stays ≥ 0.1 | ✅ Camera never goes below ground (y < 0.5) | Drag mouse to extreme bottom; verify y position |
| UT-12 | Collision avoidance | Raycast from player to camera; if hit, pull camera closer | Camera already close (radius 3) and wall hit → no negative radius | ✅ Camera distance never < 0.5 from player | Place player directly against wall; verify camera position |
| UT-13 | Lerp smoothness | Camera position lerps with factor 0.1 each frame | Frame rate drops → lerp still smooth, no overshoot | ✅ No jitter, no snap, no oscillation in camera position | Simulate 30 FPS and 120 FPS; verify smoothness |
| UT-14 | LookAt target | Camera always looks at player head position | Player y changes (e.g., platform) → lookAt updates | ✅ Camera lookAt = playerPos + [0, 1.5, 0] | Move player up 5 units; verify camera angle |

### 1.3 InteractionSystem Logic

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-15 | Distance calculation | Squared distance from player to each interactable | Interactable exactly at 3.0m → isInRange = true | ✅ All distances correct; no false positives/negatives | Place interactable at 2.9m, 3.0m, 3.1m |
| UT-16 | Nearest interactable | When multiple in range, nearest is selected | Two interactables at same distance → first in list wins (deterministic) | ✅ Nearest interactable always correctly identified | Place 2 interactables at 2m and 2.5m |
| UT-17 | Enter/Exit events | Crossing 3m threshold triggers onEnter/onExit | Rapidly crossing threshold (ping-pong) → events don't spam | ✅ Debounce prevents rapid event spam (0.2s minimum) | Oscillate player at 2.9m/3.1m boundary; count events |
| UT-18 | E-key trigger | 'e' pressed + isInRange → onInteract called | 'e' held down → onInteract fires once, not every frame | ✅ onInteract fires exactly once per key press | Hold E for 2 seconds; verify single interaction |
| UT-19 | State management | Zustand store updates correctly | Simultaneous enter + panel open → state consistent | ✅ Store state matches real-world state at all times | Rapidly trigger multiple interactions; verify store |
| UT-20 | Performance | > 20 interactables → still 60 FPS | 100 interactables → O(n) or better with spatial partitioning | ✅ Distance check completes in < 0.1ms per frame | Profile with 50 interactables; measure time |

### 1.4 AnimationStateMachine Logic

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-21 | Idle threshold | velocity < 0.1 → Idle state | Velocity exactly 0.1 → Walk state (boundary) | ✅ State transitions at correct thresholds | Test velocity 0.09, 0.1, 0.11 |
| UT-22 | Walk threshold | 0.1 ≤ velocity < 6.0 → Walk state | Velocity = 6.0 → Run state (boundary) | ✅ State = Walk at 5.9; State = Run at 6.0 | Test velocity 5.9, 6.0, 6.1 |
| UT-23 | State debounce | Minimum 0.2s in state before switching back | Velocity fluctuates rapidly → no state flicker | ✅ State changes ≤ 5 times per second maximum | Oscillate velocity between 0.05 and 0.15; count changes |
| UT-24 | Crossfade duration | State change → 0.3s transition | Crossfade interrupted by another state change → previous tween killed | ✅ No overlapping animations; clean transitions | Trigger rapid state changes; verify no visual glitches |
| UT-25 | Callback execution | Correct callback fired for each state | No callback registered → graceful no-op | ✅ All callbacks fire exactly once per state entry | Log callback counts; verify 1:1 with state entries |

### 1.5 Portfolio Data Layer

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-26 | About data validation | All required fields present and typed | Missing field → TypeScript error at compile time | ✅ Zero TypeScript errors on `about.ts` | Remove a field; verify `tsc --noEmit` fails |
| UT-27 | Skills data validation | 5 skill labs with all required properties | Empty technologies array → valid but renders empty | ✅ All 5 labs have ≥ 1 technology | Count technologies per lab |
| UT-28 | Projects data validation | 5 projects with all required fields | Missing optional `githubUrl` → still valid | ✅ All 5 projects have title, summary, description, features | Verify all fields non-empty |
| UT-29 | Achievements data validation | All achievements have type enum | Invalid type string → TypeScript error | ✅ All types match union: 'award' \| 'certificate' \| 'competition' \| 'internship' \| 'milestone' | Try invalid type; verify compilation error |
| UT-30 | Vision data validation | Contact object has email, linkedIn, resumeUrl | Empty string → valid but UI shows empty link | ✅ All contact fields are non-empty strings | Verify email contains '@', URL contains 'http' |
| UT-31 | Data immutability | Data exports are const; never mutated at runtime | Attempt to mutate → TypeScript error or runtime freeze | ✅ No runtime mutations to portfolio data | Try `aboutData.bio = 'hack'`; verify no effect or error |
| UT-32 | Date format validation | All dates in ISO format (YYYY-MM) | Invalid date format → TypeScript error | ✅ All dates match regex `^\d{4}-\d{2}$` | Regex test all date strings |

### 1.6 Zustand Store Logic

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-33 | Store initialization | All state has default values | Store accessed before initialization → defaults | ✅ No undefined values at runtime | Log all store values immediately after creation |
| UT-34 | Selector optimization | Selectors only re-render when slice changes | Unrelated slice changes → no re-render | ✅ Component using `playerPosition` does not re-render when `activePanel` changes | React DevTools profiler verification |
| UT-35 | No derived state | Store contains only raw state | Derived values computed in selectors, not stored | ✅ No computed values in store | Audit store interface for derived values |
| UT-36 | Persistence | Audio settings persist to localStorage | localStorage full → graceful fallback | ✅ Settings restored after page reload | Change volume → reload → verify same value |
| UT-37 | Action consistency | Actions update state atomically | Multiple simultaneous actions → all applied correctly | ✅ State always consistent after action batch | Dispatch 10 actions rapidly; verify final state |

### 1.7 Utility Functions (lib/utils.ts)

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UT-38 | `lerp(a, b, t)` | Linear interpolation between a and b | t = 0 → a; t = 1 → b; t = 0.5 → midpoint | ✅ All values correct within 0.0001 | Test t = -1, 0, 0.5, 1, 2 |
| UT-39 | `clamp(v, min, max)` | Value constrained to [min, max] | v = NaN → NaN (or throw) | ✅ clamp(NaN, 0, 10) does not crash | Test v = -5, 0, 5, 10, 15, NaN |
| UT-40 | `distance3D(a, b)` | Euclidean distance between two points | Same point → 0; negative coordinates → correct | ✅ distance from point to itself = 0 | Test identical points, opposite quadrants |
| UT-41 | `mapRange(v, a, b, c, d)` | Value mapped from one range to another | v outside [a,b] → extrapolated (or clamped, per spec) | ✅ mapRange(5, 0, 10, 0, 100) = 50 | Test v below, within, above range |

---

## 2. Gameplay Testing Plan

> **Scope:** End-to-end player experience, world traversal, interactions, content discovery, emotional journey.

---

### 2.1 World Traversal — The Golden Path

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| GT-01 | Spawn at Main Entrance | Player spawns at [0, 1, 42] facing North | Slow load → player may briefly see void before scene | ✅ Player is on ground, not falling, facing North | Reload page 10 times; verify spawn |
| GT-02 | Walk to Hall of Origins | ~12 seconds at walk speed; path is clear | Sprint → arrives in ~6 seconds | ✅ No collision with trees, props, or invisible walls | Walk from gate to Hall of Origins 5 times |
| GT-03 | Walk to Central Courtyard | ~16 seconds; courtyard opens up visually | Player approaches from south → sees fountain in center | ✅ Fountain visible; all building entrances visible from center | Walk to courtyard center; 360° view check |
| GT-04 | Walk to AI Lab | ~14 seconds; path is clear from courtyard | Player takes shortcut → still arrives, no out-of-bounds | ✅ No collision with building corners; entrance visible | Walk from courtyard to AI Lab entrance |
| GT-05 | Walk to Innovation Center | ~14 seconds; path is clear from courtyard | Player takes shortcut → still arrives | ✅ No collision; entrance visible; Vision Wall glow visible from outside | Walk from courtyard to Innovation Center entrance |
| GT-06 | Walk to Achievement Center | ~20 seconds from courtyard; path ascends | Player walks straight line → no obstacles | ✅ Path clear; Graduation Monument visible from distance | Walk from courtyard to Achievement Center |
| GT-07 | Walk to Founder Institute | ~36 seconds from courtyard; highest elevation | Player approaches from Achievement Center → path connects | ✅ No gaps in path; Founder Institute always visible above tree line | Walk full Golden Path from gate to Founder Institute |
| GT-08 | Full campus loop | Can walk from any building to any other without barriers | Player tries to walk off-map edge → invisible wall or natural barrier | ✅ Campus feels enclosed; no visible world edge | Walk perimeter of entire campus |
| GT-09 | Secondary paths | Narrow paths exist between buildings (e.g., AI Lab to Innovation Center) | Player finds path behind buildings → no collision, rewarded with easter egg | ✅ At least 2 secondary paths are traversable | Explore behind all buildings |
| GT-10 | Traversal timing | Uninterrupted full walk < 100 seconds (1m 40s) | Player stops to read panels → timing pauses | ✅ Pure walk time < 100 seconds at walk speed | Time a full walkthrough with stopwatch |

### 2.2 Building Entry & Exit

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| GT-11 | Enter Hall of Origins | Walk through doorway → interior loads/reveals; warm lighting | Rapid enter/exit → no state corruption | ✅ Interior visible; exterior still visible through doorway; collision on walls | Enter and exit 5 times rapidly |
| GT-12 | Enter AI Lab | Walk through doorway → interior reveals; cool blue lighting | Player clips through wall instead of doorway → blocked by collider | ✅ Interior visible; hologram visible; server racks visible | Enter from different angles |
| GT-13 | Enter Innovation Center | Walk through doorway → open plan interior; bright lighting | Multiple entrances → all work | ✅ Interior visible; desks, whiteboards, bean bags visible | Enter from each doorway |
| GT-14 | Enter Achievement Center | Walk through doorway → gallery interior; spotlights | Doorway narrow → player must align to enter | ✅ Interior visible; pedestals, Graduation Monument visible | Enter from center of doorway |
| GT-15 | Enter Founder Institute | Elevator or entrance → penthouse interior; executive lighting | Player enters from balcony (if accessible) → works or is blocked | ✅ Interior visible; desk, globe, contact terminal visible | Enter from main entrance only |
| GT-16 | Exit any building | Walk through doorway → back to campus; camera restores | Exit while panel is open → panel closes first, then exits | ✅ Player exits cleanly; camera returns to follow mode; no state stuck | Exit while sprinting, while panel open, while camera orbiting |
| GT-17 | Interior collision | Cannot walk through interior walls | Player tries to jump over wall → blocked | ✅ All walls have colliders; only doorway is open | Run into every wall in every building |
| GT-18 | Interior lighting | Lighting changes when entering each building | Rapid enter/exit → lighting transitions smoothly | ✅ Each building has distinct lighting tone; no jarring transitions | Cycle through all buildings rapidly |

### 2.3 Interaction Discovery

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| GT-19 | Approach Timeline Wall | Within 3m → prompt appears; > 3.5m → prompt disappears | Approach at sprint speed → prompt still appears | ✅ Prompt appears every time within 3m; disappears every time beyond 3.5m | Sprint toward, walk toward, approach from all angles |
| GT-20 | Interact with Timeline Wall | Press E → camera focuses → AboutPanel opens (Timeline section) | Press E while prompt not visible → nothing happens | ✅ Panel opens; camera focuses; player locked | Try E without prompt, with prompt, while moving |
| GT-21 | Interact with Education Board | Press E → AboutPanel opens (Education section) | Rapidly switch between Timeline Wall and Education Board → correct section each time | ✅ Correct section scrolled into view | Alternate between two displays |
| GT-22 | Interact with all 4 Hall of Origins displays | All 4 open AboutPanel to correct section | Open one while another is already loading → previous cancels | ✅ All 4 work; no crash; no wrong section | Visit all 4 in random order |
| GT-23 | Interact with AI Lab terminals | 5 terminals; each opens SkillsPanel to correct lab | Two terminals close together → nearest selected correctly | ✅ All 5 terminals open correct lab section | Visit all 5 in random order |
| GT-24 | Interact with Innovation Center booths | 5 booths; each opens ProjectPanel with correct project | Two booths close together → nearest selected correctly | ✅ All 5 booths open correct project | Visit all 5 in random order |
| GT-25 | Interact with Achievement Center pedestals | Pedestals open AchievementPanel; filter may apply | Pedestal at end of curved hall → still reachable | ✅ All pedestals interactable | Walk full curve; interact with each |
| GT-26 | Interact with Founder Institute contact terminal | Opens VisionPanel scrolled to Contact section | Terminal is on desk → player must be close enough | ✅ Contact CTA visible in panel; email/LinkedIn/resume buttons work | Interact from closest possible angle |
| GT-27 | Panel close → resume exploration | Escape → panel closes → camera restores → movement unlocked | Close while camera is still focusing → interrupt smoothly | ✅ Player can move within 0.5s of closing panel | Close panel and immediately try to move |
| GT-28 | Non-interactable objects | Trees, benches, ground → no prompt appears | Player presses E near tree → nothing happens | ✅ No false positives on non-interactables | Press E near 10 non-interactable objects |

### 2.4 Content Accuracy

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| GT-29 | AboutPanel content | Bio, Timeline, Education, Interests, Goals all present | Scroll to bottom → all sections visible; no truncation | ✅ All 5 sections present; all text readable; no placeholder text | Read every section aloud |
| GT-30 | SkillsPanel content | 5 labs with real tech stacks, descriptions, highlights | Switch tabs rapidly → content correct each time | ✅ All 5 labs; all technologies listed; no duplicates | Visit each lab tab |
| GT-31 | ProjectPanel content | 5 projects with title, summary, description, tech, features, GitHub | Projects with no images → placeholder shown gracefully | ✅ All 5 projects; all GitHub links valid; no 404s | Click all 5 GitHub links |
| GT-32 | AchievementPanel content | 5+ achievements with impact statements; filter works | Filter to empty category → "No achievements in this category" message | ✅ All achievements present; filter changes display | Apply each filter option |
| GT-33 | VisionPanel content | Roadmap, Startup Studio, Vision Board, Innovation Wall, Contact CTA | Contact email is real → mailto works | ✅ All sections present; contact CTA prominent; email link works | Click email, LinkedIn, resume download |
| GT-34 | Data-driven architecture | Change text in `about.ts` → panel updates without code change | Rename project in `projects.ts` → booth label updates | ✅ All content updates without JSX changes | Edit a data file; refresh; verify change |
| GT-35 | No hardcoded text in 3D | Building labels, terminal screens, booth signs all from data | Inspect 3D component code → no string literals for content | ✅ Zero hardcoded portfolio text in `world/` or `game/` folders | Grep for string literals in `world/` and `game/` |

### 2.5 Easter Egg Discovery

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| GT-36 | Find 15 easter eggs | Each triggers message or mini-panel | Same easter egg found twice → message shows "Already discovered" | ✅ 15 easter eggs discoverable; tracker counts correctly | Find all 15; verify counter |
| GT-37 | Easter egg messages | Each message is meaningful, not random | Messages reference Subash's actual journey | ✅ No generic "You found a secret!" messages | Read all 15 messages; verify relevance |
| GT-38 | Easter egg visibility | Some require proximity; some require interaction | Proximity eggs auto-trigger without E | ✅ Correct trigger type per egg design | Test each egg's trigger mechanism |
| GT-39 | Easter egg tracker | Counter shows X/15; optional toast notification | Counter increments only on first discovery | ✅ No double-counting; tracker persists in session | Discover same egg twice; verify counter |
| GT-40 | Secret locations | 404 Room, Sandbox, Rooftop, Under the Bridge exist | Player tries to enter 404 Room → message or blocked | ✅ All secret locations have at least a visual or interaction | Visit all 4 secret locations |

### 2.6 Emotional Journey (Qualitative)

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| GT-41 | Spawn feeling | Welcomed, curious, impressed | Slow load → anticipation builds, not frustration | ✅ Loading screen is cinematic; transition feels like arrival | Ask playtester: "How did you feel at spawn?" |
| GT-42 | Hall of Origins feeling | Nostalgic, warm, scholarly | Content too long → boredom; too short → unsatisfied | ✅ Playtester describes it as "personal story, not resume" | Ask: "What did you learn about Subash?" |
| GT-43 | AI Lab feeling | High-tech wonder, intellect | Too dark → uncomfortable; too bright → loses atmosphere | ✅ Playtester describes it as "powerful, advanced, cool" | Ask: "How did the AI Lab make you feel?" |
| GT-44 | Innovation Center feeling | Energetic, creative, accomplished | Too cluttered → chaotic; too clean → sterile | ✅ Playtester describes it as "productive, startup-like" | Ask: "What kind of work happens here?" |
| GT-45 | Founder Institute feeling | Inspired, visionary, connection | Contact CTA missed → playtester doesn't know how to reach out | ✅ Playtester notices contact CTA without prompting | Ask: "How would you contact Subash?" |
| GT-46 | North Star validation | Playtester quote matches: "I explored a university campus and discovered who Subash is." | Playtester says "I viewed a portfolio website" → FAIL | ✅ 4/5 playtesters give the correct quote | Survey 5 playtesters; record quotes |

---

## 3. Camera Testing

> **Scope:** All camera behaviours — follow, lag, orbit, zoom, collision, focus, transitions.

---

### 3.1 Follow & Lag

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| CAM-01 | Basic follow | Camera stays behind player at offset [0, 2.5, 6] | Player teleports (if debug) → camera catches up smoothly | ✅ Camera never snaps; always lerps | Teleport player 50m; watch camera catch up |
| CAM-02 | Lag magnitude | Camera trails slightly behind when running; catches up when idle | Very fast movement → camera lags more dramatically | ✅ Lag is noticeable but not annoying (< 1 second catch-up) | Sprint 20m; stop; time camera settle |
| CAM-03 | Directional follow | Camera maintains relative position behind player | Player rotates 180° → camera smoothly orbits to new position | ✅ Camera always stays behind player's back | Rotate player 360°; camera follows |
| CAM-04 | Vertical follow | Player on elevated platform → camera adjusts height | Player jumps (if enabled) → camera smooth, no snap | ✅ Camera y adjusts smoothly with player elevation | Place player on y=5 platform; verify camera |

### 3.2 Orbit

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| CAM-05 | Right-click orbit | Drag right → camera orbits clockwise around player | Drag while panel open → orbit disabled | ✅ 360° orbit possible; smooth; no gimbal lock | Orbit 5 full rotations in each direction |
| CAM-06 | Orbit while moving | Player runs forward + orbit → camera orbits around moving player | Rapid direction changes + orbit → camera doesn't flip | ✅ Camera stable during combined movement and orbit | Run in circle while orbiting |
| CAM-07 | Orbit disabled during panel | Panel open → orbit input ignored; camera locked on focus | Try to orbit while reading → nothing happens | ✅ No camera movement while panel is open | Open panel; attempt orbit; verify no change |
| CAM-08 | Orbit reset | After panel close, orbit angle restores to default (behind player) | Panel closed while camera at extreme angle → smooth restore | ✅ Camera returns to default position smoothly | Open panel at extreme orbit angle; close |

### 3.3 Zoom

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| CAM-09 | Scroll zoom in | Scroll up → camera moves closer to player (radius decreases) | Zoom to minimum (3m) → further scroll has no effect | ✅ Zoom stops at 3m; no jitter at limit | Scroll up 20 times; verify radius |
| CAM-10 | Scroll zoom out | Scroll down → camera moves away from player (radius increases) | Zoom to maximum (10m) → further scroll has no effect | ✅ Zoom stops at 10m; no jitter at limit | Scroll down 20 times; verify radius |
| CAM-11 | Zoom + orbit combined | Zoomed in + orbit → camera orbits at close radius | Zoomed out + orbit → camera orbits at far radius | ✅ Orbit works correctly at all zoom levels | Test orbit at min zoom, default zoom, max zoom |
| CAM-12 | Zoom during sprint | Sprint + zoom out → camera lags more, zoom still works | Zoom during camera collision avoidance → collision takes priority | ✅ Zoom works during sprint; collision overrides zoom if needed | Sprint toward wall while zooming in |

### 3.4 Collision Avoidance

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| CAM-13 | Wall collision | Run player toward building wall → camera pulls forward before clipping | Player right against wall, camera zoomed in → camera as close as possible without clipping | ✅ Camera never clips through any wall or mesh | Run toward every building wall from multiple angles |
| CAM-14 | Corner collision | Player in building corner → camera finds closest valid position | Tight corner with two walls → camera pulled significantly forward | ✅ Camera doesn't get stuck or oscillate | Place player in tight corners; verify camera |
| CAM-15 | Tree collision | Camera behind tree between player and camera → camera pulls forward | Dense tree area → camera navigates to visible position | ✅ Camera avoids all tree colliders | Walk through dense tree area |
| CAM-16 | Collision + zoom interaction | Zoomed in (3m) + collision → camera cannot go closer than wall allows | Zoomed out (10m) + collision → camera may be fully blocked by wall | ✅ Camera always stays on valid side of wall | Test collision at min and max zoom |
| CAM-17 | Collision damping | Camera collision response is smooth, not instant snap | Rapid movement near walls → camera doesn't jitter | ✅ No oscillation, no snap, no jitter near walls | Run along wall rapidly; watch camera |
| CAM-18 | No collision when clear | Open area → camera stays at requested position | False positive collision detection → camera stays correctly | ✅ Camera only moves when actual obstacle detected | Walk in open courtyard; camera stable |

### 3.5 Focus on Interact

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| CAM-19 | Focus on Timeline Wall | Press E → camera moves to focus position near wall | Camera already at focus position → minimal movement | ✅ Camera focuses within 0.5s; smooth GSAP tween | Interact with display from far and close |
| CAM-20 | Focus position accuracy | Camera looks at interactable, not empty space | Tall interactable → camera looks at center, not top or bottom | ✅ Camera lookAt = interactable center position | Interact with displays of different heights |
| CAM-21 | Focus restore on close | Panel closes → camera returns to follow player | Camera was manually orbited before focus → restore to default | ✅ Restore within 0.5s; smooth; no snap | Close panel at various camera angles |
| CAM-22 | Focus interruption | Panel closed mid-focus → camera aborts focus and returns | Focus tween killed cleanly; no orphaned animations | ✅ No animation errors; camera responsive immediately | Open and close panel rapidly |
| CAM-23 | Focus during movement | Player moves while focus is happening → focus completes, then follows | Player sprints away during focus → camera completes focus, then catches up | ✅ Camera doesn't get stuck in focus mode | Move during focus animation |

### 3.6 Building Entry/Exit Camera

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| CAM-24 | Building entry camera | Enter building → cinematic dolly forward (per LEVEL-DESIGN-PACK) | Rapid enter/exit → camera doesn't get confused | ✅ Smooth 1.2s dolly; no jitter; looks at interior | Enter building 5 times rapidly |
| CAM-25 | Building exit camera | Exit building → camera pulls back quickly (0.8s) | Exit while panel open → panel closes first | ✅ Smooth 0.8s pull back; world brightness restored | Exit building 5 times rapidly |
| CAM-26 | Interior camera | Inside building → camera behaves normally (follow, orbit, zoom) | Interior walls close to camera → collision avoidance active | ✅ Camera works inside all buildings; no clipping | Test orbit, zoom, follow inside each building |
| CAM-27 | Camera at Founder Institute balcony | Balcony view → camera shows panoramic campus view | Player walks to balcony edge → camera follows | ✅ Balcony offers best view of campus; no collision issues | Walk entire balcony perimeter |

---

## 4. Player Testing

> **Scope:** Player controller, movement, physics, animation states, input handling.

---

### 4.1 Movement Core

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PL-01 | Walk forward (W) | Player moves forward at 2.5 m/s | Hold W for 10 seconds → continuous movement, no stutter | ✅ Consistent speed; no drift; no jitter | Hold W for 30 seconds; verify position |
| PL-02 | Walk backward (S) | Player moves backward at same speed as forward | Backward + turn → rotation handles correctly | ✅ Same speed as forward; rotation correct | Hold S for 10 seconds |
| PL-03 | Strafe left (A) | Player moves left relative to facing direction | Strafe while rotating → direction updates correctly | ✅ Correct leftward movement; no forward drift | Hold A while rotating |
| PL-04 | Strafe right (D) | Player moves right relative to facing direction | Strafe + forward → diagonal movement | ✅ Correct rightward movement; diagonal when combined | Hold D + W simultaneously |
| PL-05 | Sprint (Shift + W) | Player moves at ~4.5 m/s (1.8x walk) | Shift released mid-sprint → smooth deceleration to walk | ✅ Speed multiplier exactly 1.8x; smooth transition | Sprint 10 seconds; release Shift; verify deceleration |
| PL-06 | No vertical movement | W/S/A/D only affect X and Z; Y controlled by physics | Player on slope → gravity handles Y; controller doesn't | ✅ Y velocity never modified by controller; only by gravity | Place player on slope; verify gravity works |
| PL-07 | Ground collision | Player stands on ground; doesn't fall through | Ground is at y=0; player capsule bottom at y=0.5 | ✅ Player stands on ground; no sinking, no floating | Verify player y position when standing still |
| PL-08 | Slope traversal | Player walks up/down gentle slopes | Steep slope → player slides or stops (per design) | ✅ No flying up slopes; gravity pulls down appropriately | Walk up and down slopes |

### 4.2 Physics & Collision

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PL-09 | Building wall collision | Player walks into wall → stops; no penetration | Sprint into wall → player stops; no bounce; no jitter | ✅ Zero penetration; no jitter; no bounce | Sprint into every building wall |
| PL-10 | Corner collision | Player walks into corner of building → stops | Player slides along corner → smooth slide | ✅ No getting stuck in corners | Walk into all building corners |
| PL-11 | Tree collision | Player walks into tree → stops | Player between two trees → can squeeze through if gap wide enough | ✅ Trees have colliders; no invisible walls | Walk into all trees |
| PL-12 | Prop collision | Benches, fountain, lamp posts → player stops | Player jumps onto bench (if jump enabled) → may stand on it | ✅ Props have appropriate colliders | Walk into fountain, benches, lamp posts |
| PL-13 | Interior doorway collision | Only doorway is open; all other walls blocked | Player tries to walk through wall next to doorway → blocked | ✅ All walls have colliders; doorway has no collider | Walk along entire building exterior |
| PL-14 | Interior wall collision | Inside building, walls block player | Player walks into interior display → display may have collider or not (design choice) | ✅ Interior walls block; displays may or may not | Walk into every interior wall |
| PL-15 | No falling through ground | Player stands on ground at all times | Ground collider missing → player falls infinitely | ✅ Player never falls below y=0 | Delete ground collider (test env); verify fall |
| PL-16 | RigidBody stability | Player capsule doesn't tip, spin, or roll | `lockRotations = true` prevents any rotation | ✅ Player capsule upright always; no physics glitches | Bump player into objects rapidly |
| PL-17 | Physics performance | 60 FPS maintained with Rapier physics | Many dynamic bodies → FPS may drop; monitor | ✅ Physics step < 3ms per frame | Profile physics with 50+ bodies |

### 4.3 Animation States

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PL-18 | Idle state | Player stationary → idle animation/bob | Player barely moving (0.09 m/s) → idle | ✅ Idle animation plays when velocity < 0.1 | Stand still for 10 seconds |
| PL-19 | Walk state | Player walking → walk animation/bob | Transition from idle to walk → smooth crossfade | ✅ Walk animation plays when 0.1 ≤ velocity < 6.0 | Tap W briefly; verify walk state |
| PL-20 | Run state | Player sprinting → run animation/bob | Transition from walk to run → smooth crossfade | ✅ Run animation plays when velocity ≥ 6.0 | Hold Shift + W; verify run state |
| PL-21 | State transition speed | Idle → Walk → Run → Idle transitions feel natural | Rapid stop-start → no animation snapping | ✅ Crossfade 0.3s; no state flicker | Tap W repeatedly; watch animation |
| PL-22 | Animation interruption | State changes mid-animation → current animation crossfades out | New state same as current → no transition | ✅ No redundant transitions; clean interruption | Trigger rapid state changes |
| PL-23 | Visual feedback | Animation states are visually distinguishable | Placeholder animations (bob/lean) still communicate state | ✅ Human observer can tell idle vs walk vs run | Show 3 states to observer; ask to identify |
| PL-24 | GLB fallback | If GLB fails to load → placeholder animations still work | GLB loaded late → transitions to real animations seamlessly | ✅ No crash if GLB missing; smooth upgrade path | Delete GLB file; verify placeholder works |

### 4.4 Input Handling

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PL-25 | Keydown/keyup | Press W → move; release W → stop | Key repeat (OS key repeat) → no double speed | ✅ One key press = one movement command | Test on Windows, macOS, Linux |
| PL-26 | Multiple keys | W + D → diagonal movement; magnitude normalized | All four keys pressed → zero movement (cancels out) | ✅ Diagonal speed same as cardinal; all keys = stop | Test W+A, W+D, S+A, S+D, all four |
| PL-27 | Shift handling | Shift held → run; Shift released → walk | Shift tapped rapidly → no stuck run state | ✅ Run state tied to actual Shift key state | Tap Shift 20 times rapidly |
| PL-28 | E key handling | E pressed → interaction triggered | E held → interaction fires once, not repeated | ✅ Single fire per key press; no repeat | Hold E for 2 seconds; count interactions |
| PL-29 | Escape handling | Escape pressed → close panel if open; otherwise no effect | Escape pressed with no panel open → nothing happens | ✅ Escape only affects panels | Press Escape at various game states |
| PL-30 | Mouse handling | Right-click drag → orbit; scroll → zoom | Middle-click or other buttons → no effect (or alternate) | ✅ Only right-click and scroll affect camera | Test all mouse buttons |
| PL-31 | Focus loss | Alt-Tab away → game pauses or continues gracefully | Return to game → input still works; no stuck keys | ✅ No stuck keys after focus loss | Alt-Tab during movement; return; verify |
| PL-32 | Keyboard layout | WASD works on QWERTY, AZERTY, QWERTZ | Future: key remapping for non-QWERTY | ✅ Works on QWERTY; AZERTY may need remapping (document) | Test on AZERTY keyboard if available |

---

## 5. UI Testing

> **Scope:** All HTML/CSS overlays, panels, prompts, loading screens, HUD, settings.

---

### 5.1 Loading Screen

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-01 | Initial display | "Subash University" + "Loading..." + progress bar | Very slow connection → progress bar shows real progress | ✅ Loading screen visible before any 3D content | Throttle connection to 3G; verify loading screen |
| UI-02 | Progress animation | Progress bar fills smoothly over 2-3 seconds | Assets load instantly → minimum 2 second display for drama | ✅ Progress bar animates even if load is instant | Test with cached assets |
| UI-03 | Tip rotation | Tips cycle: "Press WASD to move", "Explore every building", etc. | Only one tip shown if load completes quickly | ✅ At least one tip visible during load | Verify tip text is readable |
| UI-04 | Fade transition | Loading screen fades out (1.5s); scene fades in | Fade interrupted by rapid refresh → no broken state | ✅ Seamless transition; no white flash; no black screen | Refresh page during fade |
| UI-05 | Error state | Asset fails to load → loading screen shows error or retries | Critical asset fails → graceful fallback or error message | ✅ No infinite loading; user informed if broken | Simulate 404 on critical asset |
| UI-06 | Reduced motion | `prefers-reduced-motion: reduce` → instant or simplified transition | Loading screen still visible; just no fancy animations | ✅ Content loads; user can proceed | Enable reduced motion; test load |

### 5.2 Interaction Prompt

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-07 | Prompt appearance | "[E] Interact — {title}" appears near center, 20% from bottom | Long title → text truncated or wrapped gracefully | ✅ Prompt visible and readable; not blocking center | Test with very long interactable title |
| UI-08 | Prompt fade in | 200ms fade + scale from 0.95 to 1 | Player rapidly enters/exits range → prompt doesn't flicker | ✅ Smooth fade; no flicker | Oscillate at boundary; watch prompt |
| UI-09 | Prompt fade out | 150ms fade out when leaving range | Player leaves range while prompt fading in → reverse smoothly | ✅ Clean disappear; no ghosting | Walk away from interactable |
| UI-10 | Prompt position | Fixed position; doesn't follow mouse | Player orbits camera → prompt stays at screen position | ✅ Position stable regardless of camera angle | Orbit camera while prompt visible |
| UI-11 | Prompt style | Pill shape, glassmorphism, white text, border glow | High contrast mode → prompt still readable | ✅ Meets WCAG AA contrast; visible on all backgrounds | Test on bright and dark backgrounds |
| UI-12 | Multiple prompts | Only one prompt visible at a time | Two interactables in range → nearest shown | ✅ Single prompt; correct title | Place two interactables in range |
| UI-13 | Prompt hidden during panel | Panel open → prompt disappears | Prompt reappears when panel closes (if still in range) | ✅ No prompt overlap with panel | Open panel while prompt visible |

### 5.3 Panels (All Types)

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-14 | Panel open animation | GSAP: scale 0.95→1, opacity 0→1, 400ms, `power2.out` | Rapid open/close → animation doesn't queue infinitely | ✅ Smooth open; no jitter; no snap | Open and close panel 10 times rapidly |
| UI-15 | Panel close animation | GSAP: reverse of open, 300ms | Close while content is still loading → closes cleanly | ✅ Smooth close; panel unmounted after animation | Close panel immediately after opening |
| UI-16 | Panel backdrop | Dark overlay (50% opacity) behind panel | Click overlay → panel closes | ✅ Overlay visible; click-to-close works | Click overlay area |
| UI-17 | Panel scroll | Content exceeds height → scrollable with custom scrollbar | Scroll to bottom → all content reachable; no truncation | ✅ Custom scrollbar visible; scrolls smoothly | Open each panel; scroll to bottom |
| UI-18 | Panel close button | X button top-right; 32px hit area | Click X → panel closes; hover → subtle scale | ✅ Hit area ≥ 32px; hover visible; click works | Test close button on all panels |
| UI-19 | Escape to close | Escape key closes any open panel | Multiple panels (theoretically) → all close | ✅ Escape closes active panel; no crash | Open panel; press Escape |
| UI-20 | Panel focus trap | Tab cycles within panel; doesn't escape to world | Tab on last element → cycles to first element | ✅ Focus trap active while panel open | Tab through all focusable elements in panel |
| UI-21 | Panel focus on open | Panel opens → focus moves to close button or header | Screen reader announces panel open | ✅ Focus management correct; SR announcement | Test with keyboard only; verify focus |
| UI-22 | Panel focus on close | Panel closes → focus returns to trigger element | Trigger element no longer exists → focus to body | ✅ Focus restoration correct | Open panel from Timeline Wall; close; verify focus |
| UI-23 | Panel responsive | Panel readable at 1366×768, 1920×1080, 2560×1440 | Ultra-wide (3440×1440) → panel not too small | ✅ Panel width adapts; text readable; no overflow | Resize browser to each resolution |
| UI-24 | Panel overflow | Content wider than panel → horizontal scroll or wrap | Long URL in GitHub link → wraps or truncates with ellipsis | ✅ No horizontal overflow; URLs handled gracefully | Test with very long project description |
| UI-25 | Building-specific panel styling | Hall of Origins = warm; AI Lab = cool; etc. | Panel style matches building's color theme | ✅ Each panel type has distinct accent color | Open each panel; verify color theme |
| UI-26 | Panel content loading | Content loads from data file → renders within 100ms | Large data file → skeleton shimmer shown | ✅ No blank panel; no placeholder text; skeleton if needed | Throttle CPU 4x; verify loading state |

### 5.4 About Panel

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-27 | Bio section | Large text, leading-relaxed, warm tone | Very long bio → scrollable; no truncation | ✅ Bio readable; emotional; not resume-like | Read bio aloud; verify tone |
| UI-28 | Timeline section | Vertical line with dots; years bold; events described | 1 event or 20 events → layout handles both | ✅ Timeline scrollable; all events visible | Add 20 timeline items; verify layout |
| UI-29 | Education section | Cards with institution, degree, year, highlights | No education entries → "Education details coming soon" | ✅ All cards visible; highlights as bullets | Remove all education; verify empty state |
| UI-30 | Interests section | Tag cloud; pills; hover subtle glow | Many interests → wrap to multiple lines | ✅ Tags wrap gracefully; all visible | Add 20 interests; verify wrapping |
| UI-31 | Goals section | Inspirational list; numbered | Goals render as motivational, not boastful | ✅ Tone inspiring; not arrogant | Read goals aloud; verify tone |
| UI-32 | Section scroll on interact | Timeline Wall opens → panel scrolled to Timeline section | Photo Wall opens → panel scrolled to Bio section | ✅ Correct section visible when panel opens | Interact with each display; verify scroll position |

### 5.5 Skills Panel

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-33 | Tab navigation | 5 tabs; active tab has cyan underline | Switch tabs rapidly → content updates correctly | ✅ Active tab indicator correct; content matches tab | Switch between all 5 tabs rapidly |
| UI-34 | Skill bars | Animated fill on tab switch; gradient dark to cyan | 0% or 100% proficiency → bar handles extremes | ✅ All bars animate; no overflow; no negative width | Test with 0%, 50%, 100% values |
| UI-35 | Tech stack badges | Pills with technology names; color accent per lab | Very long tech name → wraps or truncates | ✅ All badges visible; readable; no overlap | Add very long technology name |
| UI-36 | Highlights | Bullet list with check icons | No highlights → section hidden or "No highlights yet" | ✅ All highlights visible; check icons present | Remove highlights; verify empty state |
| UI-37 | Tab keyboard nav | 1-5 keys jump to tab; arrow keys navigate tabs | Tab key → focus moves between tabs and content | ✅ Keyboard navigation works for all tabs | Test with keyboard only |

### 5.6 Project Panel

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-38 | Project carousel | Swipe/drag on touch; arrows on desktop | Single project → no carousel arrows | ✅ Carousel works; dots indicate position; wrap around | Test with 1 project and 5 projects |
| UI-39 | Image gallery | Grid of images; lazy loaded; alt text | No images → placeholder gradient with project name | ✅ Placeholder shown when no images; alt text on all images | Remove images from project data |
| UI-40 | GitHub CTA | Prominent button; opens GitHub in new tab | Invalid GitHub URL → error message or "Coming Soon" | ✅ All valid URLs open correctly; invalid URLs handled gracefully | Test with invalid URL |
| UI-41 | Tech stack | Row of TechStackBadge components | Many technologies → wrap to multiple lines | ✅ All technologies visible; no overflow | Add 15 technologies to one project |
| UI-42 | Features list | Bullet list with check icons; colored accent | No features → "Features coming soon" | ✅ All features visible; check icons present | Remove features; verify empty state |
| UI-43 | Filter bar | Filter projects by category (All, Web, AI, Mobile, Open Source) | Category with no projects → empty state message | ✅ Filter changes displayed projects; counts correct | Apply each filter; verify results |

### 5.7 Achievement Panel

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-44 | Filter tabs | All / Awards / Certificates / Competitions / Internships / Milestones | Filter to empty category → "No achievements in this category" | ✅ All filters work; counts update | Apply each filter; verify count |
| UI-45 | Achievement cards | Icon, title, date, description, impact statement | Very long description → card expands; no truncation | ✅ All cards visible; impact statement highlighted | Add very long description |
| UI-46 | Card hover | Subtle lift + gold glow border | Hover on mobile → tap to expand (if applicable) | ✅ Hover visible on desktop; no hover on mobile | Test hover on all cards |
| UI-47 | Load more | "Showing X of Y" + Load More button | All achievements fit in view → no Load More button | ✅ Pagination works; count accurate | Test with 3 and 20 achievements |
| UI-48 | New/Unread badge | Gold glow border for recently added achievements | Badge disappears after 24 hours (or on first view) | ✅ Badge visible for new achievements | Add new achievement; verify badge |

### 5.8 Vision Panel

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-49 | Roadmap timeline | Vertical timeline with years and milestones | Future years without milestones → "Coming soon" | ✅ All milestones visible; timeline scrollable | Add 10 milestones; verify layout |
| UI-50 | Startup Studio cards | Project cards with status badge (color-coded) | No startup ideas → "Exploring new ideas..." | ✅ Status badges correct color; cards readable | Remove all startups; verify empty state |
| UI-51 | Vision Board | Inspirational grid; large typography; 5-year and 10-year sections | No goals → "The future is being written..." | ✅ All goals visible; typography large and readable | Remove all goals; verify empty state |
| UI-52 | Contact CTA section | Email, LinkedIn, Resume Download buttons prominently displayed | Resume URL not set → "Resume coming soon" button | ✅ All buttons visible; styled as primary/secondary | Remove resume URL; verify fallback |
| UI-53 | Email link | Click → `mailto:` opens email client | `mailto:` blocked by browser → fallback message | ✅ mailto works on supported browsers; fallback on others | Test email link on Chrome, Firefox, Safari |
| UI-54 | LinkedIn link | Click → opens LinkedIn profile in new tab | Profile not set → "Coming soon" | ✅ Opens in `_blank`; correct profile URL | Test LinkedIn link |
| UI-55 | Resume download | Click → downloads PDF; shows download progress | PDF not available → "Coming soon" with notification | ✅ Download starts; file name correct; no crash | Test resume download |

### 5.9 HUD & Overlays

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-56 | Controls hint | Bottom-left: "WASD — Move | Shift — Run | Mouse — Camera" | Screen very small → hint may be hidden or simplified | ✅ Hint visible on desktop; not intrusive | Verify hint at 1366×768 |
| UI-57 | Hint fade | Hint fades after 10 seconds of gameplay | Mouse movement → hint reappears briefly | ✅ Fades out; reappears on mouse move; fades again | Wait 10s; move mouse; verify |
| UI-58 | Hint non-blocking | `pointer-events: none` on container; doesn't block canvas | Click through hint area → canvas receives click | ✅ Canvas interactions work through hint area | Click on world where hint overlaps |
| UI-59 | Minimap (if implemented) | Top-right; shows player position, building icons | Minimap toggle (Tab) → show/hide | ✅ Minimap accurate; player position updates; buildings marked | Toggle minimap; verify accuracy |
| UI-60 | Easter egg toast | Bottom-right; "Easter Egg Found! X/15"; 3 seconds | Multiple eggs found rapidly → toasts queue or replace | ✅ Toast visible; auto-dismisses; no stack overflow | Find 5 eggs rapidly; verify toasts |
| UI-61 | Error fallback | "Something went wrong. Please refresh." + reload button | Error in panel → panel shows fallback; not blank screen | ✅ No blank screens anywhere; graceful fallbacks | Force React error; verify fallback |
| UI-62 | Settings panel | Audio sliders, mute toggle, music toggle | Settings persist after reload | ✅ All controls work; values persist in localStorage | Change settings; reload; verify |

### 5.10 Visual Design Compliance

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| UI-63 | Glassmorphism | Panels have `bg-white/10 backdrop-blur-xl` | Browser doesn't support backdrop-blur → solid fallback | ✅ Panels visible on all modern browsers | Test on Firefox, Safari, Chrome |
| UI-64 | Typography | Geist font; correct sizes per UI-BIBLE | Font fails to load → system sans-serif fallback | ✅ Text readable; correct hierarchy; no layout shift | Block Geist font; verify fallback |
| UI-65 | Color contrast | Text ≥ 4.5:1 against background; large text ≥ 3:1 | Glassmorphism reduces contrast → still meets AA | ✅ All text meets WCAG AA contrast | Use contrast checker tool on all panels |
| UI-66 | Spacing | 4px base unit; consistent padding and margins | Content overflow → spacing doesn't break | ✅ Consistent spacing throughout all panels | Measure padding on all panels |
| UI-67 | Animation timing | Micro: 150ms; Panel: 350ms; Camera: 600ms; Cinematic: 800ms | Animation interrupted → no visual glitch | ✅ All animations match MOTION-DESIGN-BIBLE specs | Time animations with stopwatch |
| UI-68 | Easing curves | `apple.smooth`, `apple.enter`, `apple.exit` as specified | Linear easing used → flag and fix | ✅ No linear easing on UI animations (except ambient) | Search code for `ease: 'linear'` in UI |

---

## 6. Performance Testing

> **Scope:** Frame rate, draw calls, memory, load times, asset streaming. Target: 60 FPS on integrated graphics.

---

### 6.1 Frame Rate

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PERF-01 | Idle FPS | Player stands still in courtyard → 60 FPS | Many particles visible → still 60 FPS | ✅ 60 FPS ± 2 when idle | Stand in courtyard for 30s; log FPS |
| PERF-02 | Walk FPS | Player walks through campus → 60 FPS | Walking through dense tree area → 60 FPS | ✅ 60 FPS ± 2 during walk | Walk full Golden Path; log FPS |
| PERF-03 | Sprint FPS | Player sprints through campus → 60 FPS | Sprinting through all buildings rapidly → 60 FPS | ✅ 60 FPS ± 2 during sprint | Sprint full campus loop; log FPS |
| PERF-04 | Orbit FPS | Camera orbits while moving → 60 FPS | Rapid orbit + zoom + sprint → 60 FPS | ✅ 60 FPS ± 2 during complex camera movement | Orbit + zoom + sprint simultaneously |
| PERF-05 | Panel open FPS | Panel opens → 3D world pauses or continues; FPS stable | Complex panel (Skills with 5 tabs) → no FPS drop | ✅ No FPS drop when panel opens/closes | Open and close each panel; log FPS |
| PERF-06 | Interior FPS | Inside any building → 60 FPS | AI Lab with hologram + LEDs + 5 terminals → 60 FPS | ✅ 60 FPS in all buildings | Visit each building; log FPS |
| PERF-07 | Low-end device | Intel Iris Xe or equivalent → 60 FPS | Very low-end (Intel UHD) → may drop to 45; monitor | ✅ 60 FPS on target hardware; ≥ 45 FPS on low-end | Test on oldest available hardware |
| PERF-08 | High-end device | RTX 3060+ → 60 FPS with higher DPR | GPU not maxed out; headroom for future effects | ✅ 60 FPS with DPR 2; no unnecessary GPU usage | Test on high-end hardware; check GPU usage |

### 6.2 Draw Calls

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PERF-09 | Draw call budget | Total draw calls < 300 at all times | All buildings visible + player + props → still < 300 | ✅ `renderer.info.calls` < 300 | Check draw calls at worst-case camera angle |
| PERF-10 | Instancing benefit | Trees, benches, lamps use `<Instances>` → reduced draw calls | Before/after instancing → draw calls drop significantly | ✅ Instanced props reduce draw calls by ≥ 50% | Compare draw calls with/without instancing |
| PERF-11 | Building LOD | Distant buildings (> 40m) → simplified geometry | LOD transition → no visible pop | ✅ Draw calls reduce when buildings are distant | Check draw calls at max zoom vs close up |
| PERF-12 | Panel draw calls | Panel open → draw calls don't increase (it's HTML overlay) | Complex panel with many elements → no impact on 3D | ✅ 3D draw calls unaffected by panel state | Open panel; check 3D draw calls |

### 6.3 Triangle & Geometry Budget

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PERF-13 | Triangle budget | Total triangles < 1,000,000 | All buildings + interiors + props → count triangles | ✅ `renderer.info.triangles` < 1,000,000 | Check triangle count at spawn |
| PERF-14 | GLB optimization | GLB files compressed with Draco/Meshopt | Uncompressed GLB → triangle count same but file size larger | ✅ GLB files < 5MB each | Check file sizes of all GLB assets |
| PERF-15 | Geometry merging | Static campus meshes merged where possible | Merged meshes → fewer draw calls; same triangles | ✅ Campus ground is single mesh or merged | Inspect campus geometry in SpectorJS |

### 6.4 Texture & Memory Budget

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PERF-16 | Texture size | Max texture 2048×2048; preferred 1024×1024 | 4K texture loaded → downscaled or rejected | ✅ No texture > 2048px | Check all texture dimensions |
| PERF-17 | Texture format | `.webp` or `.ktx2` for all textures | `.png` or `.jpg` used → compress or convert | ✅ All textures compressed; total texture memory < 100MB | Check texture memory in Chrome DevTools |
| PERF-18 | Texture reuse | Same material reused across multiple meshes | Each mesh creating new material → memory leak | ✅ Material instances counted; no duplicates | Inspect materials in SpectorJS |
| PERF-19 | Memory leak | Play for 10 minutes → memory usage stable | Rapidly open/close panels → no memory accumulation | ✅ No JS heap growth > 20MB over 10 minutes | Profile memory over 10-minute session |
| PERF-20 | GPU memory | GPU memory usage < 500MB | Many high-res textures → monitor GPU memory | ✅ GPU memory reasonable; no crashes | Check GPU memory in Chrome Task Manager |

### 6.5 Load Times

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PERF-21 | Initial load | < 5 seconds on decent connection (50 Mbps) | Slow connection (3G) → loading screen shows progress | ✅ Time to interactive < 5s | Measure with Lighthouse |
| PERF-22 | Asset preload | Critical assets (player, ground, gate) preload first | Non-critical assets (building interiors) load on demand | ✅ Player can move within 5 seconds; interiors stream later | Throttle to 3G; verify playable time |
| PERF-23 | Panel load | Panel content loads from data → instant (< 100ms) | Large panel (Vision with many sections) → still < 200ms | ✅ No perceptible delay when opening panel | Time panel open with `performance.now()` |
| PERF-24 | Building interior stream | Approach building → interior loads; < 2 seconds | Rapidly approach/leave multiple buildings → no queue overflow | ✅ Interior visible within 2s of approach | Time interior appearance for each building |
| PERF-25 | Bundle size | Total JS bundle < 2MB (gzipped) | Large dependencies → tree-shake or split | ✅ Bundle size checked with `@next/bundle-analyzer` | Run `next build` and check bundle size |

### 6.6 Lights

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| PERF-26 | Light budget | < 8 dynamic lights active at any time | All buildings with interior lights → still < 8 | ✅ `renderer.info.lights` < 8 | Count visible lights in worst case |
| PERF-27 | Static shadows | Bake static shadows where possible (`<BakeShadows>`) | Dynamic shadows on everything → performance drop | ✅ Only player and key props cast dynamic shadows | Inspect shadow map updates |
| PERF-28 | Shadow quality | Shadow map 2048×2048 for directional light | Lower shadow map → blocky shadows; higher → GPU cost | ✅ Shadows look good; not blocky; not expensive | Visually inspect shadows at all times |

---

## 7. Browser Compatibility

> **Scope:** Chrome, Firefox, Safari, Edge. Desktop primary. Mobile deferred to post-MVP.

---

### 7.1 Chrome (Primary)

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| BC-01 | Latest stable | Full feature support; 60 FPS | Chrome 120+ → all features work | ✅ All tests pass on Chrome latest | Run full test suite |
| BC-02 | One version back | Full feature support; 60 FPS | Chrome 119 → still works; no deprecated APIs | ✅ All tests pass on Chrome N-1 | Run full test suite on Chrome 119 |
| BC-03 | WebGL 2.0 | Canvas uses WebGL 2.0 context | WebGL 2.0 unavailable → graceful fallback to 1.0 | ✅ `gl instanceof WebGL2RenderingContext` | Check `chrome://gpu` for WebGL 2 support |
| BC-04 | DevTools | Performance profiler works; no errors in console | Warnings acceptable if documented; errors = FAIL | ✅ Zero red errors in console | Open DevTools; check Console tab |
| BC-05 | Extensions | No required browser extensions | WebGL blocked by extension → user informed | ✅ Works without any extensions | Test in incognito mode |

### 7.2 Firefox

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| BC-06 | Latest stable | Full feature support; 60 FPS | Firefox has different WebGL implementation → test thoroughly | ✅ All critical tests pass on Firefox latest | Run full test suite |
| BC-07 | Privacy mode | Tracking protection may block some resources | CDN resources blocked → fallbacks load | ✅ No broken assets in privacy mode | Test in Firefox private window |
| BC-08 | Performance | Firefox may have different performance characteristics | FPS lower than Chrome → acceptable if ≥ 50 FPS | ✅ ≥ 50 FPS on equivalent hardware | Compare FPS on same machine |
| BC-09 | Console errors | No errors; minimal warnings | Firefox-specific warnings → document | ✅ Zero red errors | Check Console tab |

### 7.3 Safari

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| BC-10 | Latest stable (macOS) | Full feature support; 60 FPS | Safari has strict WebGL limits; may need workarounds | ✅ All critical tests pass on Safari latest | Run full test suite on macOS |
| BC-11 | Safari iOS (deferred) | Mobile not MVP; basic functionality if tested | Touch controls not implemented → may not work | ⚠️ Mobile deferred to post-MVP; document | If tested: verify basic load |
| BC-12 | WebGL support | Safari may disable WebGL in power-saving mode | WebGL disabled → user sees message, not blank screen | ✅ Graceful fallback if WebGL unavailable | Disable WebGL in Safari; verify message |
| BC-13 | Backdrop blur | Safari may have different backdrop-filter support | `-webkit-backdrop-filter` prefix may be needed | ✅ Glassmorphism works on Safari | Visually inspect panels on Safari |
| BC-14 | Console errors | No errors; minimal warnings | Safari-specific console messages → document | ✅ Zero red errors | Check Console tab |

### 7.4 Edge

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| BC-15 | Latest stable | Full feature support; 60 FPS | Edge is Chromium-based → should match Chrome closely | ✅ All tests pass on Edge latest | Run full test suite |
| BC-16 | Enterprise mode | Strict security policies may block certain features | CSP headers → may block inline scripts | ✅ Works with reasonable CSP | Test with strict CSP if possible |
| BC-17 | Console errors | No errors | Edge-specific warnings → document | ✅ Zero red errors | Check Console tab |

### 7.5 Cross-Browser Consistency

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| BC-18 | Visual parity | Campus looks identical across browsers | Font rendering differences → acceptable if subtle | ✅ Visual differences documented; no broken layouts | Side-by-side screenshot comparison |
| BC-19 | Performance parity | FPS within 10% across browsers on same hardware | Firefox slower → acceptable if ≥ 50 FPS | ✅ No browser is significantly slower | Benchmark FPS on all browsers |
| BC-20 | Feature parity | All MVP features work on all browsers | Safari may lack one minor feature → document workaround | ✅ All MVP features functional everywhere | Feature checklist per browser |
| BC-21 | Keyboard consistency | WASD, Shift, E, Escape work identically | macOS key repeat → may cause duplicate input | ✅ No OS-specific input issues | Test keyboard on Windows and macOS |

---

## 8. Accessibility Testing

> **Scope:** Keyboard navigation, screen reader, focus management, contrast, reduced motion, text scaling. WCAG 2.1 AA target.

---

### 8.1 Keyboard Navigation

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-01 | Movement keys | WASD moves player without mouse | Modifier keys (Caps Lock) → no interference | ✅ Player fully controllable via keyboard | Play for 5 minutes without mouse |
| A11Y-02 | Interaction key | E triggers interaction when prompt visible | E key on different keyboard layouts → works (WASD may not) | ✅ E works consistently; documented for non-QWERTY | Test on QWERTY and AZERTY |
| A11Y-03 | Panel navigation | Tab cycles through all interactive elements in panel | Tab on last element → cycles to first (focus trap) | ✅ Focus trap active while panel open; no escape to world | Tab through all panels with keyboard only |
| A11Y-04 | Panel close | Escape closes any open panel | Multiple panels open → all close | ✅ Escape closes panel from any focus position | Open panel; press Escape from various focus positions |
| A11Y-05 | Focus visibility | All interactive elements have visible focus ring | Focus ring color: `#00d4ff` (cyan) or system default | ✅ Focus ring visible on all buttons, links, tabs, inputs | Tab through every interactive element; screenshot |
| A11Y-06 | Focus order | Focus order follows visual order (top to bottom, left to right) | Complex panel layout → focus order still logical | ✅ Logical tab order; no jumping around | Tab through Skills Panel with tabs; verify order |
| A11Y-07 | Skip link | Skip to content link available (if applicable) | Skip link visible only on focus | ✅ Skip link works; takes user to main content | Tab from page load; verify skip link |
| A11Y-08 | Keyboard shortcuts | ? key shows controls help overlay | Help overlay → keyboard navigable; Escape closes | ✅ Help overlay accessible and informative | Press ? key; verify overlay |
| A11Y-09 | Minimap toggle | Tab key toggles minimap (if implemented) | Minimap toggle doesn't interfere with panel focus | ✅ Minimap toggle works without breaking focus | Toggle minimap while panel is open |
| A11Y-10 | No keyboard traps | User can always exit any state with keyboard | Game stuck in some mode → Escape or Tab always exits | ✅ No dead ends; always an exit path | Try to get stuck in every state |

### 8.2 Screen Reader

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-11 | Panel announcements | Panel opens → SR announces "[Panel Title] panel opened" | Rapid panel open/close → SR announces each change | ✅ SR announces all panel open/close events | Test with NVDA/VoiceOver; listen to announcements |
| A11Y-12 | Building entry announcements | Enter building → SR announces "Entering [Building Name]" | Building has no name → SR announces "Entering building" | ✅ All buildings announced on entry | Enter each building with SR active |
| A11Y-13 | Interaction announcements | Near interactable → SR announces "[Object] is now interactable" | Multiple interactables nearby → nearest announced | ✅ SR announces nearest interactable only | Approach interactable with SR active |
| A11Y-14 | Panel content | All panel text readable by SR | Decorative elements (icons) → `aria-hidden="true"` | ✅ No `aria-hidden` on meaningful content; all text readable | Run SR through all panels |
| A11Y-15 | Landmark roles | Panel has `role="dialog"` and `aria-modal="true"` | Multiple panels → each has correct role | ✅ All panels have correct ARIA roles | Inspect HTML with axe DevTools |
| A11Y-16 | Heading hierarchy | Logical heading levels (h1 → h2 → h3) | Panel opens → heading level starts correctly | ✅ No skipped heading levels | Run axe DevTools heading audit |
| A11Y-17 | Image alt text | All images have descriptive alt text | Decorative images → `alt=""` or `aria-hidden` | ✅ No missing alt attributes | Run axe DevTools image audit |
| A11Y-18 | Link text | All links have descriptive text | "Click here" or "Read more" → replaced with descriptive text | ✅ All links describe destination | Run axe DevTools link text audit |
| A11Y-19 | Live regions | Dynamic content (toast, loading) uses `aria-live` | Too many live updates → SR doesn't spam | ✅ `aria-live="polite"` used; no `aria-live="assertive"` spam | Trigger multiple toasts; verify SR behavior |
| A11Y-20 | SR + 3D world | 3D world itself may not be fully SR-navigable | SR user can still access all content via panels | ✅ All portfolio content accessible without 3D exploration | Navigate entire portfolio with keyboard only |

### 8.3 Visual Accessibility

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-21 | Contrast ratio | Text ≥ 4.5:1; large text ≥ 3:1; UI components ≥ 3:1 | Glassmorphism reduces contrast → still meets minimum | ✅ All text meets WCAG AA; no exceptions | Run axe DevTools contrast audit |
| A11Y-22 | Color independence | Information never conveyed by color alone | Status indicators use icon + color, not just color | ✅ All statuses have icon or text label | Test with color-blind simulation |
| A11Y-23 | Focus indicators | Focus ring visible on all interactive elements | Focus ring same color as background → fails | ✅ Focus ring always visible; ≥ 3:1 contrast against background | Tab through all elements; screenshot focus states |
| A11Y-24 | Text scaling | 200% browser zoom → UI still usable | Panels may scroll more; text doesn't overflow | ✅ All content readable at 200% zoom | Set browser zoom to 200%; verify all panels |
| A11Y-25 | High contrast mode | Windows high contrast → UI adapts | Glassmorphism may disappear → content still visible | ✅ Content visible and readable in high contrast | Enable Windows High Contrast; verify |
| A11Y-26 | Minimum text size | No text smaller than 11px (per UI-BIBLE) | Micro labels at 11px → readable on high-DPI screens | ✅ All text ≥ 11px; body text ≥ 14px | Check computed font sizes across UI |

### 8.4 Motor Accessibility

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-27 | Target size | All interactive elements ≥ 44×44px on touch; ≥ 32×32px on desktop | Small close button (X) → hit area expanded to 32px | ✅ No interactive element smaller than minimum | Measure all buttons, links, tabs |
| A11Y-28 | No time limits | No interaction requires completion within a time limit | If time limit exists → user can extend or pause | ✅ No time-critical interactions | Verify no timers on any interaction |
| A11Y-29 | Click alternatives | All mouse actions achievable via keyboard | Drag to orbit → arrow keys or alternative method | ✅ No mouse-only interactions (except camera orbit, which is optional) | Complete full experience without mouse |
| A11Y-30 | Error recovery | Easy to undo mistakes | Accidentally close panel → can reopen immediately | ✅ All actions reversible; no irreversible actions | Close panel; reopen; verify same state |

### 8.5 Cognitive Accessibility

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-31 | Clear language | All text simple, direct, no jargon | Technical terms → explained or contextual | ✅ Text readable at 8th-grade level | Run text through readability checker |
| A11Y-32 | Consistent patterns | Same UI patterns throughout | One panel uses X to close; another uses Escape only → inconsistent | ✅ All panels close the same way; all tabs work the same way | Compare all panels for consistency |
| A11Y-33 | Feedback clarity | All actions have clear feedback | Button click → visual feedback; interaction → prompt | ✅ Every action has visible or audible feedback | Test every button and interaction |
| A11Y-34 | Error messages | Friendly, helpful, with recovery path | Technical error → user-friendly message | ✅ No cryptic error messages; all errors have "try again" or "refresh" | Force errors; verify messages |
| A11Y-35 | Predictable navigation | Player always knows where they are and how to proceed | Lost in world → environmental cues guide back | ✅ Wayfinding cues visible; campus small enough to not get lost | Ask playtester: "Do you know where you are?" |

### 8.6 Reduced Motion

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-36 | `prefers-reduced-motion` | CSS `animation-duration: 0.01ms` for all UI | GSAP animations → must also respect this preference | ✅ All UI animations disabled or simplified | Enable reduced motion; verify all animations |
| A11Y-37 | Camera lag disabled | Reduced motion → camera follows player directly (no lag) | Camera may feel "robotic" but still functional | ✅ Camera functional without lag | Enable reduced motion; test camera |
| A11Y-38 | Panel transitions | Reduced motion → instant open/close (no slide/fade) | Panel still functional; just no animation | ✅ Panels open/close instantly; content readable | Enable reduced motion; open all panels |
| A11Y-39 | Dust particles | Reduced motion → ambient particles disabled | Particles may cause motion sickness → disabled | ✅ No particle animations in reduced motion | Enable reduced motion; verify no particles |
| A11Y-40 | Loading screen | Reduced motion → simple progress bar; no fancy transitions | Loading screen still provides feedback | ✅ Loading screen functional; just minimal animation | Enable reduced motion; reload page |
| A11Y-41 | Functional animations | Loading spinners, progress bars → still animate | Only decorative/ambient animations are disabled | ✅ Functional animations (loading) still work | Enable reduced motion; verify loading spinner |

### 8.7 Color Blind Accessibility

| ID | Test Case | Expected Behaviour | Edge Cases | Acceptance Criteria | Regression Checklist |
|----|-----------|-------------------|------------|---------------------|----------------------|
| A11Y-42 | Protanopia simulation | Red-blind user can distinguish all building colors | Red and green building colors may look similar | ✅ Building identity conveyed by shape + label, not just color | Run simulation in Chrome DevTools |
| A11Y-43 | Deuteranopia simulation | Green-blind user can distinguish all UI states | Green success and red error may look similar | ✅ Icons + text always accompany color | Run simulation in Chrome DevTools |
| A11Y-44 | Tritanopia simulation | Blue-blind user can read all text | Blue links and gray text may look similar | ✅ Underline or icon accompanies link color | Run simulation in Chrome DevTools |
| A11Y-45 | Achromatopsia | Complete color blindness → all info still accessible | All color coding → has icon or text equivalent | ✅ Works without any color perception | Test in grayscale mode |

---

## 9. Regression Checklist (Quick Reference)

> **Run this checklist before every commit.** It takes ~5 minutes and catches 80% of regressions.

### 9.1 Quick Smoke Test (2 minutes)

```
□ [ ] Site loads without console errors
□ [ ] Player spawns at entrance, on ground, facing North
□ [ ] WASD moves player; Shift runs; no flying
□ [ ] Camera follows smoothly; no wall clipping
□ [ ] Approach Timeline Wall → "[E] Interact" prompt appears
□ [ ] Press E → AboutPanel opens → content readable
□ [ ] Press Escape → panel closes → player moves again
□ [ ] FPS stays at 60 in courtyard
□ [ ] All 5 building exteriors visible from courtyard center
```

### 9.2 Panel Regression (2 minutes)

```
□ [ ] AboutPanel: Bio + Timeline + Education + Interests + Goals all visible
□ [ ] SkillsPanel: 5 tabs; all tech stacks visible; tab switch works
□ [ ] ProjectPanel: 5 projects; GitHub links open; carousel works
□ [ ] AchievementPanel: 5+ achievements; filter works
□ [ ] VisionPanel: Contact CTA visible; email link works
□ [ ] All panels close with Escape, X, and overlay click
□ [ ] Panel open/close animations smooth (no snap, no glitch)
```

### 9.3 Building Regression (1 minute)

```
□ [ ] Hall of Origins: 4 displays interactable; interior warm
□ [ ] AI Lab: 5 terminals interactable; hologram visible; blue lighting
□ [ ] Innovation Center: 5 booths interactable; open plan; bright
□ [ ] Achievement Center: pedestals visible; gallery feel
□ [ ] Founder Institute: contact terminal visible; executive feel
□ [ ] No building has visible gaps or missing colliders
```

### 9.4 Code Quality (30 seconds)

```
□ [ ] `npm run build` succeeds with zero errors
□ [ ] TypeScript `strict` mode passes (`npx tsc --noEmit`)
□ [ ] No `any` types in new code (grep for "any")
□ [ ] No `console.log` left in production code (grep for "console.log")
□ [ ] No `debugger` statements (grep for "debugger")
□ [ ] Git diff reviewed; no accidental file changes
```

---

## 10. Test Results Template

Use this template to record results after each test run. Save as `TEST-RESULTS-{DATE}.md`.

```markdown
# Test Results — YYYY-MM-DD

## Tester
Name: ________________
Browser: ________________
OS: ________________
GPU: ________________

## Summary
| Category | Tests | Passed | Failed | Partial |
|----------|-------|--------|--------|---------|
| Unit Tests | 41 | | | |
| Gameplay | 46 | | | |
| Camera | 27 | | | |
| Player | 32 | | | |
| UI | 68 | | | |
| Performance | 28 | | | |
| Browser | 21 | | | |
| Accessibility | 45 | | | |
| **TOTAL** | **308** | | | |

## Critical Failures (Block Release)
| ID | Test Case | Severity | Notes |
|----|-----------|----------|-------|
| | | | |

## Known Issues (Non-Blocking)
| ID | Test Case | Priority | Notes |
|----|-----------|----------|-------|
| | | | |

## Regression Checklist
□ Quick Smoke Test (2 min) — Result: PASS / FAIL
□ Panel Regression (2 min) — Result: PASS / FAIL
□ Building Regression (1 min) — Result: PASS / FAIL
□ Code Quality (30 sec) — Result: PASS / FAIL

## Playtester Quotes
> "________________"

## Signed Off
□ All critical tests pass
□ No blockers
□ Ready to commit / deploy

Tester Signature: ________________
Date: ________________
```

---

## 11. Testing Tools & Environment

| Tool | Purpose | How to Use |
|------|---------|------------|
| Chrome DevTools | FPS, draw calls, memory, console | Performance tab → record 30s; Console tab → check errors |
| SpectorJS | WebGL draw calls, shaders, textures | Install extension; capture frame; inspect |
| axe DevTools | Accessibility audit | Install extension; run on page; fix violations |
| Lighthouse | Performance, accessibility, best practices | Run in DevTools → Lighthouse tab |
| React DevTools | Component tree, profiler | Install extension; record render performance |
| `npx tsc --noEmit` | TypeScript type checking | Run in terminal; fix all errors |
| `@next/bundle-analyzer` | Bundle size analysis | `npm run analyze`; inspect output |
| NVDA / VoiceOver | Screen reader testing | Enable SR; navigate with keyboard |
| Chrome DevTools → Rendering → Color Blindness | Color blindness simulation | Enable each simulation; verify visibility |

---

## 12. Revision History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | — | Initial creation — 308 test cases across 8 categories | AI Agent |

---

*End of QA Test Plan. Test everything. Trust nothing. Ship quality. 🎓*
