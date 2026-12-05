# BUILDING-INTERACTION-FLOWS.md

# Subash University — Building Interaction Flows

> **Version:** 1.0  
> **Phase:** Production Design  
> **Purpose:** Complete interaction flow specifications for each building  
> **Reference:** [UI-BIBLE.md](./UI-BIBLE.md), [WORLD-BIBLE.md](./WORLD-BIBLE.md), [UI-WIREFRAMES.md](./UI-WIREFRAMES.md)

---

## Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [Universal Interaction Principles](#universal-interaction-principles)
3. [Hall of Origins](#1-hall-of-origins)
4. [AI Research Laboratory](#2-ai-research-laboratory)
5. [Innovation Center](#3-innovation-center)
6. [Achievement Center](#4-achievement-center)
7. [Founder Institute](#5-founder-institute)
8. [Flow Comparison Matrix](#flow-comparison-matrix)

---

## Design Philosophy

### The Museum Metaphor

Each building functions as a museum gallery with a distinct personality. The visitor doesn't "open a menu" — they physically step into a curated space that reveals information through exploration.

### Emotional Arc

| Building | Emotion at Entry | Emotion at Exit | Journey Theme |
|----------|-----------------|-----------------|---------------|
| Hall of Origins | Curiosity, Nostalgia | Understanding | "Where it began" |
| AI Research Lab | Wonder, Intellect | Mastery | "How it works" |
| Innovation Center | Energy, Creativity | Accomplishment | "What was built" |
| Achievement Center | Pride, Trust | Validation | "What was proven" |
| Founder Institute | Inspiration, Vision | Connection | "Where it goes" |

### The Golden Rule

**"Enter like a guest, leave like a friend."**

Every transition should feel welcoming on entry and leave the visitor wanting more on exit.

---

## Universal Interaction Principles

### Proximity Zones

Before specifying per-building flows, these zones apply universally:

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  DISTANT (>8m)                                             │
│  • Building name floats in world space                      │
│  • Subtle ambient glow on entrance                         │
│  • No UI prompt                                           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  APPROACHING (4-8m)                                       │
│  • Building name intensifies                               │
│  • Light pool appears at entrance                         │
│  • Control hints fade slightly                            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  INTERACTIVE (2-4m)                                        │
│  • "Enter" prompt appears (pill shape)                    │
│  • Crosshair highlights on interactable                    │
│  • Camera begins subtle drift toward entrance              │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  COMMITMENT (<2m)                                          │
│  • Prompt pulses gently                                    │
│  • Entrance lighting intensifies                           │
│  • Ready for E key press                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Prompt Placement Rules

1. **Never block center screen** — Keep prompts in peripheral vision
2. **Ground-level positioning** — 1.5m from ground (comfortable eye line)
3. **Follow natural gaze** — Offset toward player's expected focus
4. **Consistent across buildings** — Same prompt mechanics, different styling

### Panel Personality by Building

| Building | Glass Tint | Accent Color | Motion Style |
|----------|------------|--------------|--------------|
| Hall of Origins | Warm cream | Amber (#D4A574) | Paper-like reveals |
| AI Research Lab | Cool slate | Cyan (#00D4FF) | Data-flare effects |
| Innovation Center | Neutral | Gradient (Indigo→Pink) | Bouncy arrivals |
| Achievement Center | Clean white | Gold (#FFD60A) | Dramatic restraint |
| Founder Institute | Deep black | Horizon gradient | Cinematic reveal |

---

# 1. Hall of Origins

## Building Personality

**The Memoir Gallery** — Warm, nostalgic, intimate. Like stepping into someone's childhood bedroom filled with treasures from the past.

### Emotional Context

- Visitors arrive as "New Students" discovering the foundation
- The space tells Subash's origin story through physical artifacts
- Nostalgia meets aspiration — past achievements lighting the way forward

---

## Entry Animation

### Phase 1: The Threshold (0-400ms)

**Visual Treatment:**

- Grand wooden door slides open with a soft creak (diegetic sound)
- Warm golden light spills through the doorway
- Dust motes dance in the light beam
- Interior feels like stepping into a grandfather's study

**Camera Behavior:**

```
Start: Player standing at entrance threshold
Movement: Smooth dolly forward through doorway
Anticipation: Slight camera lift (0.05m) before entering
```

**Timing Sequence:**

| Step | Duration | Description |
|------|----------|-------------|
| Door begins opening | 0ms | Creak sound, light spill begins |
| Player passes threshold | 200ms | Camera enters building |
| Door slides closed behind | 400ms | Subtle whoosh sound |

---

### Phase 2: The Reveal (400-800ms)

**Visual Treatment:**

- Eyes adjust from bright entrance to warm interior
- Camera pulls back to reveal the full space
- Key artifacts have subtle "spotlight" animations

**Camera Behavior:**

```
Movement: Dolly back + slight orbit (15°)
Height adjustment: From 1.6m to 1.8m (standing height)
Duration: 400ms with ease-smooth
```

---

## Prompt Placement

### Entrance Prompt

```
┌─────────────────────────────────────────────┐
│                                             │
│          ┌─────────────────┐               │
│          │   [E]          │               │
│          │   Enter        │               │
│          │   Origins      │               │
│          └─────────────────┘               │
│                                             │
│  Position: 2.5m from ground, centered     │
│  Style: Warm amber glow, parchment texture │
│                                             │
└─────────────────────────────────────────────┘
```

### Interior Prompts

| Artifact | Prompt | Position | Style |
|----------|---------|----------|-------|
| First Python Script | "Discover" | Floating near floppy disk | Amber glow |
| Education Timeline | "Learn More" | Near timeline wall | Subtle fade-in |
| Core Values Plaques | "Reflect" | Near bookshelf | Paper-like reveal |

---

## UI Transition

### Panel Entry Sequence

```
Timeline (ms):
0     100    200    300    400    500    600    700    800
│      │      │      │      │      │      │      │      │
│      │      │      │      │      │      │      │      │
BACKDROP FADE ──────────────────────────────
        PANEL SLIDE ────────────────────────
              HEADER REVEAL ────────────────
                    CONTENT STAGGER ─────────
                              QUOTE REVEAL ─
                                    AMBIENT ─

Total: 800ms to fully loaded
```

### Panel Content Stagger

| Section | Delay | Animation |
|---------|-------|-----------|
| Header (Avatar + Title) | 100ms | Fade + slight rise |
| Timeline | 200ms | Nodes draw in left→right |
| Education Cards | 350ms | Stagger from left |
| Values Cards | 500ms | Stagger from right |
| Interests | 650ms | Fade in sequentially |

### Motion Specifications

| Element | Duration | Easing | Properties |
|---------|----------|--------|------------|
| Backdrop | 200ms | ease-smooth | opacity 0→0.6 |
| Panel slide | 350ms | cubic-bezier(0.4, 0, 0.2, 1) | x: 80→0 |
| Header reveal | 200ms | ease-enter | opacity + translateY |
| Timeline draw | 400ms | ease-out | stroke-dashoffset |
| Content stagger | 50ms | ease-out | opacity + y |

---

## Camera Transition

### Interior Camera Behavior

**Default State:**

- Position: Center of main hall, 2m back
- Height: 1.7m (slightly elevated for overview)
- FOV: 70° (slightly wider for warmth)

**On Section Focus:**

When player focuses on specific artifact:

```
Camera movement: Smooth orbit toward artifact
Duration: 600ms
Easing: cubic-bezier(0.25, 0.4, 0.25, 1)
Distance: Moves 1m closer
Height: Adjusts to artifact level
```

### Building-Specific Camera Feel

- **Slight Dutch angle** on entry (2° tilt) — adds intimacy
- **Slow ambient drift** — camera gently sways (amplitude: 0.5°, period: 8s)
- **Warm color grade** — subtle amber tint on edges

---

## Exit Transition

### Phase 1: Farewell (0-300ms)

**Visual Treatment:**

- Panel content fades in reverse stagger
- Warm amber glow intensifies at exit
- "Until we meet again" subtle text flash (optional)

**Panel Close Sequence:**

```
0ms:     Panel content begins fade (fast, 150ms)
150ms:   Panel slides right (250ms)
250ms:   Backdrop begins fade (200ms)
400ms:   Panel fully closed
```

---

### Phase 2: The Return (400-1000ms)

**Visual Treatment:**

- Camera dollies back through doorway
- Interior lights dim as player exits
- World brightness returns

**Camera Exit Sequence:**

```
0ms:     Camera begins backward dolly
400ms:   Camera exits building threshold
600ms:   Door closes behind (soft creak)
800ms:   World brightness normalizes
1000ms:  Camera control returns to player
```

**Post-Exit Orientation:**

- Player faces the same direction they entered
- Building name floats briefly ("Hall of Origins") before fading
- Sense of completion without abrupt cut

---

# 2. AI Research Laboratory

## Building Personality

**The Neural Network** — Cool, precise, humming with intelligence. Like stepping into a server room where ideas become algorithms.

### Emotional Context

- Visitors arrive as "Researchers" exploring technical depth
- The space visualizes AI concepts physically
- Wonder meets respect for technical mastery

---

## Entry Animation

### Phase 1: The Scan (0-300ms)

**Visual Treatment:**

- Glass doors slide open with a soft "hiss" (pneumatic)
- Cool blue light washes over player
- Server racks begin visible "boot sequence" animations
- Holographic displays flicker to life

**Camera Behavior:**

```
Start: Player at entrance, looking through glass
Movement: Camera passes through, server racks come alive
Effect: Subtle chromatic aberration at edges
```

**Timing Sequence:**

| Step | Duration | Description |
|------|----------|-------------|
| Glass doors begin opening | 0ms | Blue light spill |
| Player enters | 150ms | Servers boot sequence |
| Holographics activate | 300ms | Data streams begin |

---

### Phase 2: The Immersion (300-700ms)

**Visual Treatment:**

- Neural network visualization activates overhead
- Ambient hum becomes audible (subtle synth)
- Terminal screens display "system ready" messages

**Camera Behavior:**

```
Movement: Pull back to reveal server room scale
Height: From 1.6m to 1.7m
FOV: Narrows to 65° (focused, technical feel)
Duration: 400ms
```

---

## Prompt Placement

### Entrance Prompt

```
┌─────────────────────────────────────────────┐
│                                             │
│          ┌─────────────────┐               │
│          │   [E]          │               │
│          │   Enter        │               │
│          │   Lab         │               │
│          └─────────────────┘               │
│                                             │
│  Position: 2.5m from ground              │
│  Style: Cyan glow, circuit-trace border  │
│                                             │
└─────────────────────────────────────────────┘
```

### Interior Prompts

| Artifact | Prompt | Position | Style |
|----------|---------|----------|-------|
| Neural Network Terminal | "Explore" | Floating near terminal | Data-flare effect |
| ML Project Terminals | "View Project" | Near each terminal | Terminal green glow |
| Code Display Wall | "Analyze" | Floating near code | Matrix-style reveal |

---

## UI Transition

### Panel Entry Sequence

```
Timeline (ms):
0     100    200    300    400    500    600
│      │      │      │      │      │      │
│      │      │      │      │      │      │
BACKDROP FADE ────────────────────────────
        PANEL SLIDE ──────────────────────
              TAB REVEAL ──────────────────
                    CONTENT FLASH ──────────
                              SKILL BARS ───

Total: 600ms (faster than Origins — efficiency)
```

### Panel Content Sequence

| Section | Delay | Animation |
|---------|-------|-----------|
| Header | 50ms | Sharp fade-in (snappy) |
| Tabs | 100ms | Slide up in sequence (30ms stagger) |
| Active Tab Content | 200ms | Quick fade + data-flare |
| Skill Bars | 350ms | Fill animation with glow trail |

### Motion Specifications

| Element | Duration | Easing | Properties |
|---------|----------|--------|------------|
| Backdrop | 150ms | ease-smooth | opacity 0→0.6 |
| Panel slide | 250ms | ease-out | x: 60→0 (faster) |
| Tab transition | 150ms | ease-out | opacity + slide |
| Skill bar fill | 800ms | ease-out | width with glow trail |

### Building-Specific Panel Feel

- **Monospace typography** for technical terms
- **Cyan accent pulses** on active elements
- **Data-stream particles** in panel border
- **Snappy, efficient** transitions (no lingering)

---

## Camera Transition

### Interior Camera Behavior

**Default State:**

- Position: Center of lab floor, 3m back
- Height: 1.7m (standard standing)
- FOV: 65° (focused, technical)

**On Section Focus:**

```
Camera movement: Quick snap to artifact (snappy, not slow)
Duration: 400ms
Easing: cubic-bezier(0.25, 0.4, 0.25, 1)
Distance: Moves 1.5m closer (more dramatic)
```

### Building-Specific Camera Feel

- **No drift** — precise, controlled movement
- **Quick snaps** between focal points
- **Cool color grade** — blue tint on shadows
- **Terminal glow reflections** in camera

---

## Exit Transition

### Phase 1: Disconnect (0-250ms)

**Visual Treatment:**

- Panel content "disconnects" with digital dissolve
- Skill bars drain quickly
- Holographics fade in reverse order

**Panel Close Sequence:**

```
0ms:     Panel content quick-fade (100ms)
100ms:   Panel slides right (150ms — fast)
200ms:   Backdrop begins fade
300ms:   Panel fully closed
```

---

### Phase 2: The Release (300-800ms)

**Visual Treatment:**

- Camera backs through glass doors
- Server activity dims as player exits
- Cool blue fades back to world colors

**Camera Exit Sequence:**

```
0ms:     Camera begins backward dolly
200ms:   Glass doors begin closing
400ms:   Player exits building
500ms:   Server lights dim
700ms:   World colors normalize
800ms:   Camera control returns
```

**Post-Exit Orientation:**

- Player faces the courtyard
- Brief "Lab Session Complete" floats up
- Technical confidence reinforced

---

# 3. Innovation Center

## Building Personality

**The Maker Space** — Bright, energetic, collaborative. Like walking into a startup headquarters where magic happens.

### Emotional Context

- Visitors arrive as "Investors" evaluating output
- The space showcases shipped products and creative energy
- Excitement meets accomplishment

---

## Entry Animation

### Phase 1: The Energy (0-350ms)

**Visual Treatment:**

- Bi-fold doors swing open with energy
- Bright diffused light floods in
- Whiteboards display animated diagrams
- 3D printer whirs to life

**Camera Behavior:**

```
Start: Player at entrance, catching first glimpse
Movement: Quick step-in with slight orbit
Feel: Energetic, forward momentum
```

**Timing Sequence:**

| Step | Duration | Description |
|------|----------|-------------|
| Doors swing open | 0ms | Bright light flood |
| Player enters | 175ms | Camera follows |
| Prototypes activate | 350ms | Movement begins |

---

### Phase 2: The Buzz (350-700ms)

**Visual Treatment:**

- Whiteboard animations begin
- Startup signs flicker on
- Bean bag chairs "plop" (subtle bounce)
- Creative chaos feels organized

**Camera Behavior:**

```
Movement: Pull back to reveal open floor
Height: From 1.6m to 1.8m (overview)
FOV: 75° (wide, collaborative feel)
Duration: 350ms
```

---

## Prompt Placement

### Entrance Prompt

```
┌─────────────────────────────────────────────┐
│                                             │
│          ┌─────────────────┐               │
│          │   [E]          │               │
│          │   Explore      │               │
│          │   Innovation   │               │
│          └─────────────────┘               │
│                                             │
│  Position: 2.5m from ground              │
│  Style: Gradient glow (indigo→pink),      │
│          bouncy spring border              │
│                                             │
└─────────────────────────────────────────────┘
```

### Interior Prompts

| Artifact | Prompt | Position | Style |
|----------|---------|----------|-------|
| Project Showcases | "Experience" | Floating near prototypes | Bouncy arrival |
| Startup Wall | "Discover" | Near startup logos | Gradient reveal |
| Whiteboard Ideas | "Brainstorm" | Near diagrams | Sketch-style |

---

## UI Transition

### Panel Entry Sequence

```
Timeline (ms):
0     100    200    300    400    500    600    700
│      │      │      │      │      │      │      │
│      │      │      │      │      │      │      │
BACKDROP FADE ────────────────────────────────
        PANEL BOUNCE ────────────────────────
              FILTER REVEAL ────────────────
                    CARD STAGGER ───────────
                              CAROUSEL ─────
                                    FEATURE

Total: 700ms (bouncy, energetic)
```

### Panel Content Sequence

| Section | Delay | Animation |
|---------|-------|-----------|
| Header | 50ms | Bounce-in from top |
| Filters | 100ms | Slide up with spring |
| Project Cards | 200ms | Stagger bounce-in (100ms) |
| Image Carousel | 400ms | Slide in with momentum |
| Features | 550ms | Pop-in sequence |

### Motion Specifications

| Element | Duration | Easing | Properties |
|---------|----------|--------|------------|
| Backdrop | 200ms | ease-smooth | opacity 0→0.6 |
| Panel bounce | 400ms | cubic-bezier(0.34, 1.56, 0.64, 1) | scale 0.9→1 + overshoot |
| Card stagger | 100ms | ease-bounce | opacity + scale + y |
| Carousel | 350ms | ease-out | x + scale |

### Building-Specific Panel Feel

- **Gradient accents** (indigo→pink) on active elements
- **Playful typography** with slight rotation on headers
- **Bouncy spring animations** throughout
- **Energetic, creative** transitions

---

## Camera Transition

### Interior Camera Behavior

**Default State:**

- Position: Center of open floor, 3.5m back
- Height: 1.8m (slight elevation)
- FOV: 75° (wide, showing collaboration spaces)

**On Section Focus:**

```
Camera movement: Smooth glide with slight bounce
Duration: 500ms
Easing: cubic-bezier(0.34, 1.56, 0.64, 1)
Distance: Moves 1.2m closer
Feel: Moving through creative space
```

### Building-Specific Camera Feel

- **Slight handheld feel** — imperceptible sway
- **Bouncy movements** between focal points
- **Bright, warm** color grade
- **Natural light reflections** on camera

---

## Exit Transition

### Phase 1: Wrapping Up (0-300ms)

**Visual Treatment:**

- Panel cards bounce out in reverse
- "See you at the next breakthrough" subtle text
- Energy settles, ready for next space

**Panel Close Sequence:**

```
0ms:     Cards bounce out (reverse stagger)
150ms:   Panel bounces out (300ms)
350ms:   Panel fully closed
```

---

### Phase 2: The Departure (350-850ms)

**Visual Treatment:**

- Camera glides toward exit
- Whiteboards dim their animations
- Doors swing closed with a confident "thunk"

**Camera Exit Sequence:**

```
0ms:     Camera begins glide toward door
200ms:   Doors begin closing
350ms:   Player exits building
500ms:   Creative energy fades
700ms:   World brightness normalizes
850ms:   Camera control returns
```

**Post-Exit Orientation:**

- Player faces toward Achievement Center or Founder Institute
- "Built with Purpose" floats briefly
- Accomplishment reinforced

---

# 4. Achievement Center

## Building Personality

**The Gallery of Honor** — Dignified, celebratory, prestigious. Like walking through a hall of fame where every trophy tells a story.

### Emotional Context

- Visitors arrive as "Evaluators" seeking validation
- The space showcases accomplishments with gravitas
- Pride meets humility

---

## Entry Animation

### Phase 1: The Grandeur (0-500ms)

**Visual Treatment:**

- Massive doors swing open with ceremony
- Spotlight beams illuminate trophy cases
- Subtle gold shimmer in the air
- Achievement badges begin gentle rotation

**Camera Behavior:**

```
Start: Player at base of grand entrance
Movement: Slow, deliberate dolly forward
Feel: Reverent, impressive, dignified
```

**Timing Sequence:**

| Step | Duration | Description |
|------|----------|-------------|
| Doors begin opening | 0ms | Grand orchestral swell |
| Player enters | 250ms | Camera follows slowly |
| Lights fully illuminate | 500ms | Spotlight reaches full |

---

### Phase 2: The Presentation (500-900ms)

**Visual Treatment:**

- Trophies rise from display cases
- Achievement badges glow with soft pulse
- Gold accents shimmer throughout
- Space feels worthy of celebration

**Camera Behavior:**

```
Movement: Dramatic pull back + tilt up
Height: From 1.6m to 2.0m (elevated, gallery feel)
FOV: 60° (focused, dramatic)
Duration: 400ms
```

---

## Prompt Placement

### Entrance Prompt

```
┌─────────────────────────────────────────────┐
│                                             │
│          ┌─────────────────┐               │
│          │   [E]          │               │
│          │   Witness       │               │
│          │   Excellence    │               │
│          └─────────────────┘               │
│                                             │
│  Position: 2.8m from ground (elevated)   │
│  Style: Gold glow, marble-texture border    │
│                                             │
└─────────────────────────────────────────────┘
```

### Interior Prompts

| Artifact | Prompt | Position | Style |
|----------|---------|----------|-------|
| Trophy Cases | "Celebrate" | Floating near trophies | Gold shimmer |
| Certificate Wall | "Verify" | Near certificates | Stamp animation |
| Impact Stories | "Experience" | Near story displays | Dramatic reveal |

---

## UI Transition

### Panel Entry Sequence

```
Timeline (ms):
0     100    200    300    400    500    600    700    800
│      │      │      │      │      │      │      │      │
│      │      │      │      │      │      │      │      │
BACKDROP FADE ────────────────────────────────
        PANEL REVEAL ────────────────────────
              GOLD ACCENT ──────────────────
                    BADGE STAGGER ───────────
                              FILTER ─────────
                                    IMPACT ──

Total: 800ms (deliberate, prestigious)
```

### Panel Content Sequence

| Section | Delay | Animation |
|---------|-------|-----------|
| Header | 50ms | Elegant fade + scale |
| Category Tabs | 150ms | Gold underline slides in |
| Achievement Cards | 250ms | Stagger from center out |
| Impact Statements | 500ms | Dramatic fade-in |
| Evidence Links | 650ms | Subtle reveal |

### Motion Specifications

| Element | Duration | Easing | Properties |
|---------|----------|--------|------------|
| Backdrop | 250ms | ease-smooth | opacity 0→0.6 |
| Panel reveal | 400ms | ease-out | scale 0.95→1, opacity |
| Gold accent | 300ms | ease-bounce | glow pulse |
| Card stagger | 100ms | ease-out | opacity + y + scale |
| Impact fade | 350ms | ease-in-out | opacity + slight scale |

### Building-Specific Panel Feel

- **Gold accents** with subtle shimmer animation
- **Marble textures** in panel borders
- **Dignified spacing** — generous white space
- **Dramatic, restrained** transitions

---

## Camera Transition

### Interior Camera Behavior

**Default State:**

- Position: Center of gallery, 4m back (respecting space)
- Height: 2.0m (elevated, gallery curator view)
- FOV: 60° (dramatic, focused)

**On Section Focus:**

```
Camera movement: Slow, deliberate movement
Duration: 700ms
Easing: cubic-bezier(0.25, 0.4, 0.25, 1)
Distance: Moves 1.5m closer
Feel: Walking through gallery halls
```

### Building-Specific Camera Feel

- **Slow, deliberate** movements throughout
- **Elevated height** (gallery curator perspective)
- **Warm gold** lighting reflections
- **Cinematic** framing of achievements

---

## Exit Transition

### Phase 1: The Grace (0-350ms)

**Visual Treatment:**

- Panel content fades with dignity
- Achievements settle back into display
- "Worth Celebrating" subtle acknowledgment

**Panel Close Sequence:**

```
0ms:     Content fades in reverse (reverse stagger)
200ms:   Panel scales down gently (300ms)
350ms:   Panel fully closed
```

---

### Phase 2: The Departure (400-1000ms)

**Visual Treatment:**

- Camera slowly backs through grand doors
- Trophy lights dim with ceremony
- Doors close with soft finality

**Camera Exit Sequence:**

```
0ms:     Camera begins slow retreat
300ms:   Doors begin closing
500ms:   Player exits building
700ms:   Trophy lights dim
900ms:   World colors normalize
1000ms:  Camera control returns
```

**Post-Exit Orientation:**

- Player faces toward Founder Institute
- "Proven Track Record" floats briefly
- Trust established

---

# 5. Founder Institute

## Building Personality

**The Horizon Room** — Visionary, inspiring, connecting. Like standing at the edge of tomorrow, seeing all possibilities.

### Emotional Context

- Visitors arrive as "Partners" seeking vision
- The space shows where ambition leads
- Inspiration meets invitation to connect

---

## Entry Animation

### Phase 1: The Ascent (0-1500ms)

**Visual Treatment:**

- Glass elevator doors open
- Player steps in (if ground level) OR
- Dramatic staircase reveal (if rooftop approach)
- Ambient synth builds anticipation
- View expands dramatically as player rises

**Camera Behavior:**

```
Start: Player at elevator/stairs entrance
Movement: Dramatic vertical rise (if elevator)
OR: Sweeping orbit up staircase
Duration: 1500ms (most dramatic in campus)
Feel: Ascending to vision
```

**Timing Sequence:**

| Step | Duration | Description |
|------|----------|-------------|
| Elevator/doors open | 0ms | Dramatic music swell |
| Ascent begins | 300ms | View starts expanding |
| Mid-journey | 800ms | Halfway to top |
| Arrival | 1500ms | Full view revealed |

---

### Phase 2: The Revelation (1500-2200ms)

**Visual Treatment:**

- Panoramic view of entire campus unfolds
- Horizon gradient illuminates
- Vision board activates with subtle animations
- Contact interface glows invitingly

**Camera Behavior:**

```
Movement: Pan across horizon, settling at desk
Height: Final 2.2m (highest in campus)
FOV: 80° (wide, cinematic)
Duration: 700ms
```

---

## Prompt Placement

### Entrance Prompt

```
┌─────────────────────────────────────────────┐
│                                             │
│          ┌─────────────────┐               │
│          │   [E]          │               │
│          │   Envision      │               │
│          │   Tomorrow      │               │
│          └─────────────────┘               │
│                                             │
│  Position: 2.5m from ground              │
│  Style: Horizon gradient, starfield border │
│                                             │
└─────────────────────────────────────────────┘
```

### Interior Prompts

| Artifact | Prompt | Position | Style |
|----------|---------|----------|-------|
| Vision Board | "Dream" | Floating near board | Starfield reveal |
| Roadmap | "Explore Path" | Near timeline | Path-drawing |
| Contact Interface | "Connect" | Near desk | Pulse invitation |

---

## UI Transition

### Panel Entry Sequence

```
Timeline (ms):
0     200    400    600    800    1000   1200   1400
│      │      │      │      │      │      │      │
│      │      │      │      │      │      │      │
BACKDROP FADE ────────────────────────────────
        ROADMAP DRAW ─────────────────────────
              MILESTONE REVEAL ───────────────
                    VISION CARDS ─────────────
                          CTA ────────────────

Total: 1400ms (most cinematic in campus)
```

### Panel Content Sequence

| Section | Delay | Animation |
|---------|-------|-----------|
| Header | 100ms | Cinematic fade |
| Roadmap | 200ms | Path draws left→right (800ms) |
| Milestone Nodes | 400ms | Pop in as path passes |
| Vision Cards | 700ms | Stagger reveal |
| Contact CTA | 1100ms | Final invitation |

### Motion Specifications

| Element | Duration | Easing | Properties |
|---------|----------|--------|------------|
| Backdrop | 300ms | ease-smooth | opacity 0→0.7 |
| Roadmap draw | 800ms | ease-out | stroke-dashoffset |
| Node appear | 200ms | ease-bounce | scale 0→1 |
| Card stagger | 100ms | ease-out | opacity + y |
| CTA | 300ms | ease-smooth | opacity + pulse |

### Building-Specific Panel Feel

- **Horizon gradient** in panel backgrounds
- **Starfield particles** subtle animation
- **Bold, inspiring** typography
- **Cinematic, world-revealing** transitions

---

## Camera Transition

### Interior Camera Behavior

**Default State:**

- Position: Center of penthouse, 3m from desk
- Height: 2.2m (highest, most expansive)
- FOV: 80° (panoramic, cinematic)

**On Section Focus:**

```
Camera movement: Slow cinematic pan
Duration: 800ms
Easing: cubic-bezier(0.25, 0.4, 0.25, 1)
Distance: Subtle approach (0.5m)
Feel: Being invited to lean in
```

### Building-Specific Camera Feel

- **Cinematic slow movements** throughout
- **Highest elevation** (standing at summit)
- **Horizon lighting** reflections
- **Panoramic framing** always

---

## Exit Transition

### Phase 1: The Promise (0-400ms)

**Visual Treatment:**

- Panel content fades with invitation
- Contact CTA pulses one final time
- "Let's build the future together" subtle text

**Panel Close Sequence:**

```
0ms:     Vision cards fade (reverse)
150ms:   Roadmap fades
250ms:   Panel fades (300ms)
400ms:   Panel closed
```

---

### Phase 2: The Descent (450-2000ms)

**Visual Treatment:**

- Camera begins slow descent
- View contracts as player descends
- Horizon fades from view
- Return to campus level with new perspective

**Camera Exit Sequence:**

```
0ms:     Pan away from window
300ms:   Begin descent (elevator or stairs)
1000ms:  Mid-descent, campus view returns
1500ms:  Arrival at ground level
1800ms:  Building doors close
2000ms:  Camera control returns
```

**Post-Exit Orientation:**

- Player faces toward campus exit or free exploration
- "Your Vision Awaits" floats briefly
- Invitation to connect persists

---

# Flow Comparison Matrix

## Entry Animations

| Building | Duration | Style | Key Characteristic |
|----------|----------|-------|-------------------|
| Hall of Origins | 800ms | Nostalgic | Warm light, dust motes |
| AI Research Lab | 700ms | Technical | Blue scan, server boot |
| Innovation Center | 700ms | Energetic | Bright flood, whiteboard |
| Achievement Center | 900ms | Grand | Spotlight ceremony |
| Founder Institute | 2200ms | Cinematic | Elevator ascent |

## Camera Behavior

| Building | Default Height | FOV | Movement Feel |
|----------|---------------|-----|---------------|
| Hall of Origins | 1.7m | 70° | Intimate sway |
| AI Research Lab | 1.7m | 65° | Precise snaps |
| Innovation Center | 1.8m | 75° | Energetic glide |
| Achievement Center | 2.0m | 60° | Deliberate walk |
| Founder Institute | 2.2m | 80° | Cinematic pan |

## Panel Timing

| Building | Open Duration | Close Duration | Easing Signature |
|----------|--------------|---------------|-----------------|
| Hall of Origins | 800ms | 400ms | Paper-like |
| AI Research Lab | 600ms | 300ms | Snappy |
| Innovation Center | 700ms | 350ms | Bouncy |
| Achievement Center | 800ms | 350ms | Dignified |
| Founder Institute | 1400ms | 400ms | Cinematic |

## Exit Mood

| Building | Final Message | Orientation | Emotional Takeaway |
|----------|--------------|-------------|-------------------|
| Hall of Origins | "Until we meet again" | Face courtyard | Understanding gained |
| AI Research Lab | "Session Complete" | Face courtyard | Technical mastery |
| Innovation Center | "Next breakthrough" | Face next building | Accomplishment |
| Achievement Center | "Worth celebrating" | Face Founder Inst | Trust established |
| Founder Institute | "Your vision awaits" | Free exploration | Connection invited |

---

## Universal Principles Summary

### Entry Checklist

1. [ ] Door/entrance animation matches building personality
2. [ ] Camera reveals space dramatically but quickly
3. [ ] Lighting shift feels natural (eyes adjust)
4. [ ] First 2 seconds establish the mood
5. [ ] Interactive elements become visible

### Prompt Checklist

1. [ ] Positioned at comfortable eye line (1.5-2.5m)
2. [ ] Never blocks center screen
3. [ ] Building-accent styling on prompt
4. [ ] Clear action label (not key combo)
5. [ ] Proximity-based visibility

### UI Transition Checklist

1. [ ] Backdrop provides focus without darkness
2. [ ] Panel entrance feels natural for building personality
3. [ ] Content staggers to avoid overwhelming
4. [ ] Building accent colors appear in UI
5. [ ] Total open time feels responsive (600-1400ms)

### Camera Transition Checklist

1. [ ] Height matches the space's grandeur
2. [ ] FOV creates appropriate feel (wide=open, narrow=focused)
3. [ ] Movement easing feels natural
4. [ ] Focal transitions honor the mood
5. [ ] Exit returns player to logical orientation

### Exit Checklist

1. [ ] Panel closes quickly (don't hold attention)
2. [ ] Building mood fades gracefully
3. [ ] Camera returns player to exploration-ready state
4. [ ] Brief emotional message floats
5. [ ] World feels complete, not interrupted

---

**END OF BUILDING INTERACTION FLOWS**

Document Version: 1.0  
Last Updated: 2026-06-26  
Author: UX Design Team

*The best transition is one the visitor doesn't notice — they just feel they're in the right place.*
