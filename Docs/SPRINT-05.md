# Sprint 05 — Founder Institute, Achievement Center & Audio

> **Duration:** 2 Weeks (Part-Time)  
> **Theme:** "The Climax & The Soul"  
> **Goal:** The Founder Institute (vision + contact) and Achievement Center (trust building) are built. The audio system is alive. Easter eggs are hidden. The campus feels complete and emotionally resonant.

---

## Goals

1. Build the **Founder Institute** interior — executive penthouse, vision wall, contact terminal, panoramic view.
2. Build the **Achievement Center** interior — gallery wall, certificates, awards, milestones.
3. Create the **Vision Data Layer** (`portfolio/data/vision.ts`) and **VisionPanel**.
4. Create the **Achievements Data Layer** (`portfolio/data/achievements.ts`) and **AchievementPanel**.
5. Implement the **Audio System** — ambient layer (birds, wind), interaction layer (footsteps, UI), music layer (optional toggle).
6. Implement **10+ easter eggs** hidden across the campus.
7. Implement the **contact CTA** — a functional way for visitors to reach out (email link, download resume).
8. Add **campus-wide environmental storytelling** — props, signage, small details that make the world feel lived-in.

---

## Deliverables

| ID | Deliverable | Acceptance Criteria |
|----|-------------|---------------------|
| D1 | `vision.ts` data file | AI Engineer Roadmap, Startup Studio, Vision Board, Innovation Wall content |
| D2 | `achievements.ts` data file | 5+ achievements: certifications, competitions, awards, internships, milestones |
| D3 | `VisionPanel.tsx` | Displays future vision, career roadmap, startup ideas; inspirational tone; contact CTA |
| D4 | `AchievementPanel.tsx` | Gallery of achievements; cards with date, description, impact; prestigious feel |
| D5 | `FounderInstitute.tsx` v2 | Penthouse interior; glass walls; executive desk; horizon view; contact terminal; twilight lighting |
| D6 | `AchievementCenter.tsx` v2 | Gallery hall; white walls; pedestals; spotlights; curved wall; clean and proud atmosphere |
| D7 | `ContactTerminal.tsx` | 3D terminal on executive desk; interact → opens VisionPanel scrolled to Contact section; email link + resume download |
| D8 | `AudioSystem.tsx` | Three audio layers: ambient (birds, wind), interaction (footsteps, UI clicks), music (soft instrumental, optional toggle) |
| D9 | `EasterEgg.tsx` (×10) | 10 hidden easter eggs across campus; each reveals a meaningful detail; some trigger console messages, some open secret panels |
| D10 | `CampusDetails.tsx` | Environmental storytelling props: benches, street lamps, digital notice boards, coffee cups, whiteboards |
| D11 | `AudioSettings.tsx` | Volume sliders for ambient, SFX, music; mute toggle; persists in Zustand + localStorage |
| D12 | `ResumeDownloadButton.tsx` | Inside VisionPanel; downloads PDF resume; prominent CTA styling |

---

## Dependencies

- Sprint 04 complete (AI Lab, Innovation Center, SkillsPanel, ProjectPanel, all data layers)
- Interaction system, PanelSystem, and camera focus proven across 3 buildings
- Zustand store with settings slice
- All 5 core content data types defined

---

## Daily Tasks

### Day 1 — Vision Data & VisionPanel
- [ ] Write `src/portfolio/data/vision.ts`:
  - AI Engineer Roadmap: career vision, skills to acquire, milestones
  - Startup Studio: future products, SaaS ideas, target markets
  - Vision Board: long-term goals (5-year, 10-year)
  - Innovation Wall: ideas being explored, research interests, experimental projects
- [ ] Build `src/ui/panels/VisionPanel.tsx`:
  - Hero: "The Future" with large typography
  - Roadmap: vertical timeline with milestones
  - Startup Studio: project cards with status ("Exploring", "Building", "Launched")
  - Vision Board: inspirational grid with goals
  - Contact CTA section at bottom: email + resume download + LinkedIn link
  - Style: visionary, premium, not boastful. Inspire, don't brag.
- [ ] Verify: all content is real and inspiring; contact CTA is prominent
- [ ] Commit: `feat: vision data and vision panel`

### Day 2 — Founder Institute Interior (Architecture)
- [ ] Rebuild `FounderInstitute.tsx` interior:
  - Penthouse: 20×16, height 6, glass on 3 sides (transparent planes)
  - Elevator entrance: metal doors that open (or just an open doorway)
  - Executive desk: large dark wood desk (box, `#3d2817`) centered
  - Digital globe: sphere with wireframe or emissive texture
  - Contact terminal: glowing holographic interface on desk
  - Floor: matte black marble (`#1a1a1a`) with subtle reflection
  - View: panoramic "window" showing the campus below (distant simplified geometry or skybox)
- [ ] Lighting: late afternoon / twilight warm orange (`#ff8c42`) + interior spotlights
- [ ] Verify: room feels premium, executive, visionary. Like a CEO's office.
- [ ] Commit: `feat: founder institute interior architecture`

### Day 3 — Contact Terminal & CTA
- [ ] Build `ContactTerminal.tsx` on the executive desk:
  - 3D holographic interface: floating planes with text
  - Interactable: opens VisionPanel scrolled to Contact section
  - Emissive glow: `#00FFFF` pulse animation
- [ ] Build `ResumeDownloadButton.tsx`:
  - Styled as a premium button (dark, rounded, hover glow)
  - Links to resume PDF (hosted in `public/` or external URL)
  - Download icon + "Download Resume" text
- [ ] Add email link: `mailto:subash@example.com` (or real email)
  - Styled as secondary button
- [ ] Add LinkedIn link button
- [ ] Verify: all contact methods work; buttons are visually prominent
- [ ] Commit: `feat: contact terminal and CTA buttons`

### Day 4 — Achievement Data & AchievementPanel
- [ ] Write `src/portfolio/data/achievements.ts`:
  - 5+ real achievements: certifications, competition wins, awards, internships, key milestones
  - Each with: title, date, type, description, impact statement
- [ ] Build `src/ui/panels/AchievementPanel.tsx`:
  - Gallery layout: cards in a grid or masonry
  - Each card: icon (type-based), title, date, description, impact
  - Spotlight effect on hover (GSAP scale + shadow)
  - Filter by type: All / Certificates / Awards / Competitions / Internships
  - Style: prestigious, quiet, clean. White space. Trust-building.
- [ ] Verify: all achievements render with real data; filter works
- [ ] Commit: `feat: achievements data and achievement panel`

### Day 5 — Achievement Center Interior (Architecture)
- [ ] Rebuild `AchievementCenter.tsx` interior:
  - Gallery hall: long curved wall, 10×30, height 5
  - White walls: `#F5F5F5` with subtle marble texture
  - Pedestals: 5+ boxes with achievement "trophies" (geometric shapes, gold/silver colored)
  - Spotlights: Drei `<SpotLight>` or `<PointLight>` pointing at each pedestal
  - Graduation Monument: large central structure (pyramid or obelisk) at end of hall
  - Floor: polished white marble with subtle reflection
- [ ] Add achievement interactables: each pedestal triggers AchievementPanel filtered to that type
- [ ] Verify: hall feels like a museum; achievements feel validated
- [ ] Commit: `feat: achievement center interior architecture`

### Day 6 — Audio System (Ambient + Interaction)
- [ ] Build `src/game/audio/AudioSystem.tsx`:
  - Three-layer architecture: Ambient, Interaction, Music
  - Uses Web Audio API or HTML5 `<audio>` (simplest for MVP)
- [ ] Ambient layer:
  - Birds: random chirps at intervals (CC0 audio)
  - Wind: low looping drone (CC0)
  - Campus ambience: distant chatter / nature loop (CC0)
- [ ] Interaction layer:
  - Footsteps: soft tap on walk, heavier on run (randomized pitch)
  - UI clicks: subtle click on panel open/close
  - Interaction chime: pleasant sound when E is pressed near interactable
- [ ] Music layer:
  - Soft instrumental piano/guitar loop (CC0)
  - Optional toggle in settings (default OFF)
- [ ] Verify: audio layers mix correctly; no clipping; volume balanced
- [ ] Commit: `feat: audio system with ambient and interaction layers`

### Day 7 — Audio Settings & Integration
- [ ] Build `src/ui/overlays/AudioSettings.tsx` (or add to SettingsPanel):
  - 3 sliders: Ambient Volume, SFX Volume, Music Volume (0-100)
  - Master Mute toggle
  - Music On/Off toggle
  - Persist settings to `localStorage` via Zustand middleware
- [ ] Integrate audio into existing systems:
  - Footsteps trigger on player velocity > 0.1
  - UI click on every panel open/close
  - Interaction chime on every E press
- [ ] Verify: settings persist across reloads; audio responds to sliders in real-time
- [ ] Commit: `feat: audio settings and integration`

### Day 8 — Easter Eggs (10 Hidden Discoveries)
- [ ] Build `src/portfolio/components/EasterEgg.tsx`: reusable hidden object component
  - Props: `position`, `triggerType` (proximity/click), `secret`, `revealType` (message/panel/animation)
- [ ] Place 10 easter eggs across campus (from WORLD-BIBLE.md, select the easiest to implement):
  1. **The First Python Script**: small plane on a bench in Hall of Origins with `print("Hello, World!")` text
  2. **Rubber Duck**: yellow sphere on fountain edge in Courtyard; interact → "Quack!" + coding tip
  3. **Hello World Plaque**: hidden under the main entrance bridge (small plane, visible only when close)
  4. **The Commit Tree**: tree in Courtyard with leaves colored like GitHub contribution graph (green gradients)
  5. **Over-caffeinated Mug**: coffee cup on Innovation Center desk; interact → "Still warm…"
  6. **The 404 Room**: a door in a back alley that says "Room not found" when interacted
  7. **Sticky Note Trail**: path of small yellow planes behind Achievement Center leading to a secret view
  8. **Vintage Game Console**: small box with screen in a lounge corner
  9. **Origami Swan**: white paper-like shape on a bench
  10. **The Sandbox**: zen garden area with raked lines (planes) near the courtyard
- [ ] Verify: each easter egg triggers a console message or small UI toast; some open mini-panels
- [ ] Commit: `feat: 10 easter eggs hidden across campus`

### Day 9 — Environmental Storytelling & Campus Details
- [ ] Add props across campus (use `CampusDetails.tsx` or inline):
  - **Benches shaped like keyboard keys**: 4+ benches near buildings (box with key labels)
  - **Street lamps resembling server racks**: thin poles with glowing tops
  - **Digital notice boards**: planes with "live" text (GitHub commits counter, visitor count placeholder)
  - **Coffee cups**: small cylinders on Innovation Center desks
  - **Fallen leaves**: small colored planes near entrance (autumn theme)
  - **Directional signs**: posts with arrows pointing to buildings (Drei `<Text>`)
- [ ] Add **subtle glowing path lines**: emissive thin planes along walkways, guiding the player
- [ ] Verify: campus feels alive and lived-in; details reward close inspection
- [ ] Commit: `feat: environmental storytelling props and campus details`

### Day 10 — Buffer / Integration / Emotional Playtest
- [ ] Full playthrough: spawn → all 5 buildings → all panels → contact CTA → 5+ easter eggs
- [ ] Emotional check: does the Founder Institute feel like a climax? Does the Achievement Center build trust?
- [ ] Audio check: ambient sounds create atmosphere without being annoying; music toggle works
- [ ] Contact CTA check: email link works, resume download works, LinkedIn link works
- [ ] Performance check: FPS stays ≥ 60 with audio playing and all buildings loaded
- [ ] Deploy preview to Vercel
- [ ] Record a 2-minute end-to-end video showing the full journey
- [ ] Commit: `chore: sprint 05 integration and deploy`

---

## Acceptance Criteria

- [ ] Founder Institute interior feels premium and visionary; contact CTA is clear and functional.
- [ ] Achievement Center feels like a gallery; achievements build trust.
- [ ] VisionPanel displays real future goals, roadmap, and startup ideas; not boastful.
- [ ] AchievementPanel displays real achievements with impact statements; filterable by type.
- [ ] Contact Terminal is interactable and opens the contact section.
- [ ] Email link works; resume download works; LinkedIn link works.
- [ ] Audio system has 3 layers (ambient, interaction, music) with volume controls.
- [ ] Footsteps play on movement; UI sounds play on panel actions; ambient sounds loop.
- [ ] 10 easter eggs are hidden and discoverable; each rewards the player with a message or detail.
- [ ] Campus details (benches, lamps, signs, leaves) make the world feel lived-in.
- [ ] Frame rate ≥ 60 FPS with audio + all buildings active.
- [ ] No placeholder text in any panel.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Audio files increase bundle size significantly | High | Use short loops (< 30s); compress to MP3; lazy-load audio; only load ambient on first interaction |
| Easter egg implementation takes too long | Medium | Build reusable `EasterEgg` component; place simple ones first (text planes, colored objects); complex ones later |
| Contact CTA (email/resume) not ready | Medium | Use placeholder mailto + "Coming Soon" badge; real contact info can be added in Sprint 06 |
| Founder Institute feels too empty | Low | Add desk clutter (globe, terminal, papers, coffee); use warm lighting to create intimacy |
| Achievement Center feels like a certificate dump | Medium | Focus on impact statements, not just titles. Use "Story behind the award" narrative. |

---

## Testing Checklist

- [ ] **Founder Institute:** Enter penthouse → see desk, globe, terminal, glass walls. Contact CTA prominent.
- [ ] **Contact Terminal:** Interact → VisionPanel opens → Contact section visible → email/resume/LinkedIn buttons work.
- [ ] **Achievement Center:** Enter gallery → 5 pedestals visible → interact → AchievementPanel opens → filter by type.
- [ ] **VisionPanel:** Roadmap, Startup Studio, Vision Board sections present. Inspiring tone.
- [ ] **Audio:** Ambient birds/wind audible. Footsteps on movement. UI click on panel open. Music toggle works.
- [ ] **Audio Settings:** Adjust sliders → volumes change in real-time. Mute → silence. Reload → settings persist.
- [ ] **Easter Eggs:** Find 5+ easter eggs organically. Each triggers a message or effect.
- [ ] **Environmental Details:** Benches, signs, lamps, coffee cups visible on close inspection.
- [ ] **Contact CTA:** Click email → opens mailto. Click resume → downloads PDF. Click LinkedIn → opens profile.
- [ ] **Performance:** 60 FPS with all systems active (audio + lights + buildings).
- [ ] **Emotional Impact:** Playtester can describe Subash's vision after visiting Founder Institute.

---

## Sprint 05 → Sprint 06 Handoff

**Sprint 06 will receive:**
- All 5 buildings fully built with real content and interactions
- Complete audio system with controls
- 10 easter eggs hidden
- Contact CTA functional
- Environmental storytelling details across campus

**Blockers for Sprint 06:**
- None. Sprint 06 is pure polish, optimization, and deployment. If any feature is missing, it gets cut or deferred to post-MVP.
