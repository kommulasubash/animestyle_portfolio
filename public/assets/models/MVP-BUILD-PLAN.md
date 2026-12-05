# Subash University — MVP Build Plan

> **Version:** 1.0  
> **Team:** 1 Solo Developer + AI Coding Agents  
> **Schedule:** Part-Time (evenings / weekends)  
> **Sprints:** 6 × 2-week sprints  
> **Stack:** Next.js 15 · TypeScript · React Three Fiber · Three.js · React Three Rapier · Zustand · GSAP · TailwindCSS

---

## 1. Executive Summary

This plan maps the **fastest path to MVP** for Subash University — an interactive 3D portfolio experience where visitors explore a university campus to discover the story of Subash.

**MVP Definition (from CLAUDE.md):**
> A visitor can enter the campus, explore freely, visit 3 core buildings, learn about Subash, view projects, and understand future goals — without assistance.

**The 3 Core Buildings for MVP:**
1. **Hall of Origins** — About Me / personal journey
2. **AI Research Laboratory** — Skills / technical depth
3. **Innovation Center** — Projects / shipped work

**Supporting Areas:**
- **Main Entrance** — First impression, spawn point
- **Central Courtyard** — Navigation hub
- **Founder Institute** — Vision, contact CTA (lightweight for MVP)

---

## 2. Philosophy

> **"More Polish > More Features"** — CLAUDE.md Absolute Rule

- A small, unforgettable campus beats a large, empty one.
- Every feature must reinforce **discovery**.
- Environment is content. UI is secondary.
- 60 FPS is non-negotiable.
- Build **systems**, not hardcoded features.

---

## 3. Architecture Overview

```
┌─────────────────────────────────────┐
│  Presentation Layer                 │
│  Next.js App Router · Tailwind UI   │
├─────────────────────────────────────┤
│  Game Systems Layer                 │
│  Player · Camera · Interaction      │
├─────────────────────────────────────┤
│  World Layer                        │
│  Campus · Buildings · Props · Env   │
├─────────────────────────────────────┤
│  Portfolio Content Layer            │
│  About · Skills · Projects · Vision │
├─────────────────────────────────────┤
│  Data Layer                         │
│  Zustand Store · JSON Content       │
└─────────────────────────────────────┘
```

---

## 4. Sprint Map (6 Sprints)

| Sprint | Theme | Primary Focus | Weeks |
|--------|-------|---------------|-------|
| **Sprint 01** | Foundation | Engine setup, scene, ground, gate placeholder, basic movement | 1-2 |
| **Sprint 02** | Player & Camera | Premium camera, physics, greybox all buildings, interaction architecture | 2-3 |
| **Sprint 03** | Interactions & Hall of Origins | Full interaction system, UI panels, first content building | 3-4 |
| **Sprint 04** | Skills & Projects | AI Research Lab + Innovation Center interiors and content | 4-5 |
| **Sprint 05** | Vision & Audio | Founder Institute, Achievement Center, audio system, easter eggs | 5-6 |
| **Sprint 06** | Polish & Ship | Optimization, loading states, perf budget, deploy to Vercel | 6-7 |

**Total Estimated Duration:** ~7 weeks part-time

---

## 5. Technical Stack (Locked)

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 15 (App Router) | SSR / SSG foundation |
| Language | TypeScript | Type safety |
| 3D Engine | React Three Fiber + Three.js | WebGL rendering |
| Physics | React Three Rapier | Collision, movement |
| State | Zustand | Global game state |
| Animation | GSAP + Three.js Animation Mixer | UI + character transitions |
| Styling | TailwindCSS | UI panels, overlays |
| Dev Tools | Leva (debug) | Tweak params during dev |
| Deployment | Vercel | Hosting |

**Asset Sources:** Poly Pizza · Kenney Assets · Sketchfab (CC) · Custom primitives

---

## 6. MVP Scope (In vs Out)

### IN (MVP)
- ✅ Main Entrance (gate, spawn, welcome)
- ✅ Central Courtyard (fountain, benches, navigation)
- ✅ Hall of Origins (about me, timeline, education)
- ✅ AI Research Laboratory (skills, tech stack displays)
- ✅ Innovation Center (5 project booths)
- ✅ Founder Institute (vision, contact CTA — lightweight)
- ✅ Achievement Center (simple gallery wall — lightweight)
- ✅ Player controller (WASD, run, smooth movement)
- ✅ Premium third-person camera (follow, orbit, zoom, collision)
- ✅ Interaction system (trigger, prompt, E key, panels)
- ✅ UI panel system (glassmorphism, GSAP transitions)
- ✅ Portfolio data layer (JSON/TS objects, data-driven)
- ✅ Basic audio (ambient + interaction sounds)
- ✅ 10+ easter eggs
- ✅ Loading screen + error states
- ✅ Vercel deployment

### OUT (Post-MVP)
- ❌ NPCs / students
- ❌ Multiplayer
- ❌ Dynamic weather / day-night cycle
- ❌ AI tour guide
- ❌ Voice narration
- ❌ Live project demos (embedded videos)
- ❌ Full 20 easter eggs (only 10+ for MVP)
- ❌ Complex achievement unlock system
- ❌ Mobile controls (desktop only for MVP)
- ❌ Recruiter analytics dashboard

---

## 7. Folder Structure

```
src/
├── app/
│   ├── page.tsx                 # Entry point (canvas + UI overlay)
│   ├── layout.tsx               # Root layout, providers
│   └── globals.css
├── game/
│   ├── player/
│   │   ├── Player.tsx           # Character controller + movement
│   │   ├── PlayerController.ts  # Input → velocity logic
│   │   └── usePlayerStore.ts    # Player state slice
│   ├── camera/
│   │   ├── CameraController.tsx # Third-person camera
│   │   └── useCameraStore.ts    # Camera state slice
│   ├── interaction/
│   │   ├── InteractionSystem.tsx # Trigger detection manager
│   │   ├── InteractionPrompt.tsx # "[E] Interact" UI
│   │   └── useInteractionStore.ts
│   ├── physics/
│   │   └── PhysicsWorld.tsx     # Rapier world wrapper
│   └── animation/
│       └── AnimationMixer.ts    # Character animation blending
├── world/
│   ├── campus/
│   │   ├── Campus.tsx           # Root world assembly
│   │   ├── Ground.tsx           # Terrain / ground plane
│   │   ├── Lighting.tsx         # Sun, ambient, shadows
│   │   └── Environment.tsx      # Sky, fog, particles
│   ├── buildings/
│   │   ├── BuildingSystem.tsx   # Building registry + manager
│   │   ├── HallOfOrigins.tsx
│   │   ├── AIResearchLab.tsx
│   │   ├── InnovationCenter.tsx
│   │   ├── AchievementCenter.tsx
│   │   └── FounderInstitute.tsx
│   └── props/
│       ├── Fountain.tsx
│       ├── Bench.tsx
│       ├── Tree.tsx
│       └── Signage.tsx
├── portfolio/
│   ├── data/
│   │   ├── about.ts             # Hall of Origins content
│   │   ├── skills.ts            # AI Lab content
│   │   ├── projects.ts          # Innovation Center content
│   │   ├── achievements.ts      # Achievement Center content
│   │   └── vision.ts            # Founder Institute content
│   ├── types/
│   │   └── index.ts             # Project, Skill, Achievement interfaces
│   └── components/
│       └── EasterEgg.tsx        # Reusable easter egg component
├── ui/
│   ├── panels/
│   │   ├── AboutPanel.tsx
│   │   ├── SkillsPanel.tsx
│   │   ├── ProjectPanel.tsx
│   │   ├── AchievementPanel.tsx
│   │   └── VisionPanel.tsx
│   ├── overlays/
│   │   ├── LoadingScreen.tsx
│   │   ├── HUD.tsx              # Minimal overlay (controls hint)
│   │   └── ErrorFallback.tsx
│   └── prompts/
│       └── InteractionPrompt.tsx
├── store/
│   └── useGameStore.ts          # Zustand: player, building, panel, settings
├── lib/
│   └── utils.ts
└── assets/
    ├── models/                  # .glb files (player, buildings, props)
    ├── textures/                # compressed textures
    └── audio/                   # ambient, interactions, footsteps
```

---

## 8. Data Architecture

All portfolio content lives in `portfolio/data/` as TypeScript objects. **Never hardcode text inside JSX or 3D components.**

```typescript
// portfolio/types/index.ts
interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  images: string[];
  features: string[];
}

interface SkillLab {
  id: string;
  name: string;
  icon: string;
  technologies: string[];
  description: string;
  highlights: string[];
}

interface Achievement {
  id: string;
  title: string;
  date: string;
  description: string;
  type: 'certificate' | 'award' | 'competition' | 'internship' | 'milestone';
}
```

---

## 9. Performance Budget (MVP)

| Metric | Target |
|--------|--------|
| Frame Rate | 60 FPS (desktop) |
| Draw Calls | < 300 |
| Triangles | < 1,000,000 |
| Max Texture | 2048px |
| Lights | < 8 (directional + ambient + point) |
| GPU Target | Integrated graphics friendly |

**Optimization Tactics:**
- Use `<Instances>` for repeated props (trees, benches, lights)
- Texture compression (KTX2 / WebP)
- Lazy-load building interiors (only render when nearby)
- Level-of-detail (LOD) for distant buildings
- `frustumCulled` on all meshes
- Use Drei's `<BakeShadows>` for static shadows

---

## 10. Asset Strategy (MVP)

| Asset Type | Source | Notes |
|------------|--------|-------|
| Player Character | Mixamo (free) + custom | GLB, optimized, ~5k tris |
| Buildings | Custom primitives + CSG | Boxes, cylinders, planes — architectural feel through composition |
| Props | Poly Pizza / Kenney | Benches, trees, fountain, street lamps |
| Textures | Self-generated / CC0 | Warm whites, concrete, wood, glass |
| Audio | Freesound.org / CC0 | Birds, wind, UI clicks, footsteps |
| Fonts | Inter / Geist | Clean, modern, legible |

**No custom Blender modeling for MVP.** Build architecture from R3F primitives + Drei shapes. This is the fastest path.

---

## 11. Risk Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Performance drops on low-end GPUs | High | High | Aggressive instancing, LOD, texture compression from day 1 |
| R3F/Rapier physics conflicts | Medium | High | Isolate physics world; use simple colliders (boxes, capsules) |
| Scope creep (building too many buildings) | High | Medium | Stick to 5 buildings + greybox exterior for non-core ones |
| Content delays (writing portfolio text) | Medium | Medium | Write all content in Sprint 01 (JSON files) before building interiors |
| Asset loading times | Medium | Medium | Lazy loading + loading screen; use `.glb` draco compression |
| Camera jitter / clipping | Medium | High | Daily camera testing; use Drei's `<CameraControls>` as base |
| Part-time fatigue | Medium | High | 6 sprints max; cut features before cutting polish; AI agents handle boilerplate |

---

## 12. Success Criteria (MVP)

The MVP is **complete** when a first-time visitor can:

1. [ ] Load the site in < 5 seconds on a decent connection
2. [ ] Spawn at the Main Entrance and understand the controls within 10 seconds
3. [ ] Walk to the Central Courtyard without frame drops
4. [ ] Enter the Hall of Origins and read Subash's story (timeline, education, goals)
5. [ ] Enter the AI Research Lab and see skills displayed interactively
6. [ ] Enter the Innovation Center and view 5 project booths with details
7. [ ] Reach the Founder Institute and see the vision + contact CTA
8. [ ] Discover at least 5 easter eggs organically
9. [ ] Maintain 60 FPS throughout (desktop, integrated graphics)
10. [ ] Say: *"I explored a university campus and discovered who Subash is."*

---

## 13. Post-MVP Roadmap

| Version | Features |
|---------|----------|
| **V1.1** | Day/night cycle, dynamic lighting, full 20 easter eggs, audio polish |
| **V1.2** | Achievement Center full build, mobile touch controls, NPC students (simple) |
| **V2.0** | AI Tour Guide (LLM-powered), voice narration, live project demos |
| **V3.0** | Multiplayer visitors, recruiter analytics dashboard, dynamic events |

---

## 14. Daily Rhythm (Solo Dev + AI Agents)

| Time Block | Activity |
|------------|----------|
| **30 min** | Review yesterday's AI-generated code, run tests, merge |
| **60 min** | Write specs / prompts for AI agents (clear, bounded tasks) |
| **90 min** | Review AI output, integrate, fix TypeScript errors, test |
| **30 min** | Commit, push, document blockers for tomorrow |

**AI Agent Strategy:**
- Give AI agents **single-responsibility tasks** (e.g., "Build the PlayerController with WASD movement")
- Always provide the interface/contract first (from TRD.md)
- Review every AI output before accepting — never blind-merge
- Use AI for boilerplate, utilities, and repetitive UI; hand-craft the game feel (camera, movement)

---

*End of MVP Build Plan*
