# UI-WIREFRAMES.md

# Subash University — UI Wireframes

> **Version:** 1.0  
> **Phase:** Production Design  
> **Purpose:** Production-ready wireframe specifications for all UI screens  
> **Reference:** UI-BIBLE.md, UI-COMPONENT-SPEC.md, MOTION-DESIGN-BIBLE.md

---

## Table of Contents

1. [Main HUD](#1-main-hud)
2. [Interaction Prompt](#2-interaction-prompt)
3. [About Panel](#3-about-panel)
4. [Skills Panel](#4-skills-panel)
5. [Project Detail Panel](#5-project-detail-panel)
6. [Settings Screen](#6-settings-screen)
7. [Loading Screen](#7-loading-screen)
8. [Pause Menu](#8-pause-menu)

---

## Global Design Tokens

```css
:root {
  /* Colors */
  --color-bg-primary: #0a0f1a;
  --color-bg-secondary: #151c2c;
  --color-accent: #00d4ff;
  --color-accent-gold: #f5a623;
  --color-text-primary: #f1f5f9;
  --color-text-secondary: #94a3b8;
  --color-text-muted: #64748b;
  --color-glass: rgba(15, 23, 42, 0.85);
  --color-border: rgba(255, 255, 255, 0.08);
  
  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  
  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-panel: 0 0 40px rgba(0, 212, 255, 0.08), 0 25px 50px rgba(0, 0, 0, 0.5);
  --shadow-hover: 0 8px 24px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 212, 255, 0.1);
  
  /* Easing */
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-enter: cubic-bezier(0, 0, 0.2, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

---

# 1. Main HUD

> **Screen ID:** MainHUD  
> **File Location:** ui/hud/MainHUD.tsx  
> **Priority:** Always visible during exploration

## Purpose

The Main HUD provides persistent contextual awareness without competing with the 3D world.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                                                             |
|  +---------------------+                                                    |
|  | Hall of Origins     |  <- Building name (top-left, fades after 3s)      |
|  | "Where it began"    |                                                    |
|  +---------------------+                                                    |
|                                                                             |
|                                                                             |
|                              [CROSSHAIR]                                   |
|                                   O                                        |
|                                                                             |
|                                                                             |
|  +---------------------------------------------------------------------+   |
|  | WASD Move  |  Shift: Run  |  E: Interact  |  M: Map  |  ?: Help  |   |
|  +---------------------------------------------------------------------+   |
|  <- Control hints (bottom-left, fades after 10s)                         |
|                                                                             |
|                                           +-------+                        |
|                                           | _SETTINGS |  <- Settings      |
|                                           +-------+    (bottom-right)      |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Screen margins | 5% |
| Building name padding | 16px |
| Control hints gap | 12px |
| Corner button spacing | 16px |

---

## Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Building name | Geist | 600 | 18px |
| Building subtitle | Geist | 400 | 14px |
| Control keys | JetBrains Mono | 500 | 12px |
| Control labels | Geist | 400 | 12px |

---

## Motion

### Building Name Entrance
- Duration: 400ms
- Easing: ease-enter
- Properties: opacity 0->1, translateY -10->0
- Auto-hide: Fades after 3 seconds

### Control Hints Fade
- Initial: Full opacity
- Fade trigger: 10 seconds of no input
- Fade duration: 500ms to 30% opacity
- Restore: Any user input

### Crosshair Pulse (on interactable)
- Duration: 400ms loop
- Easing: ease-in-out
- Properties: scale 1->1.3->1, opacity 0.4->1->0.4

---

## Accessibility

- role="status" for building name
- role="toolbar" for control hints
- High contrast mode: Solid backgrounds
- Screen reader: Announces location changes
- Reduced motion: Static crosshair

---

## Implementation Notes

1. Z-Index: HUD at z-index 100
2. Pointer-events: none on all HUD elements except buttons
3. State: Managed via Zustand playerStore
4. Desktop-first for MVP

---

# 2. Interaction Prompt

> **Component ID:** InteractionPrompt  
> **File Location:** ui/prompts/InteractionPrompt.tsx

## Purpose

The Interaction Prompt bridges the 3D world and UI layer, appearing when player aims at interactable objects.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                                                             |
|                                                                             |
|                                                                             |
|                              +-------------------+                            |
|                              |   [E]             |                            |
|                              |   Interact        |                            |
|                              +-------------------+                            |
|                              <- 20% from bottom, centered                    |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Prompt width | auto (120-180px) |
| Prompt height | 48px |
| Icon size | 20px |
| Icon-label gap | 8px |
| Padding | 12px 20px |
| Border radius | 24px |

---

## Typography

| Element | Style |
|---------|-------|
| Key indicator | JetBrains Mono 600 14px |
| Action label | Geist 500 13px uppercase |

---

## Motion

### Appear Animation
- Duration: 200ms
- Easing: ease-enter
- Stagger: Icon appears 50ms before label

### Idle Pulse
- Duration: 2s loop
- Properties: border glow 50%->100%->50%

### Locked State
- Quick shake (x: 0->-3->3->-2->0)
- Border flashes red

---

## States

| State | Visual |
|-------|--------|
| Hidden | opacity: 0, scale: 0.9 |
| Visible | Full opacity, subtle pulse |
| Locked | Grayed, lock icon overlay |
| Active | Expanded, brighter glow |

---

## Accessibility

- role="status" with aria-live="polite"
- Dynamic aria-label based on interactable
- Screen reader announces targets

---

# 3. About Panel

> **Component ID:** AboutPanel  
> **File Location:** ui/panels/AboutPanel.tsx  
> **Data Source:** portfolio/data/about.ts

## Purpose

The About Panel tells Subash's personal story through emotional, museum-like narrative.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                          +-------------------------------+   |
|                                          | +-------------------------+ |   |
|                                          | | [Avatar]         [X]   | |   |
|                                          | |                         | |   |
|                                          | | ABOUT SUBASH            | |   |
|                                          | | "The story behind       | |   |
|                                          | |  the code"             | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | | THE JOURNEY              | |   |
|                                          | |                          | |   |
|                                          | | o---o---o---o           | |   |
|                                          | | 2018 2020 2022 2024    | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | | WHAT I BELIEVE          | |   |
|                                          | | +-------+ +-------+   | |   |
|                                          | | | Code  | | Design|   | |   |
|                                          | | |Quality| |Thinking|   | |   |
|                                          | | +-------+ +-------+   | |   |
|                                          | +-------------------------+ |   |
|                                          +-------------------------------+   |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Panel width | min(520px, 90vw) |
| Panel max-height | 85vh |
| Panel padding | 24px |
| Section gap | 24px |
| Avatar size | 80px |

---

## Typography

| Element | Style |
|---------|-------|
| Panel title | Geist 700 32px |
| Section label | Geist 500 11px uppercase cyan |
| Body text | Geist 400 14px line-height 1.6 |

---

## Motion

### Panel Open
- Duration: 400ms
- Sequence: Backdrop(200ms) -> Panel slide(300ms) -> Content stagger(100ms each)

### Panel Close
- Duration: 300ms
- Sequence: Content fade(100ms) -> Panel slide(200ms) -> Backdrop(150ms)

---

## Accessibility

- role="dialog" with aria-modal="true"
- Focus trap when open
- Screen reader announces open/close

---

# 4. Skills Panel

> **Component ID:** SkillsPanel  
> **File Location:** ui/panels/SkillsPanel.tsx  
> **Data Source:** portfolio/data/skills.ts

## Purpose

The Skills Panel showcases technical depth through visually engaging interactive displays.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                          +-------------------------------+   |
|                                          | [AI Icon] SKILLS      [X]   |   |
|                                          | The technical stack           |   |
|                                          |                              |   |
|                                          | [AI/ML] [Full-Stack]       |   |
|                                          | [Cloud] [Mobile] [Tools]   |   |
|                                          |                              |   |
|                                          | AI & MACHINE LEARNING       |   |
|                                          | ----------------------------- |   |
|                                          |                              |   |
|                                          | PyTorch      --------  80%  |   |
|                                          | TensorFlow   -------   70%  |   |
|                                          | LangChain    ------    60%  |   |
|                                          |                              |   |
|                                          | +---------+ +---------+     |   |
|                                          | |Projects | |Use Cases|     |   |
|                                          | |   3    | | NLP,CV  |     |   |
|                                          | +---------+ +---------+     |   |
|                                          +-------------------------------+   |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Panel width | min(600px, 92vw) |
| Tab height | 44px |
| Skill bar height | 8px |
| Skill bar gap | 12px |

---

## Motion

### Tab Switch
- Duration: 200ms
- Outgoing: opacity 1->0, translateY 0->-10px
- Incoming: opacity 0->1, translateY 10->0

### Skill Bar Fill
- Duration: 800ms
- Easing: ease-out
- Stagger: 100ms between skills

---

## Accessibility

- role="tablist" for tab navigation
- role="tab" with aria-selected
- Keyboard: 1-5 keys jump to tabs

---

# 5. Project Detail Panel

> **Component ID:** ProjectDetailPanel  
> **File Location:** ui/panels/ProjectDetailPanel.tsx

## Purpose

The Project Detail Panel presents shipped work in an interactive gallery format.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                          +-------------------------------+   |
|                                          | [Code Icon] PROJECT   [X]   |   |
|                                          | MindFlow AI                  |   |
|                                          |                              |   |
|                                          | +-------------------------+ |   |
|                                          | |                         | |   |
|                                          | |   [Project Screenshot]  | |   |
|                                          | |         16:9           | |   |
|                                          | |                         | |   |
|                                          | |  [<]      [oooo]   [>] | |   |
|                                          | +-------------------------+ |   |
|                                          |                              |   |
|                                          | MindFlow AI            4.8 |   |
|                                          | AI-powered task management   |   |
|                                          |                              |   |
|                                          | [React] [Python] [GPT-4]   |   |
|                                          |                              |   |
|                                          | FEATURED FEATURES          |   |
|                                          | +-----+ +-----+ +-----+   |   |
|                                          | | NLP | | Tags | |Team |   |   |
|                                          | +-----+ +-----+ +-----+   |   |
|                                          |                              |   |
|                                          | [View Demo] [GitHub]        |   |
|                                          +-------------------------------+   |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Panel width | min(680px, 94vw) |
| Screenshot height | max 400px |
| Tech tag gap | 8px |
| Feature card gap | 12px |

---

## Motion

### Carousel Slide
- Duration: 300ms
- Properties: transform translateX, opacity crossfade

### Feature Rating Animation
- Duration: 600ms
- Fill dots animate in sequence

---

## Accessibility

- role="dialog" with aria-modal="true"
- aria-roledescription="carousel"
- Arrow keys for carousel navigation

---

# 6. Settings Screen

> **Component ID:** SettingsScreen  
> **File Location:** ui/menus/SettingsScreen.tsx

## Purpose

The Settings Screen provides control over audio, visuals, accessibility, and performance.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                          +-------------------------------+   |
|                                          |        SETTINGS       [X]   |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | | AUDIO                    | |   |
|                                          | | ------------------------- | |   |
|                                          | | Master Volume  ----o---- 75%| |   |
|                                          | | Ambient Sound  ---o----- 60%| |   |
|                                          | | UI Sounds     -----o--- 80%| |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | | VISUALS                  | |   |
|                                          | | ------------------------- | |   |
|                                          | | Particles    [Toggle ON] | |   |
|                                          | | Shadows      [Toggle ON] | |   |
|                                          | | Quality      [oOO] Low   | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | | ACCESSIBILITY            | |   |
|                                          | | ------------------------- | |   |
|                                          | | Reduce Motion [Toggle]   | |   |
|                                          | | High Contrast [Toggle]   | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | [Reset Defaults] [Save]      |   |
|                                          +-------------------------------+   |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Modal width | min(480px, 90vw) |
| Modal padding | 24px |
| Section gap | 24px |
| Slider thumb | 16px |
| Toggle size | 48x24px |

---

## Components

### Slider
- Track: 4px height, dark gray
- Fill: Gradient cyan
- Thumb: 16px circle white

### Toggle
- Off: Gray track, left circle
- On: Cyan track, right circle
- Transition: 200ms with bounce

---

## Motion

### Modal Open
- Duration: 300ms
- Backdrop: Fade in 200ms
- Modal: Scale 0.95->1 + opacity 0->1

### Toggle Animation
- Duration: 200ms
- Easing: ease-bounce
- Thumb overshoots at end

---

## Accessibility

- role="dialog" with aria-modal="true"
- Sliders: aria-valuemin/max/now
- Toggles: role="switch" with aria-checked

---

# 7. Loading Screen

> **Component ID:** LoadingScreen  
> **File Location:** ui/screens/LoadingScreen.tsx

## Purpose

The Loading Screen provides branded feedback during asset loading.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                                                             |
|                              +---------------------+                         |
|                              |                     |                         |
|                              |                     |                         |
|                              |      [Logo]        |                         |
|                              |    SUBASH UNI      |                         |
|                              |                     |                         |
|                              |  --------------------  | <- Progress bar     |
|                              |                     |                         |
|                              |    Loading...       |                         |
|                              |                     |                         |
|                              |   o  o  o  o  o    | <- Ambient dots      |
|                              |                     |                         |
|                              +---------------------+                         |
|                                                                             |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Container max-width | 400px |
| Container padding | 48px |
| Logo size | 80px |
| Progress bar height | 4px |
| Dot spacing | 8px |

---

## Typography

| Element | Style |
|---------|-------|
| Title | Geist 700 24px |
| Progress text | Geist 400 14px muted |

---

## Motion

### Logo Entrance
- Duration: 500ms
- Properties: opacity 0->1, scale 0.9->1, y -20->0

### Progress Bar Fill
- Duration: 300ms per update
- Properties: scaleX animation

### Exit Animation
- Duration: 600ms
- Logo pulses then fades
- Dispatch loading-complete event

---

## Loading Stages

| Stage | Text | Progress |
|-------|------|----------|
| 1 | "Initializing experience..." | 0-20% |
| 2 | "Loading campus environment..." | 20-60% |
| 3 | "Preparing interactive elements..." | 60-85% |
| 4 | "Almost ready..." | 85-100% |
| 5 | "Welcome to Subash University" | Complete |

---

## Accessibility

- role="progressbar" with aria-valuenow
- aria-live="polite" for status
- Reduced motion: Static logo

---

# 8. Pause Menu

> **Component ID:** PauseMenu  
> **File Location:** ui/menus/PauseMenu.tsx

## Purpose

The Pause Menu provides game controls, settings access, and exit functionality.

---

## Layout

```
+-----------------------------------------------------------------------------+
|                                          +-------------------------------+   |
|                                          |                               |   |
|                                          |         PAUSED               |   |
|                                          |    Subash University          |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | |      > Resume           | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | |      Settings           | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | |      Accessibility      | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | |      Controls Help       | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          | +-------------------------+ |   |
|                                          | |      Exit Campus         | |   |
|                                          | +-------------------------+ |   |
|                                          |                               |   |
|                                          |    Press ESC to resume      |   |
|                                          +-------------------------------+   |
+-----------------------------------------------------------------------------+
```

---

## Spacing

| Element | Value |
|---------|-------|
| Modal width | min(360px, 85vw) |
| Modal padding | 32px |
| Button gap | 12px |
| Button height | 52px |
| Button icon gap | 12px |

---

## Typography

| Element | Style |
|---------|-------|
| Pause title | Geist 700 32px |
| Button text | Geist 500 16px |
| Footer hint | Geist 400 12px muted |

---

## Button Hierarchy

| Button | Priority | Action |
|--------|----------|--------|
| Resume | Primary | Close menu, resume game |
| Settings | Secondary | Open settings overlay |
| Accessibility | Secondary | Open quick a11y panel |
| Controls | Secondary | Show controls reference |
| Exit Campus | Danger | Confirm dialog, then exit |

---

## Motion

### Menu Open
- Duration: 350ms
- Backdrop: Fade in 200ms
- Modal: Scale 0.95->1
- Buttons: Stagger in from bottom

### Button Hover
- Duration: 150ms
- Properties: Background lightens, scale 1.02

---

## Accessibility

- role="dialog" with aria-modal="true"
- First focus: Resume button
- Escape key always closes
- Screen reader: Announces "Game paused"

---

# Common Patterns

## Panel Base Styles

```css
.panel {
  background: var(--color-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-panel);
}

.panel.open {
  transform: translateX(0);
  opacity: 1;
}

.panel.closed {
  transform: translateX(100px);
  opacity: 0;
  pointer-events: none;
}
```

## Backdrop Overlay

```css
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  z-index: 99;
  opacity: 0;
  pointer-events: none;
}
```

---

# Accessibility Checklist (All Screens)

- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible (2px cyan outline)
- [ ] Color not sole indicator of state
- [ ] Touch targets minimum 44px
- [ ] Text contrast meets WCAG AA
- [ ] Screen reader announces dynamic changes
- [ ] Reduced motion respected
- [ ] No autoplay audio
- [ ] Images have descriptive alt text
- [ ] Form controls have labels

---

# Animation Quick Reference

| Animation | Duration | Easing | Properties |
|-----------|----------|--------|------------|
| Fade In | 200ms | ease-smooth | opacity |
| Fade Out | 150ms | ease-exit | opacity |
| Slide In Right | 300ms | ease-smooth | translateX |
| Panel Open | 350ms | ease-smooth | transform opacity |
| Panel Close | 250ms | ease-exit | transform opacity |
| Scale In | 250ms | ease-bounce | scale opacity |

---

**END OF UI-WIREFRAMES.md**

Document Version: 1.0
Last Updated: 2026-06-26
Author: Design System Team
