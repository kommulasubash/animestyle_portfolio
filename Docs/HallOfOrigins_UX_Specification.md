# Hall Of Origins — UX Specification

## Document Identity

| Field | Value |
|---|---|
| **Project** | Hall Of Origins |
| **Type** | Immersive Exhibition / Gallery Experience |
| **Version** | 1.0 |
| **Date** | 2026-06-27 |
| **Status** | Production-Ready Specification |

---

## 1. Player Entry

### Entry Point
The Hall Of Origins is accessed from the main portfolio hub via a **threshold transition**. The player stands at the mouth of a darkened corridor. A single ambient light source illuminates a framed portal ahead — not a door, but a frame of origin symbols (custom glyphs that encode the artist's signature motifs). The frame pulses slowly, breathing with soft light.

### Entry Sequence

| Step | Element | Behavior |
|---|---|---|
| 1 | **Arrival State** | Player spawns facing the portal frame. Camera is locked for 2s. Ambient audio fades in (low drone + faint wind). |
| 2 | **Revelation** | The portal frame illuminates more intensely. Origin glyphs animate in sequence — each glyph pulses and settles. Duration: 3s. |
| 3 | **Prompt Reveal** | A subtle UI prompt fades in at screen bottom: `Press Enter · Tap · Step Forward` with a breathing glow. |
| 4 | **Entry Trigger** | On input, the portal activates — a radial light bloom emanates from the frame center. Player camera lurches forward (camera-dolly, 800ms ease-out). |
| 5 | **Landing** | Player emerges into the main Hall chamber. Camera settles. Ambient music swells. |

### Entry Variants

- **Mouse/Touch**: Prompt reads `Click · Tap · Step Forward`
- **Controller**: Prompt reads `Press A · Enter`
- **Keyboard only**: Prompt reads `Press Enter`

### Edge Cases
- If player is idle for >30s on the entry prompt, the glyph animation loops with a gentle reminder pulse.
- Entry is one-directional — once inside, the threshold behind the player fades to black.

---

## 2. Camera Transition

### Core Philosophy
Camera transitions in the Hall Of Origins are **deliberate and cinematic**. Every transition communicates narrative weight — you are not navigating a menu, you are moving through a story.

### Transition Types

#### A. Chamber-to-Chamber (Primary)
Used when moving between major gallery wings.

| Phase | Duration | Motion |
|---|---|---|
| **Lock** | 400ms | Current camera rotation dampens. Player input disabled. |
| **Withdrawal** | 600ms | Camera pulls back (dolly-out) revealing the full chamber. |
| **Corridor Reveal** | 800ms | A transitional corridor fades in via radial wipe. |
| **Approach** | 600ms | Camera dollies into the next chamber. |
| **Settle** | 500ms | Camera finds new framing. Input re-enabled. |

Total: **~2.4s**

#### B. Focus-to-Exhibit (Secondary)
Used when selecting a specific artwork or artifact within a chamber.

| Phase | Duration | Motion |
|---|---|---|
| **Capture** | 300ms | Current view freezes (not a hard cut — motion blur trails slightly). |
| **Framing** | 700ms | Camera reframes to center the selected exhibit. Depth of field narrows. |
| **Arrival** | 500ms | Smooth ease-in to final exhibit view. |

Total: **~1.5s**

#### C. Ambient Drift (Tertiary)
Passive camera movement when player is idle within a chamber.

- Slow orbital drift around the current focal point (0.05°/frame)
- Subtle vertical bob (±5px equivalent over 8s cycle)
- Depth-of-field breathes slightly (focus distance shifts ±0.3m)
- Triggers after 10s of no input

### Camera Easing

All transitions use **custom cubic-bezier curves** — never linear.

| Context | Curve |
|---|---|
| Entry / Forward dolly | `cubic-bezier(0.22, 1, 0.36, 1)` — fast start, long ease-out |
| Pull-back / withdrawal | `cubic-bezier(0.64, 0, 0.78, 0)` — decelerating |
| Focus reframing | `cubic-bezier(0.34, 1.56, 0.64, 1)` — subtle overshoot |
| Ambient drift | `cubic-bezier(0.45, 0, 0.55, 1)` — sinusoidal ease |

### Camera Constraints
- Pitch range: **-30° to +60°** (prevents disorienting flips)
- Roll: locked at 0° except during deliberate cinematic sweeps
- FOV: **60° default**, narrows to **45°** during focus transitions (creates "zoom" feel without dolly)

---

## 3. Interaction Prompt

### Design Language

Prompts in the Hall Of Origins are **unobtrusive but unmistakable**. They exist in the periphery, not the center — they do not compete with the art.

### Prompt Anatomy

```
[ Icon ]  [ Primary Label ]        [ Contextual Sub-label ]
   ○           "Examine"        "Origin Glyph #12 — The First Line"
```

- **Icon**: Context-sensitive. Eye for viewing, hand for touching, expand arrows for zooming.
- **Primary Label**: Single verb, sentence case, max 2 words.
- **Contextual Sub-label**: Only present when specificity adds value — entity name, index, hint.

### Prompt States

| State | Appearance |
|---|---|
| **Idle** | 40% opacity, icon + label only |
| **Available** | 100% opacity, full anatomy, soft glow border |
| **Active** | Scale 1.05x, brighter glow, label changes to verb-ing form ("Examining…") |
| **Disabled** | 20% opacity, grayed icon, no label text |

### Prompt Positioning

- **Vertical**: Always bottom 15% of screen, vertically centered on the prompt zone.
- **Horizontal**: Centered when single prompt. When multiple prompts compete, they stack with 16px gap.
- **Never**: Centered mid-screen, overlapping gallery content, blocking artwork.

### Prompt Timing

| Scenario | Delay | Behavior |
|---|---|---|
| Prompt appears | 200ms after interaction becomes available | Fade in 200ms |
| Prompt idle timeout | 8s | Subtle pulse every 2s after timeout |
| Prompt dismissed | 300ms | Fade out |

### Input Affordance Display

- **First visit**: Show full input label (`Press E to Examine`)
- **Subsequent visits to same exhibit**: Shrink to icon-only after 3 correct interactions
- **Return visits**: Full label reappears on hover/proximity

---

## 4. About Panel

### Purpose
The About Panel is the **artist's voice** within the Hall — a personal, intimate counterpoint to the exhibited work. It should feel like finding a handwritten note inside a museum display case.

### Panel Access

- Triggered by: dedicated "About" glyph in the Hall's entrance chamber + contextual "Read More" prompts on exhibits
- NOT accessible via a menu or button labeled "About" — this maintains narrative immersion

### Panel Types

#### A. Artist Statement Panel
Full-screen overlay with blur backdrop.

| Zone | Content |
|---|---|
| **Header** | Artist name + title ("The Origin Story") |
| **Body** | 400–600 word statement. Left-aligned, generous line-height (1.8). |
| **Media** | Optional: one portrait image (max 40vw) positioned right of text on desktop |
| **Footer** | Social links as minimal icon row, "Close" label in bottom-right |

#### B. Exhibit Context Panel
Slide-in panel from right edge, 60% screen width on desktop, full-width on mobile.

| Zone | Content |
|---|---|
| **Title** | Exhibit name + year |
| **Description** | 150–300 words of provenance, technique notes, or creative backstory |
| **Media** | Detail images in a horizontally scrollable strip |
| **Close** | X icon top-right + "Esc" keyboard hint |

### Typography in Panels

- **Headings**: Same family as Hall (see §9), 32px / 2rem, weight 700
- **Body**: 18px / 1.125rem, weight 400, line-height 1.8
- **Captions**: 14px / 0.875rem, weight 400, color 60% opacity base

### Close Behaviors

| Input | Behavior |
|---|---|
| Click X / Tap close | Panel slides out 300ms, backdrop fades 300ms |
| Press Escape | Same as close |
| Click backdrop | Same as close |
| Swipe down (mobile) | Panel drags down and dismisses if past 40% threshold |

### Accessibility in Panels

- All panels trap focus (Tab cycles within panel)
- First focusable element: close button or first link
- Last focusable element: loops to first
- Screen reader: panels announced as dialogs, live region for dynamic content

---

## 5. Timeline Animation

### Purpose
The Timeline is the **structural spine** of the Hall Of Origins. It tells the story of the artist's journey — from first line to latest work — in a format that is both navigational and narrative.

### Timeline Format

A **horizontal, spatial timeline** anchored to the central Hall chamber. It is not a line graph or a scroll list — it is a physical installation within the virtual space.

### Visual Design

```
            2019              2021              2023              2026
               |                 |                 |                 |
    ───────────●─────────────────●─────────────────●─────────────────●
               |                 |                 |                 |
          [Work Thumbnail]  [Work Thumbnail]  [Work Thumbnail]  [Work Thumbnail]
          "First Lines"     "The Shift"       "Synthesis"       "Hall of Origins"
```

- **Track**: A continuous luminous line with a subtle glow. Color: artist-accent color at 40% opacity.
- **Nodes**: Circular waypoints at each major milestone year. Size: 12px default, 20px on hover.
- **Labels**: Year labels above nodes, work titles below.
- **Thumbnails**: Small preview images (80x60px) appear above work titles on hover.

### Timeline Animation Phases

| Phase | Duration | Description |
|---|---|---|
| **Reveal** | 1.2s | Timeline track draws itself from left to right (SVG stroke-dashoffset animation) |
| **Node Pop** | Sequential, 150ms each | Nodes scale from 0 → 1 with elastic overshoot as the draw reaches each year |
| **Label Fade** | 300ms staggered | Year labels and work titles fade in after their respective nodes pop |
| **Completion** | 400ms | Full glow pulse on the timeline — a "heartbeat" confirming readiness |

### Interactive Behaviors

- **Scrub**: Dragging along the timeline smoothly transitions the camera to the corresponding chamber section. Camera eases along the spatial path, not a hard cut.
- **Hover**: Node enlarges, thumbnail previews, context label appears.
- **Click**: Full camera dolly to the selected era's chamber. Exhibit panel opens automatically after transition completes (500ms delay).
- **Auto-play**: Optional cinematic mode — camera slowly traverses the full timeline with audio narration.

### Mobile Adaptation

- Timeline becomes **vertically oriented** (top to bottom)
- Swipe-up to scrub through time
- Nodes stack with year as primary label, work title as secondary

---

## 6. Exit Flow

### Philosophy
Exiting the Hall Of Origins should feel like leaving a meaningful place — not clicking a back button. The exit is a **ceremonial withdrawal**.

### Exit Triggers

- Player reaches the Hall's "Threshold of Departure" — a secondary portal at the far end of the space
- Player presses a dedicated exit shortcut (Escape key, back gesture on mobile)
- Player's session times out (30 minutes of inactivity)

### Exit Sequence

| Phase | Duration | Element |
|---|---|---|
| **Acknowledge** | 300ms | Player's camera slows to a stop. UI prompt: `Return to Hub` fades in. |
| **Confirmation** | — | Player confirms (Enter / click / tap). If they change their mind, prompt dismisses and camera resumes. |
| **Withdrawal** | 1.5s | Camera dollies backward toward the exit portal. Hall fades from full brightness to dim. Audio volume decreases 50%. |
| **Portal Transit** | 1s | Portal bloom effect — radial light convergence. Player is silhouetted. |
| **Transition** | 800ms | White flash fade to black. Hall music cross-fades to hub ambient. |
| **Return** | — | Player lands in the main portfolio hub, facing the Hall entrance from outside. Hall entrance now glows to indicate "visited." |

### Exit Variants

- **Graceful Exit** (intentional player action): Full ceremonial sequence.
- **Timeout Exit** (inactivity): Skips confirmation. Shorter withdrawal (800ms). No portal bloom — just fade to black.
- **Quick Exit** (Escape held 2s): Immediate fade. Skips all animations. For accessibility — ensures player is never trapped.

### Post-Exit State

- Hall Of Origins is marked as "completed" in session state.
- Return prompt remains available from the hub: a glowing glyph indicating re-entry is possible.
- On re-entry, the entry sequence is replaced by a brief ambient re-introduction (500ms) — no full replay.

---

## 7. Accessibility

### Core Principle
The Hall Of Origins is **universally navigable**. Every player, regardless of ability, can experience the full depth of the space.

### Visual Accessibility

| Feature | Specification |
|---|---|
| **Color Contrast** | All text meets WCAG 2.1 AA (4.5:1 for body, 3:1 for large text). UI elements: 3:1 minimum against adjacent colors. |
| **No Color-Dependent Information** | All color-coded data (timeline nodes, prompt states) has a secondary shape/text indicator. |
| **Reduced Motion Mode** | Respects `prefers-reduced-motion`. All camera transitions become instant cuts. Timeline animation becomes static display. Entry/exit become crossfades. |
| **High Contrast Mode** | Detected via OS setting. All UI elements gain 2px solid borders. Opacity states use solid color swaps instead. |
| **Screen Magnification** | UI scales cleanly from 100% to 400%. No text truncation at 200% zoom. Critical UI stays within central viewport. |

### Motor / Physical Accessibility

| Feature | Specification |
|---|---|
| **Full Keyboard Navigation** | All interactions reachable via Tab / Shift-Tab. Focus order follows visual layout. Enter/Space activates. Arrow keys navigate within components. |
| **No Precision Required** | No interaction requires pixel-perfect clicking. Hit targets minimum 44x44px (WCAG 2.5.5). |
| **No Timed Inputs** | No reflex-based or speed-critical interactions. All prompts persist until dismissed or completed. |
| **Controller Support** | Full functionality via gamepad. Prompts display correct input label. Haptic feedback on major transitions (where supported). |
| **Auto-Navigation Option** | Player can enable an auto-walk mode — camera advances along the timeline on a timer. Fully pauseable. |

### Auditory Accessibility

| Feature | Specification |
|---|---|
| **Subtitles / Captions** | All audio narration includes synchronized captions. Toggle in accessibility settings. |
| **Visual Audio Indicators** | Non-verbal audio cues (ambient swells, transition sounds) have a subtle visual pulse indicator in the UI. |
| **Volume Independence** | UI sounds (prompts, panel opens) adjustable separately from ambient audio. |
| **Monaural Audio** | All audio mixed to be fully informative in one ear. |

### Cognitive Accessibility

| Feature | Specification |
|---|---|
| **Progress Indicators** | Player always knows where they are in the Hall and how much remains to explore. Breadcrumb trail optional. |
| **Plain Language** | All UI labels use clear, simple language. No jargon. |
| **Predictable Navigation** | Consistent patterns throughout. Back always goes to previous location. |
| **Focus Mode** | Optional mode that dims all decorative elements, leaving only the active exhibit and current prompt. |
| **Skip to Content** | Dedicated skip link at Hall entry to jump directly to the timeline. |

### Screen Reader Accessibility

| Feature | Specification |
|---|---|
| **ARIA Landmarks** | `main`, `navigation`, `complementary` (About Panel), `contentinfo` correctly assigned. |
| **Live Regions** | Dynamic content (prompt state changes, panel opens) announced via `aria-live="polite"`. |
| **Alt Text** | All artwork thumbnails and exhibit images have descriptive alt text. Timeline nodes announce year + work title. |
| **Semantic Structure** | Headings use correct hierarchy (h1 for Hall title, h2 for chambers, h3 for exhibits). |

---

## 8. Motion

### Motion Philosophy
Motion in the Hall Of Origins serves **three masters**: orientation (where am I?), emotion (how do I feel?), and storytelling (what does this mean?). Every animation must justify its existence on at least one of these axes. Decorative motion for its own sake is verboten.

### Motion Taxonomy

#### Category 1: Orientation Motion
Helps the player understand spatial relationships and navigate the environment.

- Camera transitions between chambers
- Timeline scrubbing
- Exhibit focus-reframe
- Prompt appearance/disappearance

**Constraint**: Must complete in ≤ 2.5s. Must be interruptible by player input.

#### Category 2: Atmospheric Motion
Sets the emotional tone and makes the space feel alive.

- Ambient camera drift (idle state)
- Portal glyph breathing
- Timeline glow pulse
- Particle systems (dust motes, light motes in beams)
- Background element parallax

**Constraint**: Subtle. Never distracting. Never loops perfectly — introduce micro-variations to prevent hypnotic repetition.

#### Category 3: Feedback Motion
Confirms that player input was received and processed.

- Prompt state transitions
- Panel open/close
- Selection highlight (timeline node, gallery card)
- Error/invalid action shake (subtle, 3px horizontal, 200ms)

**Constraint**: Instant feedback. ≤ 150ms from input to animation start.

### Motion Parameters

| Parameter | Standard Value | Atmospheric Variant |
|---|---|---|
| **Standard Duration** | 300ms | 800ms – 1.5s |
| **Micro-Duration** | 150ms | 300ms |
| **Long Duration** | 600ms | 1.2s |
| **Primary Easing** | `cubic-bezier(0.22, 1, 0.36, 1)` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| **Entrance Easing** | `cubic-bezier(0, 0, 0.2, 1)` | — |
| **Exit Easing** | `cubic-bezier(0.4, 0, 1, 1)` | — |
| **Overshoot Easing** | `cubic-bezier(0.34, 1.56, 0.64, 1)` | — |

### Stagger Patterns

When multiple elements animate in sequence (e.g., timeline nodes, gallery card grid):

- **Stagger delay**: 60ms between items
- **Stagger max**: 8 items before parallel batches (items 1–8 stagger, items 9+ start simultaneously)
- **Direction**: Follows natural reading order (left-to-right, top-to-bottom)

### Motion and Performance

- All animations run on the **compositor thread** where possible (transform, opacity only)
- Animations on layout-triggering properties (width, height, margin, padding) are flagged for review
- Target: **60fps** on mid-range devices (tested on 2019 iPhone SE equivalent)
- Fallback: 30fps acceptable on low-end; disable atmospheric motion automatically when framerate drops below 24fps for 2+ seconds

### Reduced Motion

When `prefers-reduced-motion: reduce` is detected:

| Animation | Behavior |
|---|---|
| Camera transitions | Instant cut |
| Entrance animations | No animation — elements appear immediately |
| Atmospheric motion | Disabled entirely |
| Feedback animations | Instant state change, no transition |
| Timeline scrub | Immediate, no dolly |
| Exit sequence | 300ms crossfade only |

---

## 9. Typography

### Type System Overview

The Hall Of Origins uses a **two-family system**: one for UI and navigation, one for narrative content. This separation prevents the interface from competing with the art.

### Font Families

| Role | Font | Rationale |
|---|---|---|
| **UI / Navigation** | **Space Grotesk** | Geometric, slightly quirky. Modern without being cold. Excellent at small sizes. Distinctive enough to feel designed. |
| **Narrative / Statement** | **Fraunces** | Variable optical-size serif. Warm, literary, with personality in the italics. Perfect for the About Panel's artist statement. |

### Fallback Stack

```
Space Grotesk → Inter → system-ui → sans-serif
Fraunces → Playfair Display → Georgia → serif
```

### Type Scale

Using a **Major Third** scale (1.25 ratio) with a 16px base:

| Token | Size | Rem | Usage |
|---|---|---|---|
| `text-xs` | 12.8px | 0.8rem | Timestamps, metadata |
| `text-sm` | 14px | 0.875rem | Prompt sub-labels, captions |
| `text-base` | 16px | 1rem | Body text in panels |
| `text-lg` | 20px | 1.25rem | Prompt primary labels |
| `text-xl` | 25px | 1.563rem | Section headers (chamber titles) |
| `text-2xl` | 31px | 1.953rem | Panel headings |
| `text-3xl` | 39px | 2.441rem | Hall title |
| `text-4xl` | 49px | 3.052rem | Landing / hero title (entry state only) |

### Type Weight Usage

| Weight | Values | Usage |
|---|---|---|
| **Light** | 300 | Fraunces only — pull quotes, large decorative numerals |
| **Regular** | 400 | Body text, sub-labels, metadata |
| **Medium** | 500 | Space Grotesk — UI labels, prompt text |
| **Bold** | 700 | Headings, panel titles, section identifiers |

### Line Height

| Context | Value | Rationale |
|---|---|---|
| Body text (panels) | 1.8 | Generous for readability |
| UI labels | 1.4 | Compact but not cramped |
| Headings | 1.2 | Tight for visual punch |
| Captions | 1.5 | Balanced for small size |

### Letter Spacing

| Context | Value |
|---|---|
| Uppercase labels | 0.1em |
| Body text | 0 (normal) |
| Large display text | -0.02em (slight tightening) |
| Numeric sequences (timeline) | 0.15em (tabular-nums feature) |

### Color Variables

| Token | Value | Usage |
|---|---|---|
| `--color-text-primary` | `#F5F0E8` | Body text, labels |
| `--color-text-secondary` | `#A89F94` | Sub-labels, metadata |
| `--color-text-accent` | `#E8C547` | Active prompts, selected states |
| `--color-text-inverse` | `#1A1714` | Text on light backgrounds |
| `--color-text-caption` | `#6B635A` | Timestamps, tertiary info |

*Note: Colors above are warm-neutral defaults. Palette should be adapted to match the artist's visual identity — warm parchment tones are recommended to contrast with digital gallery sterility.*

### Responsive Type

| Breakpoint | Behavior |
|---|---|
| **Mobile (< 640px)** | Scale factor 0.85. Prompt text `text-lg` → `text-base`. |
| **Tablet (640–1024px)** | Scale factor 0.9. Two-column panel layouts. |
| **Desktop (> 1024px)** | Full scale. Panel side-by-side layouts. |

---

## Appendix: Interaction Matrix

| Context | Prompt | Primary Action | Secondary Action |
|---|---|---|---|
| Hall entry | "Enter" | Enter Hall | — |
| Chamber navigation | "Explore" | Enter chamber | — |
| Exhibit proximity | "Examine" | Open exhibit focus | "Read More" (About) |
| Timeline node | "Visit" | Dolly to era | "Quick View" (preview only) |
| About trigger | "Read More" | Open About Panel | — |
| Panel close | "Close" / "Back" | Dismiss panel | — |
| Timeline scrub | — | Drag along track | Click node for jump |
| Exit portal | "Return" | Initiate exit | — |
| Settings | "Settings" | Open settings panel | — |

---

*End of Hall Of Origins UX Specification v1.0*
