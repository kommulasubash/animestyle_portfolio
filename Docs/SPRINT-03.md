# Sprint 03 — Interactions & Hall of Origins

> **Duration:** 2 Weeks (Part-Time)  
> **Theme:** "Discovery Works"  
> **Goal:** The full interaction loop (approach → prompt → press E → panel opens → read → exit). The Hall of Origins is fully built with real content, data-driven architecture, and polished UI panels.

---

## Goals

1. Build the **Interaction Prompt UI** — "[E] Interact" that appears when near interactables.
2. Build the **Panel System** — glassmorphism panels that slide/fade in with GSAP.
3. Build the **Hall of Origins** interior with real content: Timeline, Education, Interests, Goals.
4. Implement the **Portfolio Data Layer** — all content stored in `portfolio/data/` as TypeScript objects.
5. Implement the **AboutPanel** — reads from `portfolio/data/about.ts`, displays beautifully.
6. Implement **panel open/close with camera focus** — when interacting, camera focuses on the object.
7. Add **4 interior interactables** inside Hall of Origins (Timeline Wall, Education Board, Photo Wall, Goals Display).
8. Add **error states and fallback UI** — no blank screens if content fails to load.

---

## Deliverables

| ID | Deliverable | Acceptance Criteria |
|----|-------------|---------------------|
| D1 | `InteractionPrompt.tsx` | Appears when player within 3m of interactable; fades out when leaving; follows object on screen |
| D2 | `useInteractionStore.ts` | Stores `nearestInteractable`, `isInRange`, `activePanel` |
| D3 | `PanelSystem.tsx` | Manages which panel is open; blocks player input while panel is open |
| D4 | `AboutPanel.tsx` | Displays About content; glassmorphism; scrollable; close button |
| D5 | `portfolio/data/about.ts` | Full content: bio, education timeline, interests, goals, personal growth story |
| D6 | `portfolio/types/index.ts` | `AboutData`, `TimelineItem`, `EducationEntry` interfaces |
| D7 | `HallOfOrigins.tsx` v2 | Interior with 4 distinct zones (Timeline, Education, Photo, Goals); warm lighting; dust particles |
| D8 | `TimelineWall.tsx` | 3D display inside Hall of Origins; data-driven from `about.ts` |
| D9 | `EducationBoard.tsx` | 3D display inside Hall of Origins; shows education entries |
| D10 | `PhotoWall.tsx` | 3D display; shows "photos" as textured planes or placeholders |
| D11 | `GoalsDisplay.tsx` | 3D display; shows future goals as text panels |
| D12 | `ErrorFallback.tsx` | Shows if a panel fails to load; "Something went wrong" + reload button |

---

## Dependencies

- Sprint 02 complete (camera, player, buildings, collision, triggers)
- Interaction trigger detection working (console logs enter/exit)
- Zustand store scaffolded
- All building positions locked

---

## Daily Tasks

### Day 1 — Interaction Prompt UI
- [ ] Build `src/ui/prompts/InteractionPrompt.tsx`:
  - Position: near center of screen, slightly above the crosshair
  - Style: pill shape, glassmorphism, "[E] Interact" text
  - Appears: fade in 0.2s when `isInRange === true`
  - Disappears: fade out 0.2s when `isInRange === false`
- [ ] Update `InteractionSystem.tsx` to set `nearestInteractable` in Zustand store
- [ ] Ensure prompt tracks the nearest interactable's screen position (project 3D to 2D using `useThree().camera`)
- [ ] Verify: approach a test object → prompt appears; walk away → disappears
- [ ] Commit: `feat: interaction prompt UI`

### Day 2 — Panel System Architecture
- [ ] Build `src/ui/panels/PanelSystem.tsx`:
  - Reads `activePanel` from Zustand store
  - Renders correct panel component based on `activePanel.type`
  - Disables player movement when panel is open (`setMovementEnabled(false)`)
  - Dark overlay behind panel (50% opacity) to focus attention
- [ ] Build `src/ui/panels/BasePanel.tsx`:
  - Props: `title`, `children`, `onClose`
  - Glassmorphism background: `rgba(255,255,255,0.08)` + `backdrop-blur-xl`
  - Rounded corners: `rounded-2xl`
  - Soft shadow
  - GSAP entry: scale 0.9 → 1.0, opacity 0 → 1, duration 0.4s, ease `power2.out`
  - GSAP exit: reverse
- [ ] Verify: open/close transitions are smooth and premium
- [ ] Commit: `feat: panel system with GSAP transitions`

### Day 3 — Portfolio Data Layer (About)
- [ ] Write `src/portfolio/types/index.ts`:
  ```typescript
  interface TimelineItem { year: string; title: string; description: string; }
  interface EducationEntry { institution: string; degree: string; year: string; highlights: string[]; }
  interface AboutData { bio: string; timeline: TimelineItem[]; education: EducationEntry[]; interests: string[]; goals: string[]; }
  ```
- [ ] Write `src/portfolio/data/about.ts` with full content (all real Subash info)
- [ ] Verify: data validates against types; no `any` used
- [ ] Commit: `feat: portfolio data types and about content`

### Day 4 — AboutPanel Content
- [ ] Build `src/ui/panels/AboutPanel.tsx`:
  - Reads from `portfolio/data/about.ts`
  - Sections: Bio (hero), Timeline (vertical line with dots), Education (cards), Interests (tags), Goals (inspirational list)
  - Scrollable with custom scrollbar
  - Close button top-right (X)
  - Press Escape to close
- [ ] Style: warm, personal, museum-like. Not a resume dump. Emotional storytelling.
- [ ] Verify: content renders correctly; all sections visible; scroll works
- [ ] Commit: `feat: about panel with full content`

### Day 5 — Hall of Origins Interior (Structure)
- [ ] Rebuild `HallOfOrigins.tsx` with interior detail:
  - Grand hallway: width 8, depth 16, height 5
  - Warm wood paneling: dark mahogany planes on walls
  - Arched windows (transparent planes with light shafts)
  - Sunlight beams (Drei `<SpotLight>` or `<Lightformer>` with dust particles)
  - Floor: polished wood texture (or warm color)
  - Ceiling: coffered hint (box grid)
- [ ] Add 4 alcoves along the walls (recessed areas for displays)
- [ ] Add interior collision (only doorway is entrance; walls block player)
- [ ] Verify: interior feels grand and scholarly; warm lighting
- [ ] Commit: `feat: hall of origins interior architecture`

### Day 6 — Hall of Origins Displays (3D)
- [ ] Build `TimelineWall.tsx`: wall-mounted display inside alcove 1
  - Large plane with text headings
  - 3D timeline: spheres connected by a line (positions along wall)
  - Interactable: triggers AboutPanel scrolled to Timeline section
- [ ] Build `EducationBoard.tsx`: glass display case inside alcove 2
  - Planes showing institution names, degrees, years
  - Interactable: triggers AboutPanel scrolled to Education section
- [ ] Build `PhotoWall.tsx`: wall of "photos" (textured planes) inside alcove 3
  - Interactable: triggers AboutPanel scrolled to Bio section
- [ ] Verify: all 3 displays are visually distinct and interactable
- [ ] Commit: `feat: hall of origins interactive displays`

### Day 7 — Goals Display + Camera Focus
- [ ] Build `GoalsDisplay.tsx`: elegant pedestal with glowing text inside alcove 4
  - Text: "The Future" — scrolls through goals with fade transitions
  - Interactable: triggers AboutPanel scrolled to Goals section
- [ ] Implement **camera focus on interact**:
  - When E is pressed, store current camera position/rotation
  - Smoothly animate camera to look at the interactable object (closer, better angle)
  - When panel closes, restore camera to follow player (smooth transition)
- [ ] Verify: camera focus feels cinematic; restore is smooth
- [ ] Commit: `feat: goals display and camera focus on interaction`

### Day 8 — Interaction Loop Polish
- [ ] Full interaction flow test:
  - Approach Timeline Wall → "[E] Interact" appears
  - Press E → camera focuses → AboutPanel opens (scrolled to Timeline)
  - Press Escape → panel closes → camera restores → player can move
- [ ] Add **interaction lock**: while panel is open, WASD is disabled; E is disabled
- [ ] Add **click-outside-to-close**: click dark overlay closes panel
- [ ] Add **animation on interact**: slight glow pulse on the interactable when E is pressed
- [ ] Verify: entire flow takes < 2 seconds; feels responsive
- [ ] Commit: `feat: interaction loop polish`

### Day 9 — Error Handling & Fallbacks
- [ ] Build `src/ui/overlays/ErrorFallback.tsx`:
  - Catches runtime errors in panels
  - Shows friendly message: "This display is being updated. Please try another."
  - Reload button
- [ ] Add loading states for panels: skeleton shimmer while content initializes
- [ ] Add `try/catch` around all data reads from `portfolio/data/`
- [ ] Verify: force an error in data → error fallback shows gracefully
- [ ] Commit: `feat: error handling and fallback states`

### Day 10 — Buffer / Integration / Playtest
- [ ] Full playthrough: spawn → walk to Hall of Origins → enter → interact with all 4 displays → read all content → exit → walk around campus
- [ ] Check: frame rate stays 60 FPS inside the building
- [ ] Check: no light leaks (interior should feel enclosed)
- [ ] Check: all text is readable; no overflow or clipping
- [ ] Deploy preview to Vercel
- [ ] Record a 60-second video of the Hall of Origins experience
- [ ] Document content gaps (if any sections are placeholder text)
- [ ] Commit: `chore: sprint 03 integration and deploy`

---

## Acceptance Criteria

- [ ] Player approaches any interactable → "[E] Interact" prompt appears within 0.2s.
- [ ] Press E → camera smoothly focuses on object → panel opens with GSAP animation.
- [ ] Panel shows real content from `portfolio/data/about.ts`; no placeholder text.
- [ ] Press Escape or click X → panel closes → camera restores → player regains movement.
- [ ] Hall of Origins interior is visually distinct: warm, wood-paneled, scholarly.
- [ ] 4 interactable displays exist inside Hall of Origins, each linking to a different panel section.
- [ ] No blank screens or crashes if data fails; error fallback handles gracefully.
- [ ] Player movement is blocked while any panel is open.
- [ ] Frame rate ≥ 60 FPS inside and outside Hall of Origins.
- [ ] All content is data-driven; no hardcoded text in 3D components or UI components.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Camera focus conflicts with orbit/zoom | High | Disable orbit while panel is open; restore previous state on close |
| Panel content overflows on small screens | Medium | Use `max-h-[80vh] overflow-y-auto`; test on 1366×768 and 1920×1080 |
| Writing all About content takes too long | Medium | Write raw content in Day 3; polish prose in Day 9 buffer. AI can help draft. |
| Interior lighting bleeds outside | Medium | Use `light.castShadow = true` with interior-only shadow planes; or use point lights inside |
| GSAP panel animation feels sluggish | Low | Expose duration in constants; adjust in 5 minutes |

---

## Testing Checklist

- [ ] **Prompt:** Approach Timeline Wall → "[E] Interact" appears. Walk away → disappears.
- [ ] **Interaction:** Press E → prompt disappears, camera moves closer to wall, panel opens.
- [ ] **Panel Content:** AboutPanel shows Bio, Timeline, Education, Interests, Goals sections. All readable.
- [ ] **Panel Close:** Press Escape → panel closes, camera returns, player can move again.
- [ ] **Movement Lock:** While panel is open, WASD does nothing. Camera does not orbit.
- [ ] **Camera Focus:** Focus animation is smooth (0.5s). Restore is smooth.
- [ ] **Interior:** Hall of Origins feels enclosed. Warm light, no harsh shadows. Wood tones visible.
- [ ] **Displays:** 4 displays are visually distinct. Each opens panel to correct section.
- [ ] **Error Handling:** Corrupt a data file → panel shows error fallback, not crash.
- [ ] **Performance:** Inside Hall of Origins, draw calls < 150, FPS ≥ 60.
- [ ] **Data-Driven:** Changing text in `about.ts` updates panel without code changes.

---

## Sprint 03 → Sprint 04 Handoff

**Sprint 04 will receive:**
- Complete interaction system (prompt, E-key, panel, camera focus, close)
- Data-driven architecture proven with About content
- Hall of Origins fully built with 4 interactables
- Panel system reusable for other buildings

**Blockers for Sprint 04:**
- None. If content writing is incomplete, Sprint 04 can continue writing while building Skills/Projects content.
