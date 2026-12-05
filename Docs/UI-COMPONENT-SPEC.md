# UI-COMPONENT-SPEC.md

# Subash University — UI Component Specification

> **Version:** 1.0  
> **Phase:** Production Design  
> **Owner:** Lead UX Designer / Art Director  
> **Purpose:** Production-ready UI specifications for engineering implementation  
> **Design Philosophy:** Museum + Apple + Modern University — smooth, minimal, premium

---

## Design System Foundation

### Design Principles

1. **Environment First** — UI enhances immersion, never dominates it. Panels float over the 3D world with transparency and blur, maintaining spatial awareness.

2. **Discovery-Driven** — Information reveals itself through interaction, not information dumps. UI supports this by appearing contextually near relevant objects.

3. **Premium Feel** — Every interaction should feel intentional and polished. Zero visual or interaction shortcuts.

4. **Accessibility Universal** — No visitor excluded. Keyboard navigation, screen reader support, and reduced motion are first-class requirements.

### Visual Language

#### Color Palette

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| **Primary Background** | Deep Navy | `#0a0f1a` | Panel backgrounds, overlays |
| **Secondary Background** | Slate Blue | `#151c2c` | Card backgrounds, nested elements |
| **Glass Surface** | Semi-transparent | `rgba(15, 23, 42, 0.85)` | Panel glass effect |
| **Primary Accent** | Cyan Glow | `#00d4ff` | Interactive highlights, progress bars, focus rings |
| **Secondary Accent** | Warm Gold | `#f5a623` | Achievements, special callouts |
| **Success** | Emerald | `#10b981` | Completed states, confirmations |
| **Text Primary** | Soft White | `#f1f5f9` | Headings, primary content |
| **Text Secondary** | Cool Gray | `#94a3b8` | Body text, descriptions |
| **Text Muted** | Slate | `#64748b` | Labels, timestamps, metadata |
| **Border** | Glass Border | `rgba(255, 255, 255, 0.08)` | Panel borders, dividers |
| **Error** | Coral Red | `#ef4444` | Error states |

#### Typography

| Element | Font Family | Weight | Size | Line Height | Letter Spacing |
|---------|-------------|--------|------|-------------|----------------|
| **Display** | Geist (or system serif fallback) | 700 | 32px / 2rem | 1.2 | -0.02em |
| **H1** | Geist | 600 | 24px / 1.5rem | 1.3 | -0.01em |
| **H2** | Geist | 600 | 20px / 1.25rem | 1.4 | 0 |
| **H3** | Geist | 500 | 16px / 1rem | 1.4 | 0 |
| **Body** | Geist | 400 | 14px / 0.875rem | 1.6 | 0 |
| **Small** | Geist | 400 | 12px / 0.75rem | 1.5 | 0.02em |
| **Label** | Geist | 500 | 11px / 0.6875rem | 1.4 | 0.08em |
| **Code** | JetBrains Mono (or system mono) | 400 | 13px / 0.8125rem | 1.5 | 0 |

#### Spacing System

Base unit: `4px`

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Icon gaps, tight spacing |
| `space-2` | 8px | Internal component padding |
| `space-3` | 12px | Element gaps |
| `space-4` | 16px | Standard padding |
| `space-5` | 20px | Section spacing |
| `space-6` | 24px | Panel padding |
| `space-8` | 32px | Major section gaps |
| `space-10` | 40px | Panel margins from edges |
| `space-12` | 48px | Large separations |

#### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 6px | Small buttons, badges |
| `radius-md` | 10px | Cards, inputs |
| `radius-lg` | 16px | Panel corners |
| `radius-xl` | 24px | Large panels |
| `radius-full` | 9999px | Pills, circular elements |

#### Shadows & Effects

```css
/* Panel Glow */
--shadow-panel: 0 0 40px rgba(0, 212, 255, 0.08),
                0 25px 50px rgba(0, 0, 0, 0.5);

/* Element Shadow */
--shadow-element: 0 4px 12px rgba(0, 0, 0, 0.3);

/* Hover Lift */
--shadow-hover: 0 8px 24px rgba(0, 0, 0, 0.4),
                0 0 20px rgba(0, 212, 255, 0.1);

/* Glow Effect */
--glow-accent: 0 0 20px rgba(0, 212, 255, 0.4);
```

#### Motion Philosophy

All animations must:
- **Ease naturally** — Never linear, always using organic easing curves
- **Support interruption** — Mid-animation state changes must be graceful
- **Maintain responsiveness** — No animation exceeds 600ms for UI elements
- **Respect accessibility** — Reduced motion preference disables all transforms

**Easing Curves:**
- `ease-smooth`: `cubic-bezier(0.4, 0, 0.2, 1)` — Standard transitions
- `ease-bounce`: `cubic-bezier(0.34, 1.56, 0.64, 1)` — Playful feedback
- `ease-enter`: `cubic-bezier(0, 0, 0.2, 1)` — Elements entering view
- `ease-exit`: `cubic-bezier(0.4, 0, 1, 1)` — Elements leaving view

**Duration Scale:**
| Type | Duration | Examples |
|------|----------|----------|
| Micro | 100-150ms | Hover states, focus rings |
| Standard | 250-300ms | Panel opens, toggles |
| Deliberate | 400-500ms | Large panel transitions |
| Cinematic | 600-800ms | Loading screens, major scene transitions |

---

## Component Specifications

---

### 1. Interaction Prompt Component

> **Component ID:** `InteractionPrompt`  
> **File Location:** `ui/prompts/InteractionPrompt.tsx`

#### Purpose

The Interaction Prompt is the bridge between the 3D world and the UI layer. It appears contextually when the player aims at or approaches an interactable object, communicating what action is available without breaking immersion.

#### Visual Design

**Layout:**
- Positioned at screen center, 20% from bottom
- Horizontally centered, fixed vertical offset
- Floats above the 3D world with `pointer-events: none`

**Structure:**
```
┌─────────────────────────────────────────┐
│                                         │
│              [Key Icon]                 │
│              Press E                    │
│                                         │
└─────────────────────────────────────────┘
```

**Visual Treatment:**
- Semi-transparent dark pill shape (`rgba(0, 0, 0, 0.7)`)
- Subtle border glow matching interaction type
- Icon representing the interaction type (keyboard key, hand cursor, etc.)
- Text in small caps, high contrast white

**Size:**
- Width: `auto` (content-driven), max `200px`
- Height: `48px`
- Border radius: `24px` (full pill)

#### States

| State | Visual Treatment | Animation |
|-------|------------------|-----------|
| **Hidden** | `opacity: 0`, `scale: 0.9` | — |
| **Visible (Default)** | Full opacity, subtle pulse on icon | Fade in + scale from 0.95 → 1, 200ms ease-smooth |
| **Proximity** | Slight increase in glow intensity | Pulsing border glow |
| **Locked** | Grayed out, lock icon | Subtle shake on attempt |
| **Transitioning** | During scene/panel change | Instant hide |

#### Animations

**Appear Animation:**
- Duration: 200ms
- Easing: ease-enter
- Properties: opacity 0→1, scale 0.95→1
- Stagger: Icon then text (50ms delay)

**Pulse Animation (idle):**
- Duration: 2s
- Easing: ease-in-out
- Properties: subtle border glow intensity 50% → 100% → 50%
- Loop: Infinite, paused when not visible

**Disappear Animation:**
- Duration: 150ms
- Easing: ease-exit
- Properties: opacity 1→0, scale 1→0.95

#### Responsive Behavior

- **Desktop (1366px+):** Full size, centered
- **Laptop (1024px):** Same as desktop, slightly smaller text (13px)
- **Tablet (768px):** Touch prompt "Tap to interact" replaces keyboard hint
- **Small Desktop (1280px):** Standard size

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `E` | Trigger interaction |
| `F` | Alternative interaction (contextual) |
| `Space` | Alternative interaction (contextual) |

#### Accessibility Requirements

- `role="status"` with `aria-live="polite"` for screen reader announcement
- High contrast mode: White text on solid dark background
- Focus visible: Cyan glow ring when gamepad/keyboard navigation active
- Audio cue option: Subtle "prompt appear" sound (configurable)
- `aria-label`: Dynamic based on interactable ("Press E to open panel", "Press E to read plaque")

---

### 2. About Me Panel

> **Component ID:** `AboutPanel`  
> **File Location:** `ui/panels/AboutPanel.tsx`  
> **Data Source:** `portfolio/data/about.ts`

#### Purpose

The About Panel tells Subash's personal story through an emotional, museum-like narrative experience. It is NOT a resume dump — it reveals personality, values, and journey through carefully curated content sections.

#### Visual Design

**Layout:**
- Positioned: Right side of screen, 5% from right edge
- Vertically centered, full height consideration with scroll
- Width: `min(520px, 90vw)`
- Maximum height: `85vh` with internal scroll

**Structure:**
```
┌────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────┐  │
│ │ [Avatar/Photo]              [Close ×]    │  │
│ │                                                  │  │
│ │ # About Subash                                  │  │
│ │ "The story behind the code"                    │  │
│ └──────────────────────────────────────────┘  │
│                                                │
│ ┌──────────────────────────────────────────┐  │
│ │ THE JOURNEY                                │  │
│ │ [Timeline visualization]                  │  │
│ │                                            │  │
│ │ ● 2018 — The Spark                        │  │
│ │ ● 2020 — The Grind                        │  │
│ │ ● 2022 — The Breakthrough                  │  │
│ │ ● 2024 — The Vision                        │  │
│ └──────────────────────────────────────────┘  │
│                                                │
│ ┌──────────────────────────────────────────┐  │
│ │ EDUCATION                                  │  │
│ │ [Degree cards with institution logos]      │  │
│ └──────────────────────────────────────────┘  │
│                                                │
│ ┌──────────────────────────────────────────┐  │
│ │ WHAT I BELIEVE                             │  │
│ │ [Values as icon + text cards]              │  │
│ └──────────────────────────────────────────┘  │
│                                                │
│ ┌──────────────────────────────────────────┐  │
│ │ BEYOND THE CODE                            │  │
│ │ [Interests as visual chips/tags]           │  │
│ └──────────────────────────────────────────┘  │
└────────────────────────────────────────────────┘
```

#### Visual Hierarchy

**Header Section:**
- Avatar: 80px circular with subtle glow border
- Title: Display size (32px), bold, primary text color
- Subtitle: Body size, muted color, italic

**Section Headers:**
- Label style: Uppercase, 11px, 0.08em letter spacing, cyan accent color
- Section title: H2 (20px), bold, primary text
- Divider: 1px gradient line (transparent → cyan → transparent)

**Content Cards:**
- Background: Secondary background with subtle border
- Padding: 16px
- Border radius: 10px
- Hover: Subtle lift and glow

#### Typography

| Element | Style |
|---------|-------|
| Panel Title | Display / 700 / 32px |
| Section Title | H2 / 600 / 20px |
| Body Text | Body / 400 / 14px / 1.6 line-height |
| Timeline Year | Label / 600 / 12px / cyan accent |
| Timeline Event | Body / 400 / 14px |
| Quote | Body / 400 / 14px / italic / muted |

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Not rendered (unmounted) |
| **Opening** | Slide from right + fade in (400ms) |
| **Open** | Full visibility, scroll enabled |
| **Scrolling** | Subtle parallax on header image |
| **Closing** | Slide out right + fade (300ms) |

#### Animations

**Panel Open:**
```
Duration: 400ms
Easing: ease-smooth
Sequence:
  1. Backdrop overlay fades in (200ms)
  2. Panel slides from x: 100px → 0 (300ms, delayed 50ms)
  3. Content staggers in section by section (100ms delay each)
```

**Panel Close:**
```
Duration: 300ms
Easing: ease-exit
Sequence:
  1. Content fades (100ms)
  2. Panel slides to x: 100px (200ms)
  3. Backdrop fades out (150ms)
```

**Section Reveal (on scroll into view):**
```
Duration: 500ms
Easing: ease-enter
Properties: opacity 0→1, translateY 20px→0
Trigger: Intersection Observer at 20% threshold
```

#### Content Sections

**1. Hero/Header**
- Avatar image (circular, 80px, cyan glow border)
- Name: "Subash"
- Tagline: A personal quote or role description
- One-line intro

**2. The Journey (Timeline)**
- Vertical timeline with milestone markers
- Each milestone: Year, title, 1-2 sentence description
- Visual connector between milestones (gradient line)
- 4-6 key moments from 2018-2024

**3. Education**
- Institution name
- Degree/certification
- Year range
- Optional: Institution logo (loaded lazily)

**4. What I Believe (Values)**
- 3-4 core values
- Each: Icon + title + one-line explanation
- Visual cards, not bullet list

**5. Beyond the Code (Interests)**
- Visual tag chips
- Photography, gaming, hiking, coffee, etc.
- Subtle icons, hover reveals label

#### Transitions

- **Panel → Panel:** Cross-fade content (200ms)
- **Panel → Loading:** Content skeleton pulses
- **Error state:** Friendly message with retry button

#### Responsive Behavior

| Breakpoint | Width | Adjustments |
|------------|-------|-------------|
| 1920px+ | 520px | Full experience |
| 1440px | 480px | Slightly narrower |
| 1366px | 440px | Compact margins |
| 1024px | 400px | Stack sections vertically |
| <1024px | 90vw, max 420px | Mobile panel experience |

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Escape` | Close panel |
| `Tab` | Navigate through sections |
| `Shift+Tab` | Navigate backwards |
| `↑` / `↓` | Scroll within panel |
| `Home` | Scroll to top |
| `End` | Scroll to bottom |

#### Accessibility Requirements

- `role="dialog"` with `aria-modal="true"`
- `aria-labelledby`: References panel title
- `aria-describedby`: References panel purpose
- Focus trap: Tab cycles within panel when open
- First focusable element: Close button
- Screen reader: Announces panel open/close
- High contrast mode: Borders increase, blur reduces
- Reduced motion: Instant open/close, no stagger

---

### 3. Skills Panel

> **Component ID:** `SkillsPanel`  
> **File Location:** `ui/panels/SkillsPanel.tsx`  
> **Data Source:** `portfolio/data/skills.ts`

#### Purpose

The Skills Panel showcases technical depth through a visually engaging, interactive display. It demonstrates concepts visually rather than listing walls of text. Inspired by a research lab's interactive exhibits.

#### Visual Design

**Layout:**
- Positioned: Right side of screen, 5% from right edge
- Vertically centered
- Width: `min(600px, 92vw)`
- Maximum height: `88vh` with tab navigation

**Structure:**
```
┌──────────────────────────────────────────────────────┐
│ ┌────────────────────────────────────────────────┐   │
│ │ [Icon] SKILLS                    [Close ×]    │   │
│ │ The technical stack behind the projects        │   │
│ └────────────────────────────────────────────────┘   │
│                                                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │ [Tab 1] [Tab 2] [Tab 3] [Tab 4] [Tab 5]        │ │
│ └──────────────────────────────────────────────────┘ │
│                                                      │
│ ┌──────────────────────────────────────────────────┐ │
│ │                                                  │ │
│ │         [Interactive Visualization]             │ │
│ │                                                  │ │
│ │  ┌─────────────────────────────────────────┐     │ │
│ │  │  AI & Machine Learning                 │     │ │
│ │  │  ═══════════════════════════════        │     │ │
│ │  │                                         │     │ │
│ │  │  • PyTorch          ████████░░ 80%    │     │ │
│ │  │  • TensorFlow        ███████░░░ 70%    │     │ │
│ │  │  • LangChain          ██████░░░░ 60%    │     │ │
│ │  │  • Computer Vision   █████████░ 90%    │     │ │
│ │  │                                         │     │ │
│ │  │  [Visual: Neural network diagram]      │     │ │
│ │  └─────────────────────────────────────────┘     │ │
│ │                                                  │ │
│ │  ┌─────────────┐ ┌─────────────┐ ┌─────────┐   │ │
│ │  │ Projects    │ │ Use Cases   │ │ Learn   │   │ │
│ │  │ 3 shipped   │ │ NLP, CV     │ │ → Docs  │   │ │
│ │  └─────────────┘ └─────────────┘ └─────────┘   │ │
│ └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

#### Visual Hierarchy

**Header:**
- Icon: 24px representing the skill category
- Title: Section name
- Subtitle: One-line context

**Tab Navigation:**
- Horizontal tabs at top of content area
- Active tab: Cyan underline + bold text
- Inactive tabs: Muted text, hover reveals underline
- Overflow: Horizontal scroll with fade edges on mobile

**Skill Cards:**
- Each skill category in a distinct card
- Visual skill bars with gradient fill
- Proficiency indicators (subtle, not percentage-focused)
- Related projects count
- "See in projects" link

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Not rendered |
| **Opening** | Slide + fade, tabs animate in sequence |
| **Tab Switching** | Cross-fade content (200ms) |
| **Hover on Skill** | Skill bar glows, tooltip with details |
| **Loading** | Skeleton pulse on content area |

#### Animations

**Panel Open:**
```
Duration: 450ms
Easing: ease-smooth
Sequence:
  1. Backdrop fade (200ms)
  2. Panel slide in (350ms, delayed 50ms)
  3. Header content (150ms)
  4. Tabs slide in from bottom (200ms, staggered 30ms each)
  5. Content area fades in (300ms, delayed 200ms)
```

**Tab Switch:**
```
Duration: 200ms
Easing: ease-smooth
Outgoing: Fade + translateY -10px
Incoming: Fade + translateY 10px → 0
```

**Skill Bar Fill (entrance):**
```
Duration: 800ms
Easing: ease-out
Properties: width 0% → target%
Stagger: 100ms between skills
Trigger: When tab content becomes visible
```

#### Tab Categories

1. **AI & Machine Learning**
   - PyTorch, TensorFlow, LangChain, Hugging Face, Computer Vision
   - Visual: Animated neural network diagram

2. **Full-Stack Development**
   - React, Node.js, Python, TypeScript, PostgreSQL
   - Visual: System architecture diagram

3. **Cloud & DevOps**
   - AWS, Docker, Kubernetes, CI/CD, Infrastructure as Code
   - Visual: Cloud infrastructure mini-map

4. **Mobile & Cross-Platform**
   - React Native, Flutter, iOS, Android
   - Visual: Device showcase carousel

5. **Tools & Methods**
   - Git, Agile, Figma, Testing, Performance Optimization
   - Visual: Workflow diagram

#### Interactive Elements

**Skill Proficiency Bar:**
- Horizontal bar, 8px height
- Gradient fill: Dark → Cyan
- Animated fill on panel open
- Hover: Expands to 12px, shows percentage tooltip

**Project Links:**
- Mini-cards showing 1-2 related projects
- Clicking opens Project Panel filtered to that project

**Documentation Links:**
- "Learn more →" links to relevant docs
- Opens in new tab

#### Transitions

- Tab → Another Tab: Cross-fade with slight slide
- Skill hover → Skill focus: Smooth expansion
- Panel close: Reverse of open animation

#### Responsive Behavior

| Breakpoint | Layout Change |
|------------|---------------|
| 1920px+ | Full 5-tab horizontal display |
| 1440px | Tabs may wrap to 2 rows |
| 1024px | Collapsible tabs, swipe navigation |
| <1024px | Vertical accordion instead of tabs |

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Escape` | Close panel |
| `1-5` | Jump to tab (number keys) |
| `←` / `→` | Navigate tabs |
| `Tab` | Navigate within tab content |
| `Enter` | Activate focused element |

#### Accessibility Requirements

- `role="tablist"` for tab navigation
- `role="tab"` for each tab with `aria-selected`
- `role="tabpanel"` for tab content
- `aria-controls`: Links tabs to panels
- Skill bars: `aria-valuenow` with text alternative
- Focus management: Auto-focus first tab on open
- Screen reader: Announces active tab and content

---

### 4. Projects Panel

> **Component ID:** `ProjectPanel`  
> **File Location:** `ui/panels/ProjectPanel.tsx`  
> **Data Source:** `portfolio/data/projects.ts`

#### Purpose

The Projects Panel presents shipped work in an interactive gallery format. Projects feel tangible and interactive — not static posters. Each project has its own mini-showcase within the panel.

#### Visual Design

**Layout:**
- Positioned: Right side, 5% from right edge
- Vertically centered
- Width: `min(680px, 94vw)`
- Maximum height: `90vh`

**Structure:**
```
┌────────────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────────────────────┐    │
│ │ [Icon] PROJECTS                            [Close ×]     │    │
│ │ Shipped products, experiments, and side quests           │    │
│ └──────────────────────────────────────────────────────────┘    │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐    │
│ │ [Filter: All] [Web] [AI] [Mobile] [Open Source]         │    │
│ └──────────────────────────────────────────────────────────┘    │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐    │
│ │                                                          │    │
│ │  ┌──────────────────────────────────────────────────┐    │    │
│ │  │  [Project Thumbnail/Carousel]                    │    │    │
│ │  │                                                  │    │    │
│ │  │  Project Alpha                           [★4.8] │    │    │
│ │  │  ───────────────────────────────                 │    │    │
│ │  │  AI-powered task management with...              │    │    │
│ │  │                                                  │    │    │
│ │  │  [React] [Python] [GPT-4] [PostgreSQL]         │    │    │
│ │  │                                                  │    │    │
│ │  │  [View Demo ↗]  [GitHub ↗]  [Read More →]       │    │    │
│ │  └──────────────────────────────────────────────────┘    │    │
│ │                                                          │    │
│ │  [●] [○] [○] [○] [○]  ← Project carousel dots            │    │
│ │                                                          │    │
│ └──────────────────────────────────────────────────────────┘    │
│                                                                 │
│ ┌──────────────────────────────────────────────────────────┐    │
│ │  FEATURED FEATURES                                       │    │
│ │  ┌────────────┐ ┌────────────┐ ┌────────────┐          │    │
│ │  │ AI Summarize│ │ Smart Tags │ │ Team Collab│          │    │
│ │  │ ○○○○●      │ │ ○○○●○      │ │ ○○○○○●     │          │    │
│ │  └────────────┘ └────────────┘ └────────────┘          │    │
│ └──────────────────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────────────┘
```

#### Visual Hierarchy

**Header:**
- Icon: 24px (briefcase or code brackets)
- Title: "Projects" in Display size
- Subtitle: Contextual tagline

**Filter Bar:**
- Pill-style filter buttons
- Active: Cyan background, white text
- Inactive: Transparent, muted text
- Hover: Subtle background

**Project Card:**
- Hero image/carousel: 16:9 aspect ratio, max 400px height
- Title: H2, with optional star rating
- Description: 2-3 lines, body text
- Tech stack: Pill tags
- Action buttons: Icon + text links

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Not rendered |
| **Loading** | Skeleton cards with pulse animation |
| **Filter Applied** | Smooth filter transition, non-matching fade out |
| **Carousel Transition** | Cross-fade between projects |
| **Hover on Card** | Subtle lift, border glow |
| **Hover on Button** | Underline animation, color shift |

#### Animations

**Panel Open:**
```
Duration: 450ms
Easing: ease-smooth
Sequence mirrors Skills Panel with project-specific stagger
```

**Carousel Slide:**
```
Duration: 300ms
Easing: ease-smooth
Properties: transform translateX, opacity crossfade
```

**Filter Transition:**
```
Duration: 250ms
Easing: ease-smooth
Outgoing: scale 0.95 + opacity 0
Incoming: scale 1 + opacity 1
Stagger: 50ms between cards
```

**Card Hover:**
```
Duration: 200ms
Easing: ease-smooth
Properties: translateY -4px, shadow increase
```

#### Content Structure

**Project Entry:**
```typescript
interface Project {
  id: string;
  title: string;
  summary: string;          // 1 line, shown in card
  description: string;      // Full description in expanded view
  thumbnail: string;        // URL to primary image
  gallery: string[];        // Additional images for carousel
  technologies: string[];    // Tech stack tags
  category: 'web' | 'ai' | 'mobile' | 'opensource';
  features: Feature[];     // Key features with icons
  githubUrl?: string;
  demoUrl?: string;
  rating?: number;          // Optional user rating
  year: string;
}
```

#### Interactive Elements

**Image Carousel:**
- Swipe/drag on touch devices
- Arrow buttons on desktop
- Dot indicators
- Keyboard: Left/Right arrows when focused

**Tech Tags:**
- Click to filter all projects by that tech
- Hover shows project count with that tech

**Action Buttons:**
- "View Demo" — External link (opens new tab)
- "GitHub" — Repository link
- "Read More" — Expands to full project detail

#### Transitions

- Project → Project: Horizontal slide carousel
- Collapsed → Expanded: Smooth height animation
- Filter change: Staggered fade/scale

#### Responsive Behavior

| Breakpoint | Layout Adaptation |
|------------|-------------------|
| 1920px+ | Full width carousel, 3 feature cards per row |
| 1440px | Narrower carousel, 2 feature cards per row |
| 1024px | Single column, stacked features |
| <1024px | Full-width mobile card, swipe carousel |

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Escape` | Close panel |
| `←` / `→` | Navigate carousel when focused |
| `Tab` | Navigate filters, then cards, then buttons |
| `Enter` | Activate focused button |
| `1-9` | Jump to project by number |

#### Accessibility Requirements

- `role="dialog"` with `aria-modal="true"`
- Carousel: `aria-roledescription="carousel"`, slides labeled
- Images: Descriptive `alt` text required
- Links: Clear link text ("View Demo for Project Alpha")
- Keyboard carousel: Arrow key navigation, wrap around
- Filter: Radio button behavior (single selection)

---

### 5. Achievement Panel

> **Component ID:** `AchievementPanel`  
> **File Location:** `ui/panels/AchievementPanel.tsx`  
> **Data Source:** `portfolio/data/achievements.ts`

#### Purpose

The Achievement Panel builds trust through validated accomplishments. It highlights impact and stories behind awards — not just certificates. Presented as a prestigious gallery, respecting each achievement's significance.

#### Visual Design

**Layout:**
- Positioned: Right side, 5% from right edge
- Vertically centered
- Width: `min(560px, 92vw)`
- Maximum height: `88vh`

**Structure:**
```
┌────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────────────┐   │
│ │ [Trophy Icon] ACHIEVEMENTS          [Close ×]   │   │
│ │ Milestones, awards, and moments worth celebrating│  │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐    │
│ │ [All] [Awards] [Certificates] [Competitions]   │    │
│ │ [Internships] [Publications]                     │    │
│ └──────────────────────────────────────────────────┘    │
│                                                        │
│ ┌──────────────────────────────────────────────────┐    │
│ │                                                  │    │
│ │  ┌────────────────────────────────────────┐     │    │
│ │  │  🏆 Best AI Hackathon 2024             │     │    │
│ │  │  ──────────────────────────────────     │     │    │
│ │  │                                          │     │    │
│ │  │  [Award Badge/Medal Visual]              │     │    │
│ │  │                                          │     │    │
│ │  │  Built an AI model that...              │     │    │
│ │  │                                          │     │    │
│ │  │  The Impact: 500+ users...              │     │    │
│ │  │                                          │     │    │
│ │  │  March 2024  •  Global Competition       │     │    │
│ │  │                                          │     │    │
│ │  │  [View Certificate ↗]                    │     │    │
│ │  └────────────────────────────────────────┘     │    │
│ │                                                  │    │
│ │  ┌────────────────────────────────────────┐     │    │
│ │  │  📜 AWS Certified ML Specialist         │     │    │
│ │  │  ...                                    │     │    │
│ │  └────────────────────────────────────────┘     │    │
│ │                                                  │    │
│ └──────────────────────────────────────────────────┘    │
│                                                        │
│ ┌──────────────────────────────────────────────────┐    │
│ │  SHOWING 3 OF 12 ACHIEVEMENTS                    │    │
│ │  [Load More ↓]                                   │    │
│ └──────────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────┘
```

#### Visual Hierarchy

**Header:**
- Icon: Trophy/medal icon, gold accent color
- Title: "Achievements" in Display size
- Subtitle: Inspirational tagline

**Category Filter:**
- Tab-style with icon + label
- Active: Gold underline accent
- Badge showing count per category

**Achievement Cards:**
- Visual badge/emblem representing the achievement
- Title: Bold, prominent
- Organization: Muted, secondary
- Description: Impact-focused, not just credential
- Date: Label style, right-aligned
- Evidence link: When applicable

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Not rendered |
| **Loading** | Skeleton with shimmer |
| **Filtered** | Category highlight, count update |
| **Expanded** | Additional detail revealed |
| **New/Unread** | Gold glow border for 24 hours |

#### Animations

**Panel Open:**
```
Duration: 500ms (slower, more deliberate for prestige feel)
Easing: ease-smooth
Achievements stagger in: 100ms delay each
Gold accents animate in last (anticipation)
```

**Card Hover:**
```
Duration: 200ms
Properties: translateY -2px, shadow lift, gold border glow
```

**Filter Change:**
```
Duration: 300ms
Non-matching cards: Fade + scale down
Matching cards: Fade + scale up, staggered
```

#### Achievement Types

1. **Awards** — Competition wins, recognitions (gold accent)
2. **Certificates** — Professional certifications (blue accent)
3. **Competitions** — Hackathons, coding challenges (purple accent)
4. **Internships** — Work experience milestones (green accent)
5. **Publications** — Papers, articles, talks (cyan accent)

#### Content Structure

```typescript
interface Achievement {
  id: string;
  type: 'award' | 'certificate' | 'competition' | 'internship' | 'publication';
  title: string;
  organization: string;
  date: string;
  description: string;
  impact: string;           // What it meant/achieved
  evidenceUrl?: string;     // Link to certificate/proof
  badge?: string;           // URL to badge image
}
```

#### Interactive Elements

**Achievement Badge:**
- Hover: Rotates slightly, shows "View details"
- Click: Expands card for full story

**Impact Statement:**
- Highlighted section with icon
- Shows real-world effect, not just credential

**Evidence Link:**
- Certificate or proof link when available
- Opens in new tab

#### Transitions

- Filter → Filter: Smooth count animation
- Card → Expanded: Height animation with content fade
- Panel close: Gold accents fade first, then content

#### Responsive Behavior

| Breakpoint | Adaptation |
|------------|------------|
| 1920px+ | 2-column grid of cards |
| 1440px | Single column, full-width cards |
| 1024px | Condensed cards with expansion |
| <1024px | Full-width stacked, swipe filters |

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Escape` | Close panel |
| `Tab` | Navigate filter, then cards |
| `Enter` | Expand focused card |
| `←` / `→` | Navigate between cards |

#### Accessibility Requirements

- `role="dialog"` with `aria-modal="true"`
- Filter tabs: Proper radio group semantics
- Cards: Landmarks for each achievement
- Dates: Semantic `<time>` elements
- Images: `alt` describing the badge
- Focus visible: Gold outline on focused items

---

### 6. Vision Panel

> **Component ID:** `VisionPanel`  
> **File Location:** `ui/panels/VisionPanel.tsx`  
> **Data Source:** `portfolio/data/vision.ts`

#### Purpose

The Vision Panel shows future ambition and inspires visitors. It's the emotional climax of the portfolio — where Subash's vision for the future meets a clear call to action. Not boastful, but genuinely aspirational.

#### Visual Design

**Layout:**
- Positioned: Right side, 5% from right edge
- Vertically centered
- Width: `min(600px, 92vw)`
- Maximum height: `88vh`

**Structure:**
```
┌────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────────────┐   │
│ │ [Rocket Icon] THE VISION            [Close ×]   │   │
│ │ "Building the future, one iteration at a time"     │   │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐    │
│ │                                                  │    │
│ │  THE ROADMAP                                     │    │
│ │  ─────────────────                               │    │
│ │                                                  │    │
│ │     ●─────────────●─────────────●──────────→     │    │
│ │     │             │             │                │    │
│ │   2024          2025          2026             2027│
│ │   MVP Launch   V2 Systems   Global Scale   ???    │    │
│ │                                                  │    │
│ └──────────────────────────────────────────────────┘    │
│                                                        │
│ ┌──────────────────────────────────────────────────┐    │
│ │                                                  │    │
│ │  WHAT I'M BUILDING NEXT                          │    │
│ │  ────────────────────────                        │    │
│ │                                                  │    │
│ │  ┌────────────────────────────────────────┐      │    │
│ │  │  🚀 AI-Powered Learning Platform       │      │    │
│ │  │  Personalized education at scale...   │      │    │
│ │  │  [Learn More ↗]                         │      │    │
│ │  └────────────────────────────────────────┘      │    │
│ │                                                  │    │
│ └──────────────────────────────────────────────────┘    │
│                                                        │
│ ┌──────────────────────────────────────────────────┐    │
│ │                                                  │    │
│ │  WANT TO BUILD THE FUTURE TOGETHER?              │    │
│ │  ────────────────────────────────                │    │
│ │                                                  │    │
│ │  I'm always looking for:                        │    │
│ │  • Forward-thinking companies                    │    │
│ │  • Ambiguous, hard problems                     │    │    
│ │  • Mission-driven teams                          │    │
│ │                                                  │    │
│ │  ┌─────────────────┐ ┌─────────────────┐        │    │
│ │  │  📧 Send Email   │ │  📄 Get Resume   │        │    │
│ │  └─────────────────┘ └─────────────────┘        │    │
│ │                                                  │    │
│ └──────────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────┘
```

#### Visual Hierarchy

**Header:**
- Icon: Rocket or star icon, gradient cyan → purple
- Title: "The Vision" in Display size
- Quote: Italicized tagline

**Roadmap:**
- Horizontal timeline with milestone nodes
- Animated line connecting milestones
- Current position highlighted
- Future nodes: Subtle, dashed outline

**Vision Cards:**
- Icon + title + brief description
- Hover: Expands slightly
- Link to learn more

**Contact CTA:**
- Prominent section with clear buttons
- High contrast for emphasis
- Primary: Email (filled button)
- Secondary: Resume (outlined button)

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Not rendered |
| **Opening** | Timeline animates, roadmap draws in |
| **Roadmap Animated** | Line draws from left to right |
| **CTA Visible** | Subtle pulse on primary button |

#### Animations

**Panel Open:**
```
Duration: 600ms (most cinematic of all panels)
Easing: ease-smooth
Sequence:
  1. Header fades in (200ms)
  2. Timeline draws left → right (600ms)
  3. Milestone nodes pop in as line passes (synced)
  4. Vision cards fade up (staggered 100ms)
  5. CTA section slides up (200ms, delayed 400ms)
```

**Roadmap Line Draw:**
```
Duration: 800ms
Easing: ease-out
Property: stroke-dashoffset (SVG animation)
Trigger: When panel becomes visible
```

**Timeline Node Appear:**
```
Duration: 200ms
Easing: ease-bounce
Property: scale 0 → 1
Trigger: When roadmap line reaches node
```

#### Content Structure

```typescript
interface VisionContent {
  tagline: string;
  roadmap: {
    year: string;
    title: string;
    description: string;
    status: 'completed' | 'current' | 'future';
  }[];
  upcomingProjects: {
    title: string;
    description: string;
    link?: string;
  }[];
  contactCTA: {
    lookingFor: string[];
    emailUrl: string;
    resumeUrl: string;
  };
}
```

#### Interactive Elements

**Roadmap Nodes:**
- Click: Expands to show details
- Hover: Shows tooltip with milestone info
- Current: Pulsing glow effect

**Vision Cards:**
- Click: Could link to more details
- Hover: Subtle expansion + shadow

**Contact Buttons:**
- Primary CTA: Opens email with pre-filled subject
- Secondary CTA: Downloads resume PDF

#### Transitions

- Roadmap progress: Continuous subtle animation
- Card → Expanded: Smooth height transition
- Panel close: Fade out, all animations reset

#### Responsive Behavior

| Breakpoint | Adaptation |
|------------|------------|
| 1920px+ | Full horizontal roadmap |
| 1440px | Compact roadmap, same layout |
| 1024px | Roadmap becomes vertical timeline |
| <1024px | Swipeable roadmap cards |

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Escape` | Close panel |
| `Tab` | Navigate roadmap nodes, cards, buttons |
| `Enter` | Activate focused element |
| `←` / `→` | Navigate roadmap (when focused) |

#### Accessibility Requirements

- `role="dialog"` with `aria-modal="true"`
- Roadmap: `aria-label` for timeline navigation
- Links: Descriptive link text
- Buttons: Clear labels
- Focus visible: Cyan outline
- Reduced motion: Static roadmap, no line drawing

---

### 7. Campus Map Overlay

> **Component ID:** `CampusMapOverlay`  
> **File Location:** `ui/overlays/CampusMapOverlay.tsx`

#### Purpose

The Campus Map provides wayfinding assistance when visitors are lost or want to understand their position within the larger campus context. It's a secondary navigation tool, not the primary discovery mechanism.

#### Visual Design

**Layout:**
- Positioned: Top-right corner, 5% from edges
- Size: `200px × 200px` (collapsed), `400px × 400px` (expanded)
- Toggle: Click to expand/collapse

**Structure (Collapsed):**
```
┌──────────┐
│ [Map] ↗  │  ← Minimap icon, click to expand
└──────────┘
```

**Structure (Expanded):**
```
┌────────────────────────────────────────────┐
│ MAP                        [×]            │
│                                            │
│     [North Indicator ↑]                    │
│                                            │
│         ┌──────────┐                       │
│         │ Founder  │                       │
│         │Institute │                       │
│         └────┬─────┘                       │
│              │                             │
│    ┌─────────┴─────────┐                  │
│    │   Achievement     │                  │
│    │     Center        │                  │
│    └─────────┬─────────┘                  │
│              │                             │
│    ┌─────────┴─────────┐                  │
│    │    Courtyard       │←[You]            │
│    └─────────┬─────────┘                  │
│         ┌────┴─────┐                       │
│    ┌────┤          ├────┐                  │
│    │AI  │ Innovation│   │                  │
│    │Lab │  Center   │   │                  │
│    └────┤          ├────┘                  │
│         └────┬─────┘                       │
│         Hall │                            │
│         of   │                            │
│        Origins│                            │
│              │                             │
│    ┌─────────┴─────────┐                  │
│    │   Main Entrance    │                  │
│    └────────────────────┘                  │
│                                            │
│         [Mini compass]                      │
└────────────────────────────────────────────┘
```

#### Visual Treatment

- Semi-transparent dark background
- Simplified top-down campus silhouette
- Current location: Pulsing cyan dot
- Building labels on hover
- Fog of war: Unvisited areas slightly darker

#### States

| State | Visual Treatment |
|-------|------------------|
| **Hidden** | Not visible (default) |
| **Collapsed** | Minimap icon visible |
| **Expanded** | Full map with labels |
| **Transitioning** | Smooth size animation |

#### Animations

**Expand/Collapse:**
```
Duration: 250ms
Easing: ease-bounce
Property: scale from 0 → 1 (expand) or 1 → 0 (collapse)
Origin: Bottom-right corner
```

**Location Pulse:**
```
Duration: 2s
Easing: ease-in-out
Property: scale 1 → 1.5 → 1, opacity 1 → 0
Loop: Infinite
```

#### Responsive Behavior

- Always visible in corner
- Touch: Tap to toggle
- Keyboard: `M` key to toggle

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `M` | Toggle map visibility |
| `Escape` | Close expanded map |
| `Tab` | Navigate map elements |
| `Enter` | Select focused building |

#### Accessibility Requirements

- `role="img"` with `aria-label` describing layout
- Keyboard toggle: `aria-pressed`
- Building labels: `aria-describedby` linking to name
- Screen reader: Announces current location
- High contrast mode: Solid buildings, clear labels

---

### 8. Navigation Overlay

> **Component ID:** `NavigationOverlay`  
> **File Location:** `ui/overlays/NavigationOverlay.tsx`

#### Purpose

The Navigation Overlay provides contextual hints and controls without interrupting exploration. It shows available actions, current controls, and building information in a non-intrusive way.

#### Visual Design

**Layout:**
- Positioned: Bottom-left corner (controls hint), top-left (building info)
- Multiple anchor points based on context

**Structure (Controls Hint — Bottom Left):**
```
┌────────────────────────────────────┐
│ WASD Move   Shift Run   E Interact│
│ Mouse Look  Scroll Zoom   M Map   │
└────────────────────────────────────┘
```

**Structure (Building Info — Top Left):**
```
┌────────────────────────────────────┐
│ → Entering: Hall of Origins        │
│   "Where it all began"             │
└────────────────────────────────────┘
```

#### Visual Treatment

- Controls: Semi-transparent pills, fades after 10 seconds
- Building Info: Slide in from left, subtle border
- Fades to 20% opacity after inactivity, returns on input

#### States

| State | Visual Treatment |
|-------|------------------|
| **Idle** | Faded (20% opacity) |
| **Active** | Full opacity |
| **Hidden** | Completely hidden (after first visit) |

#### Animations

**Fade Idle/Active:**
```
Duration: 300ms
Easing: ease-smooth
Trigger: User input toggles state
```

**Building Info Slide:**
```
Duration: 300ms
Easing: ease-smooth
Property: translateX -100% → 0
```

#### Responsive Behavior

- Desktop: Full control hints
- Touch: Show touch controls instead
- Small screens: Condensed format

#### Accessibility Requirements

- `aria-live="polite"` for building announcements
- `role="status"` for control hints
- High contrast mode: Always visible

---

### 9. Settings Menu

> **Component ID:** `SettingsMenu`  
> **File Location:** `ui/menus/SettingsMenu.tsx`

#### Purpose

The Settings Menu provides control over audio, visuals, accessibility, and performance options. It's accessible via a gear icon and provides persistent preferences.

#### Visual Design

**Layout:**
- Positioned: Centered modal
- Size: `480px × auto` (max 90vh with scroll)
- Trigger: Gear icon in corner

**Structure:**
```
┌────────────────────────────────────────────────────────┐
│ ┌──────────────────────────────────────────────────┐   │
│ │ ⚙️ SETTINGS                        [×]            │   │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐   │
│ │ AUDIO                                             │   │
│ │ ──────────────────────────────────────────────── │   │
│ │ Master Volume        [━━━━━━━●──────]  75%       │   │
│ │ Ambient Sounds       [━━━━━━━●──────]  60%       │   │
│ │ UI Sounds            [━━━━━━━●──────]  80%       │   │
│ │ Music                [━━━━●─────────]  20%      │   │
│ │                                              [M] │   │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐   │
│ │ VISUALS                                            │   │
│ │ ──────────────────────────────────────────────── │   │
│ │ Particle Effects      [Toggle ○───]              │   │
│ │ Shadows               [Toggle ●───]              │   │
│ │ Ambient Occlusion     [Toggle ●───]              │   │
│ │ Render Quality        [●○○] Low/Med/High         │   │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐   │
│ │ ACCESSIBILITY                                      │   │
│ │ ──────────────────────────────────────────────── │   │
│ │ Subtitle Audio Descriptions  [Toggle ○───]       │   │
│ │ High Contrast Mode           [Toggle ○───]       │   │
│ │ Screen Shake                 [Toggle ●───]        │   │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐   │
│ │ CONTROLS                                           │   │
│ │ ──────────────────────────────────────────────── │   │
│ │ [Remap Controls]  [Reset to Defaults]            │   │
│ └──────────────────────────────────────────────────┘   │
│                                                        │
│ ┌──────────────────────────────────────────────────┐   │
│ │ [Save & Close]                                    │   │
│ └──────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────┘
```

#### Visual Treatment

- Panel: Glassmorphism with blur backdrop
- Sections: Card-based grouping
- Controls: Consistent slider and toggle styling

#### Component Styles

**Slider:**
- Track: 4px height, rounded, dark background
- Fill: Gradient cyan
- Thumb: 16px circle, white, shadow
- Value: Percentage shown to right

**Toggle:**
- Width: 48px, height: 24px
- Off: Gray track, left-positioned circle
- On: Cyan track, right-positioned circle
- Transition: 200ms ease

**Button:**
- Primary: Cyan background, white text
- Secondary: Transparent, cyan border, cyan text
- Hover: Subtle glow

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Not rendered |
| **Open** | Centered with backdrop |
| **Unsaved Changes** | Warning indicator on close button |

#### Animations

**Panel Open:**
```
Duration: 300ms
Easing: ease-smooth
Backdrop: Fade in
Panel: Scale 0.95 → 1 + fade
```

**Slider Drag:**
```
Duration: 0 (real-time)
Properties: Fill width, value update
Audio: Preview sound on drag
```

**Toggle:**
```
Duration: 200ms
Easing: ease-bounce
Properties: Background color, thumb position
```

#### Responsive Behavior

| Breakpoint | Adaptation |
|------------|------------|
| Desktop | Full modal, all sections visible |
| Tablet | Slightly narrower |
| Mobile | Full screen, scrollable |

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Escape` | Close menu (with unsaved warning if needed) |
| `Tab` | Navigate through all controls |
| `←` / `→` | Adjust slider value when focused |
| `Space` | Toggle toggle when focused |

#### Accessibility Requirements

- `role="dialog"` with `aria-modal="true"`
- All sliders: `aria-valuemin`, `aria-valuemax`, `aria-valuenow`
- All toggles: `role="switch"` with `aria-checked`
- Focus trap: Tab cycles within menu
- Audio preview: TTS feedback on value change
- High contrast mode: Higher contrast toggles

---

### 10. Accessibility Controls

> **Component ID:** `AccessibilityControls`  
> **File Location:** `ui/components/AccessibilityControls.tsx`

#### Purpose

Dedicated accessibility controls ensure the experience is usable by everyone. These are also available within the Settings Menu but can be quickly toggled via a persistent accessibility button.

#### Visual Design

**Layout:**
- Positioned: Bottom-right corner (persistent button)
- Menu: Floating panel above button

**Structure (Quick Toggle Button):**
```
┌─────────┐
│ ♿      │  ← Always visible, bottom-right
└─────────┘
```

**Structure (Menu):**
```
┌────────────────────────────────────┐
│ ACCESSIBILITY                      │
│ ────────────────────────────────── │
│                                    │
│ ☑ Reduce Motion                    │
│   Disable animations and transitions│
│                                    │
│ ☑ High Contrast                    │
│   Increase visual contrast         │
│                                    │
│ ☐ Large Text                       │
│   Increase base font size by 20%   │
│                                    │
│ ☐ Screen Reader Mode                │
│   Enhanced verbal descriptions      │
│                                    │
│ ────────────────────────────────── │
│ [Open Full Settings →]             │
└────────────────────────────────────┘
```

#### Visual Treatment

- Button: Circular, semi-transparent background
- Icon: Wheelchair/accessibility symbol
- Menu: Glassmorphism panel, 280px width

#### States

| State | Visual Treatment |
|-------|------------------|
| **Closed** | Only toggle button visible |
| **Open** | Menu visible above button |
| **Active Options** | Checkmark indicators |

#### Animations

**Menu Open:**
```
Duration: 200ms
Easing: ease-smooth
Properties: opacity 0→1, translateY 10px→0
```

**Reduce Motion:**
When enabled:
- All GSAP animations: Set duration to 0
- Particle effects: Hidden
- Camera transitions: Instant
- Panel animations: Skip to final state

#### Options

1. **Reduce Motion**
   - Disables all non-essential animations
   - Instant state changes
   - Preserves core functionality

2. **High Contrast Mode**
   - Increases text contrast
   - Adds borders to all interactive elements
   - Removes transparency effects

3. **Large Text**
   - Increases base font size by 20%
   - Scales UI proportionally
   - Does not affect 3D world

4. **Screen Reader Mode**
   - Enhances ARIA labels
   - Adds more verbose descriptions
   - Prioritizes semantic structure

#### Responsive Behavior

- Persistent button always visible
- Menu adapts to screen edges
- Touch: Larger hit targets (48px minimum)

#### Keyboard Controls

| Key | Action |
|-----|--------|
| `Alt + A` | Toggle accessibility menu |
| `Escape` | Close menu |
| `Tab` | Navigate options |
| `Space` / `Enter` | Toggle focused option |

#### Accessibility Requirements

- `role="dialog"` for menu
- `role="menuitemcheckbox"` for each option
- `aria-pressed` state for toggles
- Focus visible: Clear outline
- High contrast: Always meets WCAG AA
- Screen reader: Announces changes immediately

---

## Global UI Specifications

### Backdrop Overlay

All panels share a common backdrop treatment:
- Color: `rgba(0, 0, 0, 0.6)`
- Blur: `8px` (when supported)
- Animation: Fade in 200ms

### Panel Container Styles

All panels share common container styles:
```css
.panel-container {
  /* Glassmorphism */
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  
  /* Borders */
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  
  /* Shadows */
  box-shadow: 
    0 0 40px rgba(0, 212, 255, 0.08),
    0 25px 50px rgba(0, 0, 0, 0.5);
  
  /* Animation defaults */
  transition: transform 0.3s ease-smooth, opacity 0.3s ease-smooth;
}
```

### Loading States

All panels implement consistent loading states:

**Skeleton Loading:**
- Animated gradient shimmer
- Duration: 1.5s per cycle
- Direction: Left to right
- Base color: `rgba(255, 255, 255, 0.05)`
- Shimmer color: `rgba(255, 255, 255, 0.1)`

**Error State:**
```tsx
<ErrorState>
  <Icon type="error" />
  <Title>Unable to load content</Title>
  <Description>Please check your connection and try again.</Description>
  <Button onClick={retry}>Try Again</Button>
</ErrorState>
```

### Focus Management

1. **Panel Open:** Focus moves to panel or first focusable element
2. **Panel Close:** Focus returns to triggering element
3. **Focus Trap:** Tab cycles within open panel
4. **Escape Key:** Always closes current panel/menu

### Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| Desktop XL | 1920px+ | Primary target |
| Desktop | 1440px | Primary target |
| Laptop | 1366px | Minimum tested |
| Tablet | 1024px | Graceful degradation |
| Mobile | <1024px | Not supported for MVP |

---

## Animation Master Reference

### Standard Transitions

| Animation | Duration | Easing | Properties |
|-----------|----------|--------|------------|
| Fade In | 200ms | ease-smooth | opacity |
| Fade Out | 150ms | ease-exit | opacity |
| Slide In Right | 300ms | ease-smooth | translateX |
| Slide Out Right | 250ms | ease-exit | translateX |
| Scale In | 250ms | ease-bounce | scale, opacity |
| Scale Out | 200ms | ease-exit | scale, opacity |

### Panel Open Sequence

```
t=0ms    Backdrop fade in (200ms)
t=50ms   Panel enters (300ms)
t=100ms  Header content (150ms)
t=200ms  Content sections stagger (50ms each)
t=350ms  Animation complete
```

### Reduced Motion Adaptation

When `prefers-reduced-motion: reduce`:
- All durations: Set to 0ms (instant)
- Animations: Skip to final state
- Transitions: Instant state change
- Particles: Hidden
- Camera movement: Reduced smoothing

---

## Component State Summary

### All Components Must Implement

| State | Implementation |
|-------|----------------|
| **Default** | Standard resting state |
| **Hover** | Subtle visual feedback |
| **Active/Pressed** | Immediate feedback |
| **Focused** | Visible focus indicator |
| **Disabled** | Grayed, non-interactive |
| **Loading** | Skeleton or spinner |
| **Error** | Error message + retry |
| **Empty** | Empty state with guidance |

---

## Accessibility Checklist

- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible (minimum 2px cyan outline)
- [ ] Color is not the only indicator of state
- [ ] Touch targets are minimum 44px
- [ ] Text contrast meets WCAG AA (4.5:1 for body, 3:1 for large)
- [ ] Screen reader announces dynamic changes
- [ ] Reduced motion is respected
- [ ] No autoplay audio
- [ ] All images have descriptive alt text
- [ ] Form controls have associated labels

---

## Performance Considerations

### UI Rendering

- Use CSS transforms instead of layout properties
- Prefer `opacity` and `transform` for animations
- Batch DOM updates
- Use `will-change` sparingly
- Lazy load panel content when possible

### Memory Management

- Unmount closed panels completely (don't just hide)
- Cancel animation timelines on unmount
- Clean up event listeners
- Limit simultaneous animations

---

*End of UI-COMPONENT-SPEC.md*

**Document Version:** 1.0  
**Last Updated:** 2026-06-24  
**Next Review:** Pre-engineering phase gate
