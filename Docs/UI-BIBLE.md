# SUBASH UNIVERSITY - UI BIBLE

Version: 1.0

---

## PHILOSOPHY

### The Invisible Interface

The UI should feel like air — present but imperceptible. It serves the experience, never competing with it. When visitors interact with the UI, they should feel they're engaging with the world, not pulling up menus.

**Core Principle:** The 3D world is the star. UI is the invisible hand that guides and reveals.

**The Premium Test:** If someone screenshots the UI, it should look like an Apple product page, not a video game HUD.

**The Invisible Test:** When the UI fades away, the world feels complete. When the UI appears, it feels like a natural extension of the environment.

---

## PART 1: DESIGN SYSTEM

### Design DNA

**Heritage:** Modern Museum + Apple Design Studio + Notion's Clarity + Arc Browser's Innovation

**Personality Traits:**
- Confident but never loud
- Informative without overwhelming
- Premium without pretension
- Spatial without being skeuomorphic

### Spatial Philosophy

**Depth Hierarchy:**
- **Layer -100:** 3D World (always the focus)
- **Layer 0:** Environment UI (subtle world hints)
- **Layer 50:** Interaction Prompts (contextual, minimal)
- **Layer 100:** Content Panels (full information access)
- **Layer 200:** Settings/Overlays (rare, purposeful)

**Spacing Rhythm:**
- Base unit: 4px
- Comfortable padding: 16px (4 units)
- Section spacing: 24px (6 units)
- Panel margins: 32px (8 units)
- Maximum content width: 680px (readable line length)

**Glassmorphism Guidelines:**
- Background: rgba(255, 255, 255, 0.08)
- Backdrop blur: 20px
- Border: 1px solid rgba(255, 255, 255, 0.12)
- Border radius: 16px (subtle, not bubbly)

**Shadow System:**
- Subtle: 0 4px 16px rgba(0, 0, 0, 0.08)
- Elevated: 0 8px 32px rgba(0, 0, 0, 0.12)
- Dramatic: 0 16px 48px rgba(0, 0, 0, 0.16)

### Motion Philosophy

**The Golden Rule:** Movement should feel like water — continuous, natural, never mechanical.

**Principles:**
1. **Anticipation:** Elements lean into their destination
2. **Follow-through:** Elements settle beyond their target, then settle
3. **Squash & Stretch:** Subtle deformation shows life
4. **Secondary Action:** Supporting elements reinforce the primary action

**Timing:**
- Micro-interactions: 150ms (hover states, toggles)
- Panel transitions: 350ms (open/close)
- Camera movements: 600ms (focus shifts)
- Dramatic reveals: 800ms (building entry moments)

**Easing Curves:**
```
Micro: cubic-bezier(0.25, 0.1, 0.25, 1)
Panels: cubic-bezier(0.4, 0, 0.2, 1)
Camera: cubic-bezier(0.25, 0.4, 0.25, 1)
Dramatic: cubic-bezier(0.34, 1.56, 0.64, 1)
```

---

## PART 2: PORTFOLIO PANEL SYSTEM

### Panel Architecture

**The Gallery Metaphor:** Panels are like museum exhibit cards — elegant, informative, never cluttered.

**Panel Types:**

#### A. The Brief Card
Purpose: Quick overview on hover/touch
Size: 280px × auto
Content: Title, one-line summary, subtle icon
Behavior: Appears near interaction point, follows gaze

#### B. The Feature Panel
Purpose: Detailed exploration of a topic
Size: 480px × auto (max 80vh)
Content: Header, rich content area, action buttons
Behavior: Centers on screen, world dims behind

#### C. The Deep Dive
Purpose: Comprehensive information access
Size: Full-width overlay (max 960px centered)
Content: Complete data, media, navigation between sections
Behavior: Immersive mode, minimal chrome

### Panel Anatomy

```
┌─────────────────────────────────────┐
│  [Icon]  Panel Title         [×]   │  ← Header (48px)
├─────────────────────────────────────┤
│                                     │
│         Content Area                │  ← Scrollable
│                                     │
│                                     │
├─────────────────────────────────────┤
│     [Secondary]    [Primary]        │  ← Actions (optional)
└─────────────────────────────────────┘
```

**Header Design:**
- Icon: 24px, left-aligned, muted color
- Title: 18px semibold, primary text
- Close button: 32px hit area, top-right, subtle

**Content Typography:**
- Headings: 14px semibold, uppercase tracking
- Body: 15px regular, 1.6 line-height
- Captions: 13px, secondary color

**Action Buttons:**
- Height: 40px
- Padding: 16px 24px
- Border radius: 8px
- Primary: Filled, high contrast
- Secondary: Ghost, subtle border

### Panel Transitions

**Opening:**
1. Background dims (opacity 0 → 0.6, 300ms)
2. Panel scales from 0.95 → 1.0, opacity 0 → 1 (350ms)
3. Content fades in staggered (100ms delay between sections)

**Closing:**
1. Content fades out (150ms)
2. Panel scales 1.0 → 0.95, opacity 1 → 0 (250ms)
3. Background clears (200ms)

### Building-Specific Panels

#### Hall of Origins Panel
- **Personality:** Warm, nostalgic, like reading a memoir
- **Colors:** Warm whites, amber accents
- **Typography:** Slightly more character (serif for quotes)
- **Motion:** Gentle, paper-like reveals

#### AI Research Lab Panel
- **Personality:** Precise, technical, elegant code
- **Colors:** Cool grays, cyan accents
- **Typography:** Monospace for technical terms
- **Motion:** Snappy, efficient, with subtle data-flare effects

#### Innovation Center Panel
- **Personality:** Creative, energetic, showcasing output
- **Colors:** Vibrant but tasteful, gradient accents
- **Typography:** Modern, slightly playful
- **Motion:** Bouncy arrivals, smooth exits

#### Achievement Center Panel
- **Personality:** Celebratory, dignified, clean
- **Colors:** Gold accents, plenty of white space
- **Typography:** Classic, confident
- **Motion:** Dramatic but restrained reveals

#### Founder Institute Panel
- **Personality:** Visionary, forward-looking, inspiring
- **Colors:** Deep tones, horizon gradients
- **Typography:** Bold headlines, breathing room
- **Motion:** Cinematic, world-revealing feels

---

## PART 3: INTERACTION PROMPT SYSTEM

### The Art of Subtle Guidance

**Philosophy:** Prompts should feel like gentle whispers, not shouts.

**Prompt Types:**

#### A. Ambient Prompts
Appear when player is near interesting things without demanding attention.
- **Visual:** Soft glow on object, subtle particle effect
- **Text:** None (environmental alone is enough)
- **Timing:** Fade in over 500ms when player approaches

#### B. Contextual Prompts
Appear when an interaction becomes available.
- **Visual:** Clean pill shape, minimal
- **Text:** Action name only (e.g., "Read" not "[E] Read Board")
- **Timing:** 200ms fade in, stays for 2 seconds idle

#### C. Active Prompts
Appear when player is looking at/interacting with something.
- **Visual:** Highlighted object, clear prompt
- **Text:** "Press E to interact" or icon + label
- **Timing:** Immediate appearance, instant dismissal

### Prompt Design Specs

**The Prompt Pill:**
```
┌──────────────────┐
│   [Icon]  Label  │   Height: 36px
│                  │   Padding: 8px 16px
└──────────────────┘   Border-radius: 18px
                       Background: rgba(0,0,0,0.7)
                       Backdrop-blur: 8px
```

**Icon Specifications:**
- Size: 16px
- Style: Outlined, not filled
- Color: White at 90% opacity

**Label Specifications:**
- Font: 13px medium
- Color: White at 95% opacity
- Letter-spacing: 0.02em

**Positioning:**
- 1.5 meters from ground (comfortable eye line)
- Offset slightly toward player's expected focus
- Never block center screen

### State-Based Prompt Behavior

| State | Visual | Behavior |
|-------|--------|----------|
| Distant (>4m) | No prompt | Object has subtle ambient glow |
| Approaching (2-4m) | Faint glow | Prompt begins fading in |
| Interactive (1-3m) | Full prompt visible | Player can interact |
| Locked (camera focus) | Hidden | Panel is open |
| Exiting | Fading | Player moving away |

### Crosshair Integration

**Design:** Minimal dot, not a crosshair
```
        ○
```
- Size: 8px diameter
- Color: White at 40% opacity (idle), 100% (on interactable)
- Animation: Subtle pulse when targeting interactable

---

## PART 4: NAVIGATION SYSTEM

### World Navigation Philosophy

**Principle:** The world guides, UI confirms.

**Navigation Hierarchy:**
1. **Environmental Cues:** Paths, lighting, signs built into the world
2. **Subtle Indicators:** Floating markers at building entrances (like museum gallery numbers)
3. **Contextual UI:** Minimap appears only when needed

### Minimap Design

**The Floating Compass:**
- Position: Top-right, 16px from edges
- Size: 120px × 120px
- Shape: Circular, with soft border
- Opacity: 30% idle, 80% on hover/quest

**Minimap Content:**
- Player position: White dot with direction indicator
- Buildings: Minimal icons (not full shapes)
- Points of interest: Small pulsing dots
- Current building: Highlighted ring

**Minimap Behavior:**
- Always oriented to player's facing direction
- Smooth rotation (never snaps)
- Can be toggled via Tab key
- Fades when player is moving fast

### Building Navigation

**Entrance Indicators:**
- Floating gallery number (e.g., "01" floating near entrance)
- Soft light pool at the doorway
- Name appears in world space when approaching

**Interior Navigation:**
- Floor numbers/chapters in world space
- Subtle guiding lines on floor (like museum paths)
- Section dividers are architectural, not UI

### Navigation Flow States

```
[Exploring Campus]
       ↓
[Approaching Building]
       ↓
[Entrance Prompt Appears]
       ↓
[Enter Building]
       ↓
[Interior Tour/Interaction]
       ↓
[Exit Building]
       ↓
[Return to Campus - Orientation Restored]
```

### Breadcrumb System

**In Deep Dives:** Subtle progress indicator
- Position: Top of panel, below header
- Style: Horizontal dots or thin progress bar
- Behavior: Click to jump between sections

---

## PART 5: ANIMATION LANGUAGE

### Animation Principles

1. **Purposeful:** Every animation communicates something
2. **Responsive:** Immediate feedback to user input
3. **Graceful:** Never jarring, always smooth
4. **Interruptible:** Can be cut short without breaking

### Animation Categories

#### A. Environmental Animations (in 3D world)
**Purpose:** Make world feel alive

| Animation | Duration | Easing | Trigger |
|-----------|----------|--------|---------|
| Floating particles | 8s loop | ease-in-out | Always |
| Water ripple | 3s loop | ease-out | Always |
| Light flicker (warm) | 4s random | linear | Ambient |
| Door slide | 800ms | cubic-bezier(0.4, 0, 0.2, 1) | On enter |
| Elevator ride | 2000ms | cubic-bezier(0.25, 0.4, 0.25, 1) | On ride |
| Fountain stream | 2s loop | ease-in-out | Always |

#### B. UI Micro-animations
**Purpose:** Confirm actions, show state

| Animation | Duration | Easing | Trigger |
|-----------|----------|--------|---------|
| Button hover | 150ms | ease-out | Mouse enter |
| Button press | 100ms | ease-in | Mouse down |
| Toggle switch | 250ms | cubic-bezier(0.34, 1.56, 0.64, 1) | On toggle |
| Checkbox fill | 200ms | ease-out | On check |
| Tooltip appear | 150ms | ease-out | Hover delay |
| Tooltip disappear | 100ms | ease-in | Mouse leave |
| Tab switch | 250ms | ease-in-out | On click |

#### C. Panel Animations
**Purpose:** Spatial orientation, content reveal

| Animation | Duration | Easing | Trigger |
|-----------|----------|--------|---------|
| Panel open | 350ms | cubic-bezier(0.4, 0, 0.2, 1) | On interact |
| Panel close | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | On close |
| Content stagger | 50ms delay × items | ease-out | On open |
| Scroll snap | 300ms | cubic-bezier(0.25, 0.1, 0.25, 1) | On scroll |
| Image gallery | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | On swipe |

#### D. Camera Animations
**Purpose:** Smooth transitions, dramatic reveals

| Animation | Duration | Easing | Trigger |
|-----------|----------|--------|---------|
| Look-at focus | 600ms | cubic-bezier(0.25, 0.4, 0.25, 1) | On interact |
| Building entry | 1200ms | Custom ease | Enter building |
| Building exit | 800ms | Custom ease | Exit building |
| Orbital pan | Continuous | linear | Drag mode |

### Animation Values

```css
:root {
  /* Durations */
  --duration-instant: 100ms;
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 350ms;
  --duration-dramatic: 600ms;
  --duration-cinematic: 1200ms;
  
  /* Easings */
  --ease-default: cubic-bezier(0.25, 0.1, 0.25, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.25, 0.4, 0.25, 1);
  
  /* Transforms */
  --scale-subtle: 1.02;
  --scale-normal: 1.05;
  --scale-dramatic: 1.1;
  --translate-y-subtle: -4px;
  --translate-y-normal: -8px;
}
```

### Animation Performance Rules

1. Use `transform` and `opacity` only for UI animations
2. Avoid animating `width`, `height`, `top`, `left` (use transforms)
3. Use `will-change` sparingly and remove after animation
4. Target 60fps always — dropped frames are unacceptable
5. Test on integrated graphics (target laptop users)

---

## PART 6: TYPOGRAPHY SYSTEM

### Typography Philosophy

**Principle:** Typography should disappear into meaning. When someone reads a panel, they should absorb information effortlessly.

### Type Scale

```
Display:    48px / 1.1 line-height  (Section headers, dramatic moments)
Heading 1:  32px / 1.2 line-height (Panel titles)
Heading 2:  24px / 1.3 line-height (Subsection titles)
Heading 3:  18px / 1.4 line-height (Card titles)
Body:       15px / 1.6 line-height (Primary content)
Small:      13px / 1.5 line-height (Secondary content, captions)
Micro:      11px / 1.4 line-height (Labels, timestamps)
```

### Type Weights

```
Regular:    400  (Body text)
Medium:     500  (Emphasis, labels)
Semibold:   600  (Headings, important)
Bold:       700  (Display, dramatic moments)
```

### Font Stack

**Primary (UI):**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Code/Technical:**
```css
font-family: 'JetBrains Mono', 'SF Mono', 'Fira Code', monospace;
```

**Accent (Quotes, Special Moments):**
```css
font-family: 'Newsreader', 'Georgia', serif;
```

### Typography in Context

**Panels:**
- Titles: Semibold, primary text color
- Body: Regular, secondary text color (slightly muted)
- Links: Medium weight, accent color, underline on hover

**Interaction Prompts:**
- Labels: Medium, white, 90% opacity
- Instructions: Small, tertiary color

**Building Names (World Space):**
- Style: Display weight, generous letter-spacing
- Color: White with subtle shadow for depth

### Text Treatment

**Readable Text:**
- Max width: 65ch (optimal line length)
- Letter spacing: 0.01em for body
- Word spacing: 0 normal

**Uppercase Labels:**
- Letter spacing: 0.08em
- Font size: Micro (11px)
- Weight: Medium

---

## PART 7: COLOR SYSTEM

### Color Philosophy

**Principle:** Colors serve emotion and function. They should feel inevitable, not arbitrary.

### Primary Palette

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   Pure White        #FFFFFF     Content backgrounds    │
│   Soft White        #FAFAFA     Secondary surfaces     │
│   Warm Gray         #F5F5F3     Tertiary surfaces     │
│   Medium Gray       #E5E5E5     Borders, dividers      │
│   Dark Gray         #1D1D1F     Primary text          │
│   Deep Black        #000000     Display text          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Accent Palette

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   University Blue    #0066CC    Primary actions        │
│   Warm Amber         #D4A574    Hall of Origins accent │
│   Innovation Cyan    #00D4FF    AI Lab accent          │
│   Success Green      #34C759    Positive states        │
│   Alert Orange       #FF9500    Warnings               │
│   Achievement Gold   #FFD60A    Celebrations           │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Building-Specific Color Themes

#### Hall of Origins
- Primary: #8B7355 (Warm brown)
- Accent: #D4A574 (Amber)
- Background tint: Warm cream

#### AI Research Lab
- Primary: #3A4750 (Deep slate)
- Accent: #00D4FF (Cyan)
- Background tint: Cool blue-gray

#### Innovation Center
- Primary: #2D2D2D (Charcoal)
- Accent: Linear gradient #6366F1 → #EC4899
- Background tint: Neutral with warmth

#### Achievement Center
- Primary: #1A1A1A (Near black)
- Accent: #FFD60A (Gold)
- Background tint: Clean white

#### Founder Institute
- Primary: #0A0A0A (True black)
- Accent: #FFFFFF (Pure white)
- Background tint: Deep gradient

### Color Usage Rules

**DO:**
- Use white space generously
- Let one accent color dominate per context
- Ensure text contrast ratio ≥ 4.5:1 (AA standard)
- Test colors in bright and dim lighting

**DON'T:**
- Use more than 3 colors in a single panel
- Use pure black (#000) on pure white (#FFF)
- Use color alone to convey information (pair with icons)
- Use saturated colors for large areas

### Color Tokens

```css
:root {
  /* Surfaces */
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #FAFAFA;
  --color-bg-tertiary: #F5F5F3;
  --color-bg-elevated: rgba(255, 255, 255, 0.08);
  
  /* Text */
  --color-text-primary: #1D1D1F;
  --color-text-secondary: #6E6E73;
  --color-text-tertiary: #8E8E93;
  --color-text-inverse: #FFFFFF;
  
  /* Borders */
  --color-border-subtle: rgba(0, 0, 0, 0.06);
  --color-border-default: rgba(0, 0, 0, 0.12);
  --color-border-strong: rgba(0, 0, 0, 0.24);
  
  /* Interactive */
  --color-interactive-primary: #0066CC;
  --color-interactive-hover: #0077ED;
  --color-interactive-pressed: #0055AA;
  --color-interactive-disabled: #C7C7CC;
  
  /* Semantic */
  --color-success: #34C759;
  --color-warning: #FF9500;
  --color-error: #FF3B30;
  --color-info: #5AC8FA;
  
  /* Accents (use sparingly) */
  --color-accent-amber: #D4A574;
  --color-accent-cyan: #00D4FF;
  --color-accent-gold: #FFD60A;
  --color-accent-gradient: linear-gradient(135deg, #6366F1, #EC4899);
}
```

---

## PART 8: ACCESSIBILITY GUIDE

### Accessibility Philosophy

**Principle:** The experience should be beautiful and usable by everyone. Accessibility is not an afterthought — it's woven into every design decision.

### Core Requirements

#### Visual Accessibility
- **Contrast:** Minimum 4.5:1 for text, 3:1 for large text and UI components
- **Focus indicators:** Visible focus states for all interactive elements
- **Color independence:** Never rely on color alone to convey information
- **Text scaling:** UI remains usable at 200% browser zoom

#### Motor Accessibility
- **Keyboard navigation:** All interactions achievable via keyboard
- **Target sizes:** Minimum 44×44px touch targets for mobile
- **Time limits:** No time-critical interactions (or offer extensions)
- **Control customization:** Allow remapping of controls

#### Cognitive Accessibility
- **Clear language:** Simple, direct copy without jargon
- **Consistent patterns:** Familiar UI patterns throughout
- **Feedback:** Clear confirmation of all actions
- **Error recovery:** Easy ways to undo and correct mistakes

### Keyboard Navigation Map

| Key | Action |
|-----|--------|
| W/A/S/D | Movement |
| Mouse | Camera rotation |
| E | Interact |
| Tab | Toggle minimap |
| Escape | Close panel / Exit building |
| Shift | Run |
| Space | Jump (if enabled) |
| M | Toggle music |
| ? | Show controls help |

### Focus Management

**Panel Focus:**
1. Opening panel → Focus moves to panel header
2. Tab cycles through interactive elements
3. Closing panel → Focus returns to trigger element

**Screen Reader Announcements:**
- Building entry: "Entering [Building Name]"
- Panel open: "[Panel Title] panel opened"
- Panel close: "Panel closed"
- Interaction available: "[Object] is now interactable"

### Reduced Motion Mode

**When user prefers reduced motion:**
- Disable parallax effects
- Use instant transitions (no slides/fades)
- Disable ambient animations
- Maintain functional animations (loading spinners OK)

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Color Blind Considerations

**Test with:**
- Protanopia (red-blind) simulation
- Deuteranopia (green-blind) simulation
- Tritanopia (blue-blind) simulation

**Solutions:**
- Pair icons with text
- Use patterns/shapes in addition to color
- Provide color blind mode toggle (future enhancement)

---

## PART 9: MOBILE ADAPTATION STRATEGY

### Mobile Philosophy

**Principle:** The experience adapts to mobile, but never dumbs down. Mobile users get a complete, premium experience optimized for touch.

### Responsive Breakpoints

```
Mobile Portrait:  < 480px   (Primary mobile experience)
Mobile Landscape: < 850px   (Tablet portrait-ish)
Tablet:          < 1024px  (Large tablet / small laptop)
Desktop:         ≥ 1024px (Primary experience)
```

### Mobile Adaptations

#### Touch Controls
- **Virtual joystick:** Left side of screen for movement
- **Camera control:** Drag anywhere on right side
- **Interaction:** Tap on objects to interact
- **Panels:** Full-screen slide-up panels

#### Panel Redesign for Mobile

| Desktop | Mobile |
|---------|--------|
| Side panel (480px) | Full-screen overlay |
| Centered modal | Bottom sheet (draggable) |
| Hover states | Tap to preview, tap again to open |
| Multi-column | Single column scroll |

#### UI Scaling

```css
@media (max-width: 480px) {
  /* Mobile-specific scaling */
  :root {
    --panel-padding: 16px;
    --button-height: 48px;
    --font-scale: 0.875;
  }
}
```

### Mobile-Specific Features

**Haptic Feedback:**
- Light haptic on button press
- Medium haptic on panel open/close
- Heavy haptic on significant actions

**Orientation Handling:**
- Portrait: Full focus on walking + interaction
- Landscape: Shows more of the world, panels become side sheets

**Gesture Support:**
- Swipe down to close panels
- Pinch to zoom (camera zoom)
- Double tap to focus/reset camera

### Performance on Mobile

**Priorities:**
1. Maintain 30fps minimum on mobile (60fps target)
2. Reduce shadow complexity
3. Simplify particle effects
4. Lower texture resolution
5. Disable ambient animations by default

---

## PART 10: UI COMPONENT LIBRARY

### Component Architecture

**Principle:** Each component is a precise tool with a single purpose. No component should surprise you.

### Core Components

---

#### Button

**Primary Button**
```
┌────────────────────────┐
│        Label           │
└────────────────────────┘
Height: 40px
Background: #0066CC
Text: White, 15px semibold
Border-radius: 8px
Shadow: subtle (0 2px 8px rgba(0,102,204,0.3))
```

**States:**
- Default: As shown
- Hover: Background lightens to #0077ED, scale 1.02
- Active: Background darkens to #0055AA, scale 0.98
- Disabled: Background #E5E5E5, text #AEAEB2, no shadow
- Loading: Label replaced with spinner

---

#### Secondary Button
```
┌────────────────────────┐
│        Label           │
└────────────────────────┘
Height: 40px
Background: Transparent
Border: 1px solid #E5E5E5
Text: #1D1D1F, 15px medium
Border-radius: 8px
```

**States:**
- Hover: Background #F5F5F3
- Active: Background #E5E5E5
- Disabled: Border #E5E5E5, text #AEAEB2

---

#### Ghost Button
```
Label (no background, no border)
Height: 40px
Text: #0066CC, 15px medium
```

**States:**
- Hover: Background rgba(0, 102, 204, 0.08)
- Active: Background rgba(0, 102, 204, 0.16)

---

#### Icon Button

```
┌────┐
│ ☐  │
└────┘
Size: 40px × 40px
Icon: 20px
Border-radius: 8px (or 50% for circular)
```

**States:**
- Default: Transparent background
- Hover: Background rgba(0, 0, 0, 0.06)
- Active: Background rgba(0, 0, 0, 0.12)
- Selected: Background rgba(0, 102, 204, 0.12), icon #0066CC

---

#### Text Input
```
┌────────────────────────────────────┐
│ Label                              │
│ ┌────────────────────────────────┐ │
│ │ Input text here                │ │
│ └────────────────────────────────┘ │
│ Helper text or error message      │
└────────────────────────────────────┘
```

**Specifications:**
- Height: 48px (includes label)
- Input height: 40px
- Border: 1px solid #E5E5E5
- Border radius: 8px
- Focus: Border #0066CC, subtle shadow

**States:**
- Default: Gray border
- Focus: Blue border + shadow
- Error: Red border, red helper text
- Disabled: Gray background, no interaction

---

#### Card

```
┌────────────────────────────────────┐
│  ┌────┐                            │
│  │Icon│  Card Title                │
│  └────┘                            │
│                                    │
│  Card description text that        │
│  explains the content...           │
│                                    │
│  ┌────────┐ ┌────────────────┐     │
│  │Action 1│ │   Action 2     │     │
│  └────────┘ └────────────────┘     │
└────────────────────────────────────┘
```

**Specifications:**
- Min width: 280px
- Max width: 400px
- Padding: 20px
- Border radius: 12px
- Background: White
- Shadow: Subtle
- Border: None (or 1px subtle on hover)

---

#### Panel Container

```
┌─────────────────────────────────────┐
│ ┌─ Header ───────────────────────┐  │
│ │ [Icon] Title             [×]  │  │
│ └────────────────────────────────┘  │
│ ┌─ Content ──────────────────────┐  │
│ │                                 │  │
│ │   (Scrollable content area)    │  │
│ │                                 │  │
│ └────────────────────────────────┘  │
│ ┌─ Footer ───────────────────────┐  │
│ │   [Secondary]    [Primary]     │  │
│ └────────────────────────────────┘  │
└─────────────────────────────────────┘
```

**Specifications:**
- Max width: 680px (readable)
- Max height: 85vh
- Border radius: 16px
- Background: rgba(255, 255, 255, 0.95)
- Backdrop blur: 20px
- Shadow: Elevated

---

#### Tab Bar

```
┌─────────────────────────────────────┐
│  [Tab 1]   [Tab 2]   [Tab 3]   [Tab 4] │
└─────────────────────────────────────┘
```

**Specifications:**
- Tab height: 44px
- Tab padding: 12px 16px
- Active indicator: 2px bottom border #0066CC
- Text: 14px medium
- Active text: #0066CC
- Inactive text: #6E6E73

**States:**
- Default: Gray text
- Hover: Darker text
- Active: Blue text + indicator
- Disabled: Light text, no interaction

---

#### Tooltip

```
      ┌─────────────────┐
      │  Tooltip text   │
      └─────────────────┘
              │
              ▼
         [Element]
```

**Specifications:**
- Max width: 240px
- Padding: 8px 12px
- Background: #1D1D1F
- Text: White, 13px
- Border radius: 6px
- Shadow: Elevated
- Delay: 400ms before show

---

#### Progress Indicator

```
Linear:
├████████████░░░░░░░░░░░░░░░░░░░░┤
  60% complete

Circular:
  ┌───┐
  │ ◐ │
  └───┘
```

**Specifications:**
- Linear height: 4px
- Linear border radius: 2px
- Circular size: 40px
- Track color: #E5E5E5
- Fill color: #0066CC

---

#### Toast Notification

```
┌─────────────────────────────────────┐
│ [Icon]  Message text here           │
└─────────────────────────────────────┘
```

**Specifications:**
- Position: Bottom center, 24px from edge
- Width: auto (max 400px)
- Padding: 12px 16px
- Border radius: 8px
- Background: #1D1D1F (dark for contrast)
- Text: White
- Duration: 4 seconds
- Animation: Slide up on enter, slide down on exit

---

#### Loading State

```
Skeleton:
┌─────────────────────────────────────┐
│ ┌──┐ ████████████████████████████   │
│ └──┘                               │
│ ████████████████████               │
│ ████████████████████████████████   │
└─────────────────────────────────────┘

Spinner:
    ◐
(rotating)
```

**Specifications:**
- Skeleton: Animated shimmer effect
- Shimmer color: #F5F5F3 → #E5E5E5
- Spinner: 20px, primary color
- Animation: Continuous rotation

---

### Implementation Notes

**Component File Structure:**
```
src/ui/components/
├── atoms/
│   ├── Button/
│   ├── IconButton/
│   ├── Input/
│   └── Badge/
├── molecules/
│   ├── Card/
│   ├── TabBar/
│   └── Toast/
├── organisms/
│   ├── Panel/
│   ├── Navigation/
│   └── Modal/
└── templates/
    ├── ContentPanel/
    └── FullScreenPanel/
```

**Component Props Contract:**
```typescript
interface ComponentProps {
  className?: string;
  id?: string;
  'aria-label'?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
}
```

---

## APPENDIX: DECISION LOG

### Design Choices and Rationale

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Prompt key | E | Ergonomic, not used by browser shortcuts |
| Panel position | Center screen | Maximum readability, clear focus |
| Backdrop blur | 20px | Visible glass effect without performance hit |
| Max panel width | 680px | Optimal reading line length |
| Color system | Neutral + accent | Flexibility while maintaining premium feel |
| Animation duration | 250-350ms | Fast enough to feel responsive, slow enough to feel intentional |

---

## QUICK REFERENCE

### Do
- Keep UI minimal and purposeful
- Use generous white space
- Animate with purpose
- Test on actual devices
- Maintain consistent spacing

### Don't
- Show UI when world can communicate
- Use more than 3 colors in one context
- Animate for decoration only
- Skip accessibility testing
- Use inconsistent component variants

---

**END OF UI BIBLE**

Document Version: 1.0
Last Updated: 2024
Author: Design System Team
