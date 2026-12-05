# CLAUDE.md

# SUBASH UNIVERSITY

Version: 1.0

Purpose:

This document is the source of truth for all AI coding agents working on Subash University.

Every implementation decision must follow this document.

If there is a conflict between generated code and this document:

THIS DOCUMENT WINS.

---

# PROJECT IDENTITY

Project Name:

Subash University

Project Type:

Interactive 3D Portfolio Experience

Category:

Exploration Experience

Target Platform:

Web

Target Devices:

Desktop First

Future:

Mobile Support

---

# PROJECT PHILOSOPHY

Subash University is NOT:

* a traditional portfolio
* a dashboard
* a GTA clone
* a game with missions
* a cyberpunk experience

Subash University IS:

* a personal university campus
* a storytelling environment
* an interactive journey
* a discoverable portfolio
* a premium exploration experience

Every feature must reinforce discovery.

---

# NORTH STAR

The visitor should feel:

"I explored a university campus and discovered who Subash is."

NOT:

"I clicked through a portfolio website."

---

# ENGINEERING PRINCIPLES

---

## RULE 1

Environment First

Always prioritize world immersion before UI.

Bad:

Open huge modal immediately.

Good:

Player discovers information physically.

---

## RULE 2

Exploration Before Reading

Never dump information.

Information should be unlocked through interaction.

---

## RULE 3

Performance First

Visual quality is important.

Performance is mandatory.

Maintain:

60 FPS

---

## RULE 4

Reusable Systems

Build systems.

Not hardcoded features.

Bad:

MindLogBooth.tsx

Good:

ProjectBooth.tsx

Configured through data.

---

## RULE 5

Data Driven Architecture

Portfolio content should come from structured data.

Never hardcode text inside 3D components.

---

# TECHNOLOGY STACK

Mandatory:

```text
Next.js 15
TypeScript
React Three Fiber
Three.js
GSAP
Zustand
TailwindCSS
React Three Rapier
```

Preferred:

```text
Leva
Drei
Framer Motion
```

Avoid:

```text
Redux
jQuery
Legacy React Patterns
```

---

# FOLDER OWNERSHIP

src/

---

app/

Responsibilities:

Routing

Root Layout

Providers

---

game/

Responsibilities:

Core gameplay systems

Contains:

```text
player/
camera/
interaction/
physics/
animation/
```

Must NOT:

Contain portfolio content.

---

world/

Responsibilities:

Campus

Buildings

Environment

Props

Lighting

Must NOT:

Contain UI logic.

---

portfolio/

Responsibilities:

Portfolio content

Project data

Skills

Achievements

Future goals

Must NOT:

Contain gameplay logic.

---

ui/

Responsibilities:

Panels

Overlays

Menus

Prompts

Must NOT:

Contain 3D world code.

---

store/

Responsibilities:

Global state

Only Zustand stores.

---

lib/

Responsibilities:

Utilities

Helpers

Services

---

# STATE MANAGEMENT

Use Zustand.

Single source of truth.

Store Example:

```typescript
interface GameStore {
 playerPosition
 activeBuilding
 activeInteraction
 currentPanel
}
```

Rules:

Never store duplicated state.

Never store derived values.

Use selectors.

---

# PLAYER SYSTEM

Owner:

game/player

Responsibilities:

Movement

Animation

Input

Rotation

Requirements:

* smooth movement
* smooth turning
* animation blending

Never:

Teleport player.

---

# CAMERA SYSTEM

Owner:

game/camera

Requirements:

* cinematic
* smooth
* responsive

Features:

```text
Follow
Orbit
Zoom
Collision
Lag
```

Never:

Allow wall clipping.

Never:

Instant snap.

---

# INTERACTION SYSTEM

Owner:

game/interaction

All interactables implement:

```typescript
interface Interactable
```

Every interaction must support:

```typescript
onEnter()
onExit()
onInteract()
```

No exceptions.

---

# BUILDING SYSTEM

Each building must be self-contained.

Structure:

```text
building/

components/
data/
interactions/
```

Buildings communicate through interfaces.

Not direct imports.

---

# PORTFOLIO CONTENT RULES

All content stored in:

```text
portfolio/data/
```

Format:

```typescript
JSON
or
TypeScript objects
```

Never place biography text inside JSX.

Never place project descriptions inside meshes.

---

# PROJECT DATA CONTRACT

```typescript
interface Project {
 id: string
 title: string
 summary: string
 description: string

 technologies: string[]

 githubUrl?: string

 images: string[]

 features: string[]
}
```

---

# UI RULES

Style:

Museum + Apple + Modern University

Requirements:

* smooth
* minimal
* premium

Transitions:

GSAP

Panels:

* About
* Skills
* Project
* Achievement
* Vision

---

# ANIMATION RULES

Every animation must:

* ease naturally
* support interruption
* maintain responsiveness

Use:

```text
GSAP
Three Animation Mixer
```

Avoid:

Linear animations.

---

# PERFORMANCE BUDGET

Target:

60 FPS

Budget:

```text
Draw Calls < 300

Triangles < 1,000,000

Texture Size
2048 max

Lights < 8
```

Optimization:

Mandatory.

---

# MODEL RULES

Preferred Sources:

* Poly Pizza
* Kenney
* Sketchfab
* Custom Blender Assets

Models must:

* be optimized
* be compressed
* use GLB

---

# AUDIO RULES

Audio must support:

Ambient Layer

Interaction Layer

Music Layer

Volume Controls

Never autoplay loud music.

---

# CAMPUS DESIGN RULES

Campus must feel:

* alive
* welcoming
* warm

Never feel:

* empty
* dark
* dystopian

---

# HALL OF ORIGINS RULES

Purpose:

Tell personal story.

Contains:

Timeline

Education

Interests

Goals

Rule:

Emotional storytelling.

Not resume dumping.

---

# AI RESEARCH LAB RULES

Purpose:

Show technical capability.

Rule:

Demonstrate concepts visually.

Not walls of text.

---

# INNOVATION CENTER RULES

Purpose:

Show projects.

Rule:

Projects must feel interactive.

Not static posters.

---

# ACHIEVEMENT CENTER RULES

Purpose:

Trust building.

Rule:

Highlight impact.

Not certificates alone.

---

# FOUNDER INSTITUTE RULES

Purpose:

Show future ambition.

Rule:

Inspire.

Not boast.

---

# CODE QUALITY RULES

All code:

```typescript
strict mode
```

Mandatory:

```text
Type Safety
Reusable Components
Clean Interfaces
No Any Types
```

Never:

Disable TypeScript errors.

---

# COMPONENT RULES

Every component:

Single responsibility.

Example:

Bad:

```typescript
CampusAndPlayerAndUI.tsx
```

Good:

```typescript
Campus.tsx

Player.tsx

InteractionPrompt.tsx
```

---

# ERROR HANDLING

Must include:

Loading States

Error States

Fallback States

No blank screens.

---

# TESTING CHECKLIST

Movement

Camera

Interaction

Panel Opening

Panel Closing

Building Entry

Building Exit

Performance

Accessibility

Responsive Layout

---

# MVP DEFINITION

A release is MVP complete when:

Visitor can:

* enter campus
* explore freely
* visit 3 buildings
* learn about Subash
* view projects
* understand future goals

Without assistance.

---

# FUTURE ROADMAP

V2

NPC Students

V3

AI Tour Guide

V4

Dynamic Events

V5

Multiplayer Campus

---

# ABSOLUTE RULE

When choosing between:

More Features

OR

More Polish

Always choose:

MORE POLISH

A small unforgettable experience beats a large unfinished one.

END OF CLAUDE.md
