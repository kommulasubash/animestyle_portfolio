# Sprint 06 — Polish, Optimize & Ship

> **Duration:** 2 Weeks (Part-Time)  
> **Theme:** "Unforgettable, Not Unfinished"  
> **Goal:** The MVP is polished, optimized, and deployed. Every frame counts. Every interaction feels premium. The visitor leaves saying, "I explored a university campus and discovered who Subash is."

---

## Goals

1. **Performance Optimization:** Hit 60 FPS consistently on integrated graphics. Reduce draw calls, compress textures, instance props.
2. **Loading Experience:** Add a cinematic loading screen with progress, campus preview, and seamless transition.
3. **UI Polish:** Refine all panels, fonts, spacing, and animations. Ensure every pixel feels premium.
4. **Error Handling:** No blank screens. Graceful fallbacks for failed assets, broken links, and runtime errors.
5. **Accessibility:** Basic keyboard navigation, focus states, alt text for images, reduced motion support.
6. **Responsive Layout:** Canvas and UI adapt to common desktop resolutions (1366×768 to 2560×1440).
7. **Final Easter Eggs:** Add 5 more easter eggs if time permits (target: 15 total).
8. **Vercel Deployment:** Production deploy with custom domain (if available) or Vercel subdomain.
9. **End-to-End Testing:** Complete testing checklist across all buildings, all panels, all interactions.
10. **MVP Sign-off:** Validate all 10 MVP success criteria from MVP-BUILD-PLAN.md.

---

## Deliverables

| ID | Deliverable | Acceptance Criteria |
|----|-------------|---------------------|
| D1 | `LoadingScreen.tsx` v2 | Cinematic loading with campus name, progress bar, tip text, fade to scene |
| D2 | `PerformanceOptimizer.tsx` | Instanced trees/benches, LOD for buildings, texture compression, frustum culling audit |
| D3 | `ErrorBoundary.tsx` | React Error Boundary catches all runtime errors; shows fallback UI; allows reload |
| D4 | UI polish pass | All panels: consistent spacing, font sizes, scrollbars, shadows, hover states |
| D5 | Accessibility pass | Keyboard navigation for panels, focus rings, `aria-labels`, reduced motion support |
| D6 | Responsive pass | Canvas resizes correctly; UI scales; panels readable at 1366×768 and 1920×1080 |
| D7 | 5 additional easter eggs | Hidden across campus; brings total to 15; each meaningful |
| D8 | `deployment/` config | `next.config.js` optimized for Vercel; static assets in `public/`; env vars documented |
| D9 | Vercel production deploy | Site loads in < 5s; all routes work; no 404s on refresh |
| D10 | `TEST-RESULTS.md` | Documented testing checklist results; known issues; deferred items |
| D11 | `README.md` | Project description, tech stack, local dev instructions, deployment notes |
| D12 | MVP sign-off | All 10 success criteria validated; screenshot proof for each |

---

## Dependencies

- Sprint 05 complete (all buildings, content, audio, easter eggs, contact CTA)
- All code merged to `main` branch
- Vercel account connected to GitHub repo
- Real resume PDF available in `public/` or external URL
- Real contact email confirmed

---

## Daily Tasks

### Day 1 — Performance Audit & Optimization
- [ ] Run Chrome DevTools Performance tab: record 30 seconds of gameplay
- [ ] Identify top 3 bottlenecks (likely: draw calls, texture size, light count)
- [ ] Implement **instancing** for repeated props:
  - Trees: `<Instances>` with 20+ instances (3 positions × 7 variations)
  - Benches: `<Instances>` with 8+ instances
  - Street lamps: `<Instances>` with 6+ instances
- [ ] Implement **LOD** for buildings: simplified geometry at > 30m distance
- [ ] Compress textures: convert any large PNGs to WebP; max 1024px for MVP
- [ ] Audit lights: ensure < 8 active lights at any time; use `<BakeShadows>` for static shadows
- [ ] Add `frustumCulled` to all meshes; verify via Drei `Stats` or `useFrame` logging
- [ ] Verify: draw calls < 200 across entire campus; FPS ≥ 60 on integrated graphics
- [ ] Commit: `perf: instancing, LOD, texture compression`

### Day 2 — Loading Screen v2 (Cinematic)
- [ ] Rebuild `LoadingScreen.tsx`:
  - Background: dark gradient (`#0a0a0a` → `#1a1a2e`)
  - Center: "Subash University" in large serif/display font (or Geist)
  - Subtitle: "An Interactive Portfolio Experience"
  - Progress bar: smooth animated fill (GSAP)
  - Tip text: rotating tips ("Press WASD to move", "Explore every building", "Look for hidden secrets…")
  - Campus preview: subtle rotating wireframe or silhouette of the gate in center
  - Transition: loading screen fades out (1.5s); scene fades in with a "sunrise" light intensity ramp
- [ ] Preload critical assets: player GLB, building textures, audio loops
- [ ] Show progress based on asset load percentage (or fake smooth progress if APIs don't support it)
- [ ] Verify: loading screen feels premium; transition to scene is seamless; no white flash
- [ ] Commit: `feat: cinematic loading screen with preload`

### Day 3 — Error Boundaries & Fallbacks
- [ ] Build `src/app/ErrorBoundary.tsx`:
  - Wraps the entire app (`<Canvas>` + UI)
  - Catches runtime errors in React tree
  - Shows friendly fallback: "Something went wrong. Please refresh to explore Subash University."
  - Reload button
- [ ] Add error handling to all async operations: asset loading, data fetching, audio init
- [ ] Add fallback for missing assets: if a GLB fails to load, show a colored box placeholder
- [ ] Add fallback for missing data: if `portfolio/data/*.ts` fails, show "Content being updated" message
- [ ] Verify: force a React error → boundary catches it; force a missing asset → placeholder shows
- [ ] Commit: `feat: error boundaries and fallback states`

### Day 4 — UI Polish (Panels)
- [ ] Audit all panels: `AboutPanel`, `SkillsPanel`, `ProjectPanel`, `AchievementPanel`, `VisionPanel`
- [ ] Consistency pass:
  - Same padding (`p-6` or `p-8`)
  - Same border radius (`rounded-2xl`)
  - Same shadow (`shadow-2xl`)
  - Same backdrop blur (`backdrop-blur-xl`)
  - Same max-width (`max-w-2xl` or `max-w-3xl`)
- [ ] Typography pass:
  - Headings: `text-2xl` font-bold, tracking-tight
  - Body: `text-sm` or `text-base`, leading-relaxed, `text-gray-100`
  - Labels: `text-xs` uppercase tracking-wider, `text-gray-400`
- [ ] Animation pass:
  - All panels use GSAP with consistent duration (0.4s) and ease (`power2.out`)
  - Scrollbars: custom thin scrollbar with campus accent color
  - Hover states: subtle scale and glow on interactive elements
- [ ] Verify: all panels look and feel like a single cohesive system
- [ ] Commit: `polish: consistent panel styling and typography`

### Day 5 — Accessibility Pass
- [ ] Keyboard navigation:
  - Tab cycles through interactive elements in panels
  - Enter activates focused buttons
  - Escape closes any panel (already implemented; verify)
- [ ] Focus states:
  - All buttons have visible focus rings (`focus:ring-2 focus:ring-cyan-400`)
  - Panel close button has focus indicator
- [ ] ARIA labels:
  - Add `aria-label` to all icon buttons
  - Add `role="dialog"` and `aria-modal="true"` to panels
  - Add `aria-live="polite"` to loading screen
- [ ] Reduced motion:
  - Respect `prefers-reduced-motion: reduce` in CSS
  - If reduced motion: disable GSAP animations; instant panel open/close; disable camera lag
- [ ] Verify: tab through entire UI without a mouse; screen reader announces panels correctly
- [ ] Commit: `feat: accessibility and keyboard navigation`

### Day 6 — Responsive & Cross-Resolution
- [ ] Test at 1366×768: panels fit without overflow; text readable; HUD visible
- [ ] Test at 1920×1080: panels centered; world looks good; no stretched UI
- [ ] Test at 2560×1440: world renders crisply; UI not too small
- [ ] Canvas responsive: `useThree().viewport` or CSS `width: 100vw; height: 100vh`
- [ ] Panel responsive: `max-w-2xl w-[90vw]` pattern; scrollable on small screens
- [ ] HUD responsive: scale font size based on viewport width
- [ ] Verify: no UI element is cut off or unreadable at any resolution
- [ ] Commit: `feat: responsive layout for multiple resolutions`

### Day 7 — 5 More Easter Eggs
- [ ] Add 5 additional easter eggs (select from WORLD-BIBLE.md):
  11. **The Bug Jar**: glowing jar (emissive cylinder) in AI Lab; interact → "99 bugs in the code…"
  12. **Rejected Pitch Deck**: in a trash can (cylinder) near Innovation Center; interact → resilience message
  13. **First Server**: old PC tower (box stack) as doorstop in Hall of Origins
  14. **Graduation Tassel**: small colored plane hanging from a bicycle (wheel + frame) near entrance
  15. **The Dream Board**: corkboard in a hidden corner with goals text
- [ ] Verify: all 15 easter eggs are discoverable; each has a unique message or effect
- [ ] Add `EasterEggCounter` in Zustand store: track how many found; optional toast "X/15 found!"
- [ ] Commit: `feat: 5 additional easter eggs (15 total)`

### Day 8 — Audio Polish & Final Content Pass
- [ ] Audio polish:
  - Balance ambient vs. SFX volumes (ambient should be subtle, not loud)
  - Add reverb hint to interior sounds (lower volume, slightly muffled)
  - Ensure music loop is seamless (crossfade if needed)
- [ ] Final content pass:
  - Read every panel aloud; fix awkward phrasing
  - Verify all GitHub URLs are correct
  - Verify all dates in achievements are accurate
  - Verify contact email is real and correct
- [ ] Add `og:image` and `meta` tags in `layout.tsx` for social sharing
- [ ] Verify: audio is pleasant, not annoying; all content is accurate and professional
- [ ] Commit: `polish: audio balance and content accuracy`

### Day 9 — Vercel Deploy & Smoke Test
- [ ] Configure `next.config.js`:
  - `output: 'export'` or Vercel serverless (recommended for dynamic routes)
  - `images: { unoptimized: true }` if using static export
  - `trailingSlash: true` (optional)
- [ ] Add `public/resume.pdf` (if available) or external link
- [ ] Add `public/og-image.png` for social sharing
- [ ] Push to GitHub; Vercel auto-deploys
- [ ] Smoke test production URL:
  - Load → loading screen → scene (no errors)
  - Walk around → all buildings visible → no missing textures
  - Interact with all 5 building types → all panels open → content correct
  - Contact CTA → links work
  - Audio → plays; settings persist
  - Easter eggs → find 5+ → counter works
- [ ] Test on a second device (friend's laptop / phone if desktop-only)
- [ ] Commit: `chore: production deployment configuration`

### Day 10 — Final Testing & MVP Sign-Off
- [ ] Run complete **MVP Testing Checklist** (see below)
- [ ] Document results in `TEST-RESULTS.md`:
  - Each test: PASS / FAIL / PARTIAL
  - Notes for any PARTIAL/FAIL
  - Known issues deferred to post-MVP
- [ ] Record final 2-minute video showing full visitor journey
- [ ] Write `README.md` with:
  - Project title and description
  - Tech stack
  - Local development instructions (`npm install`, `npm run dev`)
  - Deployment notes (Vercel)
  - Credits (assets, libraries, inspirations)
- [ ] Write `CHANGELOG.md` (or release notes) for MVP v1.0.0
- [ ] Create GitHub release tag: `v1.0.0-mvp`
- [ ] **MVP Sign-Off:** Check all 10 success criteria from MVP-BUILD-PLAN.md
- [ ] Commit: `release: v1.0.0 MVP`

---

## Acceptance Criteria

- [ ] **Performance:** 60 FPS sustained on integrated graphics (tested on at least 2 devices).
- [ ] **Loading:** Cinematic loading screen with progress; transitions seamlessly to scene.
- [ ] **Errors:** No blank screens. Error boundaries catch all crashes. Asset fallbacks show placeholders.
- [ ] **UI:** All panels are consistent, readable, and visually premium. No clipping or overflow.
- [ ] **Accessibility:** Keyboard navigation works. Focus states visible. Reduced motion respected.
- [ ] **Responsive:** UI readable and functional at 1366×768, 1920×1080, and 2560×1440.
- [ ] **Easter Eggs:** 15 total hidden across campus. Counter tracks discoveries.
- [ ] **Deployment:** Live on Vercel with custom or `.vercel.app` domain. Loads in < 5 seconds.
- [ ] **Content:** All text is real, accurate, and professional. All links work.
- [ ] **Testing:** All testing checklist items pass. `TEST-RESULTS.md` documented.
- [ ] **MVP Success Criteria:** All 10 criteria from MVP-BUILD-PLAN.md validated.

---

## Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Performance optimization breaks visuals | High | Commit before optimizing; use git worktree or branch; test each optimization individually |
| Vercel deployment fails (R3F SSR issues) | High | Use `'use client'` on all R3F components; disable SSR for canvas page; test `next build` locally first |
| Loading screen preload blocks for too long | Medium | Set max preload timeout (5s); load non-critical assets lazily; show progress |
| Accessibility audit reveals major issues | Medium | Focus on keyboard nav and reduced motion only; full screen reader support deferred to post-MVP |
| Final testing reveals showstopper bug | High | Keep Day 10 as buffer; if critical bug found, cut a feature rather than delay MVP |
| Bundle size too large for Vercel free tier | Low | Analyze with `@next/bundle-analyzer`; lazy-load panels; compress assets |

---

## Testing Checklist

### Core Experience
- [ ] **Load:** Site loads in < 5 seconds. Loading screen shows. Scene fades in.
- [ ] **Spawn:** Player spawns at Main Entrance. Camera positioned correctly.
- [ ] **Controls:** WASD moves. Shift runs. Mouse orbits camera. Scroll zooms.
- [ ] **Movement:** Smooth acceleration, deceleration, rotation. No jitter. No flying.
- [ ] **Camera:** Premium follow, lag, orbit, zoom. No wall clipping. No snap.

### Buildings & Navigation
- [ ] **Main Entrance:** Gate visible. "Subash University" sign readable. Path leads inward.
- [ ] **Courtyard:** Fountain visible. Paths clear. Hub feel. Can see all building directions.
- [ ] **Hall of Origins:** Enter → interior warm. 4 displays interactable. AboutPanel opens.
- [ ] **AI Research Lab:** Enter → interior high-tech. 5 terminals interactable. SkillsPanel opens.
- [ ] **Innovation Center:** Enter → interior creative. 5 booths interactable. ProjectPanel opens.
- [ ] **Achievement Center:** Enter → interior gallery. Pedestals visible. AchievementPanel opens.
- [ ] **Founder Institute:** Enter → interior premium. Contact terminal visible. VisionPanel opens.
- [ ] **Collision:** Cannot walk through any building wall. No gaps.

### Panels & Content
- [ ] **About Panel:** Bio, Timeline, Education, Interests, Goals sections. All real content. Scrollable.
- [ ] **Skills Panel:** 5 labs. All tech stacks listed. Descriptions accurate.
- [ ] **Project Panel:** 5 projects. All details, features, GitHub links. Images load (or placeholders).
- [ ] **Achievement Panel:** 5+ achievements. Filter works. Impact statements present.
- [ ] **Vision Panel:** Roadmap, Startup Studio, Vision Board. Contact CTA at bottom.
- [ ] **Panel Close:** Escape closes any panel. Click X closes. Click overlay closes. Camera restores.
- [ ] **Panel Focus:** Camera focuses on interactable when panel opens. Smooth transition.

### Audio
- [ ] **Ambient:** Birds and wind audible on spawn. Not too loud.
- [ ] **Footsteps:** Audible on walk and run. Different pitch/intensity.
- [ ] **UI Sounds:** Click on panel open. Click on panel close. Interaction chime on E.
- [ ] **Music:** Toggle works. Off by default. When on, plays soft instrumental.
- [ ] **Settings:** Volume sliders adjust in real-time. Mute works. Persist after reload.

### Easter Eggs
- [ ] **Discovery:** Find 5+ easter eggs without a guide. Each triggers a message or effect.
- [ ] **Counter:** Easter egg tracker shows progress (if implemented).
- [ ] **Meaning:** Each easter egg reveals a meaningful detail about Subash's journey.

### Contact & Links
- [ ] **Email:** Click email button → opens mailto client.
- [ ] **Resume:** Click resume button → downloads PDF.
- [ ] **LinkedIn:** Click LinkedIn → opens profile in new tab.
- [ ] **GitHub:** All 5 project GitHub links open correct repos.

### Performance & Quality
- [ ] **FPS:** Chrome DevTools FPS meter shows 60 (±2) consistently.
- [ ] **Draw Calls:** < 300 at all times (check with `renderer.info.calls` or SpectorJS).
- [ ] **No Console Errors:** Zero red errors in browser console. Warnings are acceptable if documented.
- [ ] **Responsive:** Works at 1366×768 and 1920×1080 without UI clipping.
- [ ] **Accessibility:** Tab navigation works. Focus rings visible. Reduced motion respected.

### Emotional Sign-Off
- [ ] **Visitor Quote:** Ask a friend to playtest. They should say: *"I explored a university campus and discovered who Subash is."* NOT *"I viewed a portfolio website."*

---

## Post-MVP Immediate Actions (Week 8+)

| Priority | Action |
|----------|--------|
| P0 | Share link with recruiters, friends, and Twitter/LinkedIn |
| P1 | Gather feedback from 5+ playtesters; document in `FEEDBACK.md` |
| P2 | Fix any critical bugs found during playtesting |
| P3 | Plan V1.1 roadmap (day/night cycle, weather, full 20 easter eggs) |
| P4 | Add analytics (Vercel Analytics or Plausible) to track visitor behavior |
| P5 | Write a blog post / Twitter thread about the build process |

---

*End of Sprint 06. MVP is shipped. The campus is alive. 🎓*
