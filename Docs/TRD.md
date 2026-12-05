# SUBASH UNIVERSITY

# TECHNICAL REQUIREMENTS DOCUMENT (TRD)

Version: 1.0

Purpose:
Engineering blueprint for building Subash University.

This document defines:

* architecture
* systems
* components
* milestones
* implementation order

---

# SYSTEM OVERVIEW

Subash University is a 3D web application built using React Three Fiber.

Architecture Layers:

```text
Presentation Layer
↓
Game Systems Layer
↓
World Layer
↓
Portfolio Content Layer
↓
Data Layer
```

---

# HIGH LEVEL ARCHITECTURE

```text
Next.js

├── App Router
├── React UI
├── React Three Fiber
├── Zustand
├── GSAP
├── Rapier Physics

        ↓

Game Engine Layer

├── Player Controller
├── Camera Controller
├── Interaction System
├── Building Manager
├── Scene Manager

        ↓

Portfolio Layer

├── About
├── Skills
├── Projects
├── Experience
├── Vision
```

---

# CORE GAME SYSTEMS

---

## SYSTEM 01

PLAYER CONTROLLER

Purpose:

Control avatar movement.

Features:

* WASD
* Run
* Rotation
* Animation blending

Responsibilities:

```typescript
PlayerController
```

Methods:

```typescript
move()
rotate()
jump()
updateAnimation()
```

State:

```typescript
position
velocity
rotation
currentAnimation
```

---

## SYSTEM 02

CAMERA CONTROLLER

Purpose:

Premium third-person camera.

Features:

* Smooth follow
* Camera lag
* Orbit rotation
* Zoom
* Collision

Responsibilities:

```typescript
CameraController
```

Methods:

```typescript
followTarget()
handleOrbit()
preventClipping()
smoothMovement()
```

---

## SYSTEM 03

INTERACTION SYSTEM

Purpose:

Handle all interactable objects.

Architecture:

```text
Player
↓
Trigger Area
↓
Interaction Prompt
↓
Interaction Action
```

Object Interface:

```typescript
interface Interactable {
 id: string
 title: string
 description: string

 onInteract(): void
}
```

Supported Objects:

* boards
* terminals
* displays
* kiosks
* project booths

---

## SYSTEM 04

PORTFOLIO CONTENT SYSTEM

Purpose:

Store all portfolio information.

Structure:

```typescript
PortfolioData
```

Contains:

```typescript
about
skills
projects
achievements
futureGoals
```

Loaded dynamically.

---

## SYSTEM 05

BUILDING SYSTEM

Purpose:

Manage buildings.

Each building:

```typescript
Building
```

Properties:

```typescript
name
id
type
position
interactions
```

Building Types:

```text
ABOUT
SKILLS
PROJECTS
EXPERIENCE
VISION
```

---

# CAMPUS DESIGN

---

## MAIN GATE

Asset Group:

```text
University Arch
Logo
Signboard
Trees
Ground Path
```

Function:

Introduction.

---

## CENTRAL COURTYARD

Asset Group:

```text
Fountain
Trees
Benches
Lights
Campus Map
```

Function:

Navigation.

---

## HALL OF ORIGINS

Contains:

```text
Timeline Wall
Education Board
Goals Display
Photo Wall
```

Interactions:

4

---

## AI RESEARCH LAB

Contains:

```text
Python Lab
ML Lab
RAG Lab
Infrastructure Room
```

Interactions:

10+

---

## INNOVATION CENTER

Contains:

```text
MindLog Booth
ScaleIT Booth
Resume Analyzer Booth
RAG Booth
Support Assistant Booth
```

Interactions:

20+

---

## ACHIEVEMENT CENTER

Contains:

```text
Certificates
Awards
Timeline
```

---

## FOUNDER INSTITUTE

Contains:

```text
Vision Wall
Startup Lab
Career Roadmap
```

---

# GAME STATE MANAGEMENT

Library:

Zustand

Store Structure:

```typescript
useGameStore()
```

Contains:

```typescript
playerPosition
currentBuilding
activeInteraction
cameraMode
settings
```

---

# FILE STRUCTURE

```text
src/

app/

components/

game/
├── player/
├── camera/
├── interactions/
├── physics/
├── animation/

world/
├── campus/
├── buildings/
├── environment/
├── props/

portfolio/
├── about/
├── projects/
├── skills/
├── achievements/
├── future/

ui/
├── overlays/
├── panels/
├── prompts/

store/

hooks/

assets/
├── models/
├── textures/
├── audio/
├── icons/

lib/
```

---

# PLAYER IMPLEMENTATION

---

## MOVEMENT MODEL

Input:

```text
WASD
```

Output:

```text
Velocity
```

Movement Pipeline:

```text
Input
↓
Movement Logic
↓
Physics
↓
Animation
↓
Render
```

---

## ANIMATION SYSTEM

Library:

```text
Three.js Animation Mixer
```

Animations:

```text
Idle
Walk
Run
Turn Left
Turn Right
```

Transition:

Crossfade.

---

# CAMERA IMPLEMENTATION

---

## CAMERA OFFSET

```typescript
x = 0
y = 2.5
z = 6
```

---

## CAMERA FEATURES

Smooth Damping

```typescript
lerp()
```

Orbit:

```typescript
mouse drag
```

Zoom:

```typescript
mouse wheel
```

Collision:

```typescript
raycasting
```

---

# INTERACTION ARCHITECTURE

Interaction Radius:

```typescript
3m
```

Flow:

```text
Player enters trigger

↓

Prompt appears

↓

Press E

↓

UI opens

↓

Focus camera

↓

Exit
```

---

# UI SYSTEM

Panels:

```typescript
AboutPanel
SkillsPanel
ProjectPanel
AchievementPanel
VisionPanel
```

Transitions:

GSAP

Effects:

```text
fade
slide
scale
blur
```

---

# PROJECT DATA MODEL

```typescript
Project
```

Schema:

```typescript
{
 id
 title
 description
 techStack
 githubUrl
 images[]
 features[]
}
```

Example:

MindLog

ScaleIT

Resume Analyzer

Customer Support AI

RAG Chatbot

---

# PERFORMANCE TARGETS

Desktop:

```text
60 FPS
```

Target GPU:

```text
Integrated Graphics Friendly
```

Optimization:

* instancing
* texture compression
* lazy loading
* model optimization

---

# ASSET STRATEGY

Use:

Mixamo

Poly Pizza

Sketchfab

Kenney Assets

Custom Models Later

---

# SOUND SYSTEM

Ambient:

```text
birds
wind
campus ambience
```

Events:

```text
interaction
footsteps
ui clicks
```

Music:

Optional.

---

# MVP ROADMAP

---

## MILESTONE 1

Campus Foundation

Duration:

1 Week

Deliverables:

* Scene setup
* Lighting
* Terrain
* Main gate
* Courtyard

---

## MILESTONE 2

Player Systems

Duration:

1 Week

Deliverables:

* Character controller
* Camera
* Physics
* Animations

---

## MILESTONE 3

About Building

Duration:

1 Week

Deliverables:

* Hall Of Origins
* Interaction system
* UI panels

---

## MILESTONE 4

Skills Laboratory

Duration:

1 Week

Deliverables:

* Skills displays
* Interactive exhibits

---

## MILESTONE 5

Innovation Center

Duration:

2 Weeks

Deliverables:

* Project booths
* GitHub links
* Screenshots

---

## MILESTONE 6

Achievements + Vision

Duration:

1 Week

Deliverables:

* Achievement Center
* Founder Institute

---

## MILESTONE 7

Polish

Duration:

2 Weeks

Deliverables:

* Audio
* Effects
* Optimization
* Easter Eggs

---

# FUTURE V2

NPC Students

Dynamic Weather

AI Tour Guide

Voice Narration

Multiplayer Visitors

Recruiter Analytics Dashboard

Live Project Demonstrations

Achievement Unlock System

Campus Events

Virtual Graduation Ceremony

---

END OF TECHNICAL REQUIREMENTS DOCUMENT
