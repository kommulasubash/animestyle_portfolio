# Sprint 04 — AI Research Lab & Innovation Center

> **Duration:** 2 Weeks (Part-Time)  
> **Theme:** "Skills & Projects Shine"  
> **Goal:** The AI Research Lab and Innovation Center are fully built with real content. Every skill and every project is displayed interactively, data-driven, and visually compelling.

---

## Goals

1. Build the **AI Research Laboratory** interior with 5 skill labs (Python, Data Science, ML, AI Engineering, Infrastructure).
2. Build the **Innovation Center** interior with 5 project booths (MindLog, ScaleIT, Resume Analyzer, AI Support, RAG).
3. Create the **Skills Data Layer** (`portfolio/data/skills.ts`) and **SkillsPanel**.
4. Create the **Projects Data Layer** (`portfolio/data/projects.ts`) and **ProjectPanel**.
5. Implement **interactive terminal displays** inside the AI Lab — each terminal shows a tech stack when interacted with.
6. Implement **project booth displays** inside the Innovation Center — each booth shows project details, tech stack, and GitHub links.
7. Add **visual differentiation** between labs/booths so each feels unique.
8. Ensure all content is data-driven and editable without touching JSX.

---

## Deliverables

| ID | Deliverable | Acceptance Criteria |
|----|-------------|---------------------|
| D1 | `skills.ts` data file | 5 skill labs with name, technologies, description, highlights |
| D2 | `projects.ts` data file | 5 projects with title, summary, description, techStack, githubUrl, images, features |
| D3 | `SkillsPanel.tsx` | Displays 5 labs as cards; tech stack tags; scrollable; glassmorphism |
| D4 | `ProjectPanel.tsx` | Displays project details; image gallery; tech tags; GitHub link button; features list |
| D5 | `AIResearchLab.tsx` v2 | Circular interior; server racks around perimeter; central hologram core; 5 terminals |
| D6 | `InnovationCenter.tsx` v2 | Open-plan office; 5 desks/booths; whiteboards; prototypes; energetic lighting |
| D7 | `TerminalDisplay.tsx` (×5) | 3D terminal mesh; interacts to open SkillsPanel at correct lab section |
| D8 | `ProjectBooth.tsx` (×5) | 3D desk + laptop + 3D logo model; interacts to open ProjectPanel for that project |
| D9 | `GitHubLinkButton.tsx` | Inside ProjectPanel; opens GitHub repo in new tab; styled as CTA |
| D10 | `TechStackBadge.tsx` | Reusable badge component for technology names; consistent styling |
| D11 | `InnovationCenter` visual polish | Exposed brick textures (color), neon signs, bean bag chairs, 3D printer placeholder |
| D12 | `AIResearchLab` visual polish | Blue LED strips, server rack LED blinking (material emissive), holographic core (rotating wireframe) |

---

## Dependencies

- Sprint 03 complete (interaction system, panels, Hall of Origins, data architecture)
- `portfolio/types/index.ts` exists
- `PanelSystem.tsx` and `BasePanel.tsx` reusable
- `InteractionSystem.tsx` working with triggers

---

## Daily Tasks

### Day 1 — Skills Data & SkillsPanel
- [ ] Write `src/portfolio/data/skills.ts`:
  - Python Lab: ecosystem, automation, scripting
  - Data Science Lab: Pandas, NumPy, EDA
  - Machine Learning Lab: models, training pipelines, visualizations
  - AI Engineering Lab: agents, RAG, APIs, LLM systems
  - Infrastructure Room: Docker, Supabase, FastAPI, Deployment
- [ ] Write `src/portfolio/types/index.ts` additions: `SkillLab`, `Technology`
- [ ] Build `src/ui/panels/SkillsPanel.tsx`:
  - 5 lab sections; each with lab name, icon placeholder, tech stack grid, description
  - Color coding per lab: Python (yellow), Data Science (blue), ML (purple), AI Eng (cyan), Infra (green)
  - Scrollable; smooth section transitions
- [ ] Verify: all 5 labs render with correct content; no placeholder text
- [ ] Commit: `feat: skills data and skills panel`

### Day 2 — AI Research Lab Interior (Architecture)
- [ ] Rebuild `AIResearchLab.tsx` interior:
  - Circular room: radius 12, height 6
  - Central hologram core: cylinder platform with rotating wireframe sphere (Drei `Wireframe` or custom)
  - Server racks: 8 rectangular prisms forming outer wall; each with blinking LED strip (animated emissive)
  - Floor: polished dark grey (`#2a2a2a`) with subtle grid lines
  - Ceiling: panel lights (point lights with cool white)
  - Glass walls: transparent planes with blue rim light (`#00FFFF` emissive, low intensity)
- [ ] Add interior collision: doorway only entrance; walls block player
- [ ] Verify: room feels high-tech, clinical, powerful; humming implied through visuals
- [ ] Commit: `feat: ai research lab interior architecture`

### Day 3 — AI Lab Terminals (3D + Interaction)
- [ ] Build `src/world/props/TerminalDisplay.tsx`:
  - 3D terminal: desk + monitor + keyboard (primitives)
  - Monitor screen: emissive plane with tech icon/name
  - 5 instances positioned around the central core at 72° intervals
- [ ] Each terminal is an `Interactable`:
  - `onInteract()` → opens `SkillsPanel` scrolled to correct lab section
  - `title`: "Python Terminal", "ML Terminal", etc.
- [ ] Add terminal labels (Drei `<Text>` floating above each)
- [ ] Verify: approach any terminal → "[E] Interact" → press E → SkillsPanel opens at correct lab
- [ ] Commit: `feat: ai lab interactive terminals`

### Day 4 — Projects Data & ProjectPanel
- [ ] Write `src/portfolio/data/projects.ts`:
  - MindLog: mood tracking, journaling, AI reflections
  - ScaleIT: SaaS architecture, CRM, operations dashboard, growth engine
  - Resume Analyzer: resume scoring, AI feedback, ATS analysis
  - AI Customer Support: live chatbot, knowledge retrieval
  - RAG Research: embeddings, vector databases, retrieval pipeline
- [ ] Write `src/portfolio/types/index.ts` additions: `Project` interface (from CLAUDE.md)
- [ ] Build `src/ui/panels/ProjectPanel.tsx`:
  - Hero: project title + summary
  - Tech stack: `TechStackBadge` row
  - Description: detailed paragraph
  - Features: bullet list with check icons
  - Images: image carousel (or placeholder grid)
  - GitHub CTA: prominent button linking to `githubUrl`
  - Close: Escape or X button
- [ ] Verify: all 5 projects render with real content; GitHub links open correctly
- [ ] Commit: `feat: projects data and project panel`

### Day 5 — Innovation Center Interior (Architecture)
- [ ] Rebuild `InnovationCenter.tsx` interior:
  - Open plan: 30×20, no internal walls, height 5
  - Exposed brick: some walls colored `#8B4513` (brick)
  - Steel beams: box primitives across ceiling
  - Huge skylight: transparent plane on ceiling with bright diffuse light
  - Floor: polished concrete (`#555555`) with subtle reflections
  - Whiteboards: large white planes on walls with marker scribbles (colored lines)
- [ ] Add communal tables: large wooden table (box, `#8B4513`)
- [ ] Add bean bag chairs: sphere primitives, assorted colors
- [ ] Verify: room feels energetic, creative, startup-garage-meets-Apple-Park
- [ ] Commit: `feat: innovation center interior architecture`

### Day 6 — Project Booths (3D + Interaction)
- [ ] Build `src/world/props/ProjectBooth.tsx`:
  - 3D desk: box tabletop + 4 legs
  - Laptop: small box with emissive screen showing project name
  - Notebook: small plane beside laptop
  - 3D logo: simple geometric shape unique to each project (color-coded)
  - Position: 5 desks in a semi-circle or grid layout
- [ ] Each booth is an `Interactable`:
  - `onInteract()` → opens `ProjectPanel` for that project
  - `title`: project name
- [ ] Add floating project labels above each desk (Drei `<Text>`)
- [ ] Verify: approach any booth → "[E] Interact" → press E → ProjectPanel opens with correct project
- [ ] Commit: `feat: innovation center project booths`

### Day 7 — Visual Polish — AI Lab
- [ ] Add **blue LED strips**: thin emissive boxes along server rack edges; animate intensity (pulse)
- [ ] Add **holographic core animation**: rotating wireframe icosahedron in center; color `#00FFFF`
- [ ] Add **floating data particles**: small spheres (Drei `<Instances>`) drifting upward from floor; subtle
- [ ] Add **server rack LED blinking**: random blinking pattern on small emissive planes (status lights)
- [ ] Add **cool blue ambient light** inside the room (point light, low intensity)
- [ ] Verify: room feels alive and high-tech; no performance drop
- [ ] Commit: `feat: ai lab visual polish and effects`

### Day 8 — Visual Polish — Innovation Center
- [ ] Add **neon signs**: text planes on walls ("Build", "Ship", "Iterate") with emissive glow
- [ ] Add **3D printer placeholder**: box with moving extruder hint (simple animation)
- [ ] Add **prototype clutter**: small boxes, paper planes, coffee cups on desks (cylinders + cones)
- [ ] Add **whiteboard scribbles**: colored lines on white planes (dynamic, looks like real marker)
- [ ] Add **bright diffuse lighting**: warm, shadowless, energetic
- [ ] Verify: room feels chaotic but productive; creativity energy visible
- [ ] Commit: `feat: innovation center visual polish`

### Day 9 — Reusable Components & Content Integration
- [ ] Extract `TechStackBadge.tsx`: reusable pill component with tech name and color
- [ ] Extract `ImageCarousel.tsx`: reusable carousel for project images (or grid if no real images yet)
- [ ] Extract `SectionHeader.tsx`: reusable section title with subtle underline animation
- [ ] Audit: all text in `portfolio/data/`; zero hardcoded strings in UI components
- [ ] Verify: changing a project's description in `projects.ts` updates the panel immediately
- [ ] Commit: `feat: reusable UI components and data audit`

### Day 10 — Buffer / Integration / Full Playtest
- [ ] Full playthrough: spawn → AI Lab → interact with all 5 terminals → read all skills → Innovation Center → interact with all 5 booths → read all projects → exit
- [ ] Check: all 10 interactables work end-to-end; no broken links
- [ ] Check: frame rate inside both buildings stays ≥ 60 FPS
- [ ] Check: GitHub links open in new tab; no dead links
- [ ] Check: all content is real, not placeholder
- [ ] Deploy preview to Vercel
- [ ] Record a 90-second video: AI Lab → Innovation Center tour
- [ ] Document any content gaps for Sprint 05
- [ ] Commit: `chore: sprint 04 integration and deploy`

---

## Acceptance Criteria

- [ ] AI Research Lab has 5 interactive terminals; each opens SkillsPanel to the correct lab.
- [ ] Innovation Center has 5 interactive project booths; each opens ProjectPanel with correct project.
- [ ] SkillsPanel displays all 5 labs with real tech stacks, descriptions, and highlights.
- [ ] ProjectPanel displays all 5 projects with real descriptions, features, images, and GitHub links.
- [ ] AI Lab feels high-tech: blue LEDs, server racks, holographic core, cool lighting.
- [ ] Innovation Center feels creative: open plan, neon signs, whiteboards, energetic lighting.
- [ ] All content is data-driven; changing `skills.ts` or `projects.ts` updates displays without code changes.
- [ ] Frame rate ≥ 60 FPS in both buildings; draw calls < 200 per building.
- [ ] No placeholder text anywhere in panels or 3D displays.
- [ ] GitHub links work and open in new tabs.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Writing 5 projects + 5 skills content takes too long | High | Write all content on Day 1 & 4 in parallel (AI agents can draft); polish prose in Day 9 buffer |
| Project images not available | Medium | Use placeholder color gradients with project name; add real screenshots post-MVP |
| AI Lab visual effects hurt performance | Medium | Use `<Instances>` for particles; limit blinking LEDs to 8; use simple materials |
| Innovation Center feels empty with only 5 desks | Medium | Add clutter props (coffee cups, papers, boxes) — low poly, instanced |
| ProjectPanel with images becomes too large | Low | Lazy-load images; use `loading="lazy"`; show thumbnails only |

---

## Testing Checklist

- [ ] **AI Lab Terminals:** Approach each of 5 terminals → interact → SkillsPanel opens → correct lab section visible.
- [ ] **Skills Content:** Each lab shows name, description, 3+ technologies, 2+ highlights.
- [ ] **Innovation Booths:** Approach each of 5 booths → interact → ProjectPanel opens → correct project visible.
- [ ] **Project Content:** Each project shows title, summary, description, tech stack, features, images placeholder, GitHub link.
- [ ] **GitHub Links:** Click GitHub CTA → opens correct repo in new tab.
- [ ] **AI Lab Atmosphere:** Blue glow, server LEDs, holographic core rotating. Feels futuristic.
- [ ] **Innovation Atmosphere:** Bright, open, colorful. Whiteboards, neon signs, clutter visible.
- [ ] **Panel Close:** Escape closes any panel; camera restores; player moves.
- [ ] **Data-Driven:** Edit `projects.ts` → refresh → ProjectPanel updates instantly.
- [ ] **Performance:** FPS stays ≥ 60 inside both buildings; no stutter on panel open.

---

## Sprint 04 → Sprint 05 Handoff

**Sprint 05 will receive:**
- 2 fully built content buildings (AI Lab + Innovation Center) with 10 interactables
- Complete Skills and Projects data layers
- Proven panel system for all content types
- Reusable `TechStackBadge`, `ProjectPanel`, `SkillsPanel`

**Blockers for Sprint 05:**
- None. If content is incomplete, Sprint 05 buffer days can finish writing.
- If performance is tight, Sprint 05 optimization days can reduce draw calls.
