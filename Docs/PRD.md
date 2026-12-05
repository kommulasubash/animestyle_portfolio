# SUBASH UNIVERSITY

## Game Design Document (GDD) + Product Requirements Document (PRD) + Technical Architecture

Version: 1.0

---

# PROJECT VISION

Subash University is an interactive 3D portfolio experience that transforms a personal portfolio into an explorable university campus.

Instead of scrolling through pages, visitors physically walk through a living campus and discover the story of Subash through classrooms, laboratories, exhibitions, and immersive environments.

The experience should feel like a polished indie exploration game rather than a traditional website.

---

# CORE EXPERIENCE

Visitor Journey:

Arrive at Campus
↓
Explore Environment
↓
Discover Buildings
↓
Interact with Displays
↓
Learn About Subash
↓
Explore Projects
↓
Understand Vision
↓
Leave With A Memorable Experience

---

# DESIGN PRINCIPLES

## Principle 1

Environment is Content

The campus itself tells the story.

---

## Principle 2

Discovery Over Scrolling

Information should be discovered naturally.

---

## Principle 3

Show, Don't Tell

Projects should be experienced.

Not simply described.

---

## Principle 4

Quality Over Size

A small polished campus is better than a large empty world.

---

# TARGET AUDIENCE

Primary:

* Recruiters
* Startup Founders
* Hiring Managers
* Potential Clients

Secondary:

* Developers
* Students
* AI Enthusiasts

---

# ART DIRECTION

Style:

Stylized Realism

Inspired By:

* Life is Strange
* Persona
* Bully
* Indie Exploration Games

Visual Characteristics:

* Warm sunlight
* Soft shadows
* Clean architecture
* Green campus
* Modern university design
* Cinematic atmosphere
* Vibrant colors

Avoid:

* Cyberpunk
* GTA themes
* Horror
* Dark aesthetics
* Sci-fi futurism

---

# CAMPUS MASTER PLAN

## MAIN GATE

Purpose:

First Impression

Features:

* Large university arch
* University logo
* Welcome sign
* Campus map
* Intro cinematic

Message:

"Welcome To Subash University"

---

## CENTRAL COURTYARD

Purpose:

Navigation Hub

Contains:

* Fountain
* Trees
* Benches
* Pathways
* Direction signs

Acts as campus center.

All buildings connect here.

---

## HALL OF ORIGINS

Purpose:

About Me

Theme:

Personal Journey

Contains:

* Family background
* Education timeline
* Interests
* Goals
* Personal growth story

Interactions:

Timeline Board

Photo Wall

Interactive Biography

---

## AI RESEARCH LABORATORY

Purpose:

Skills Showcase

Sections:

### Python Lab

* Python ecosystem
* Automation
* Scripting

### Data Science Lab

* Pandas
* Numpy
* EDA

### Machine Learning Lab

* Models
* Training pipelines
* Visualizations

### AI Engineering Lab

* Agents
* RAG
* APIs
* LLM Systems

### Infrastructure Room

* Docker
* Supabase
* FastAPI
* Deployment

---

## INNOVATION CENTER

Purpose:

Project Showcase

Contains project booths.

---

### MindLog Pavilion

Displays:

* Mood tracking
* Journaling
* AI reflections
* Analytics

---

### ScaleIT Pavilion

Displays:

* SaaS architecture
* CRM
* Operations dashboard
* Growth engine

---

### Resume Analyzer Pavilion

Displays:

* Resume scoring
* AI feedback
* ATS analysis

---

### AI Customer Support Pavilion

Displays:

* Live chatbot
* Knowledge retrieval

---

### RAG Research Pavilion

Displays:

* Embeddings
* Vector databases
* Retrieval pipeline

---

## ACHIEVEMENT CENTER

Purpose:

Experience & Accomplishments

Contains:

* Certifications
* Competitions
* Awards
* Internships
* Milestones

---

## FOUNDER & INNOVATION INSTITUTE

Purpose:

Future Vision

Contains:

### AI Engineer Roadmap

Career vision.

### Startup Studio

Future products.

### Vision Board

Long-term goals.

### Innovation Wall

Ideas being explored.

---

# PLAYER CHARACTER

Character:

Subash Avatar

Preserve:

* Face
* Hairstyle
* Sunglasses
* Denim Shirt
* Black Jeans
* Nike Shoes

Personality:

* Confident
* Friendly
* Curious

---

# MOVEMENT SYSTEM

Movement:

WASD

Features:

* Smooth acceleration
* Smooth deceleration
* Character rotation smoothing
* Momentum
* Responsive controls

Animations:

* Idle
* Walk
* Run
* Turn

Future:

* Sit
* Wave
* Gesture

---

# CAMERA SYSTEM

Mode:

Third Person

Requirements:

* Camera lag
* Smooth follow
* Orbit rotation
* Zoom
* Collision detection
* Obstacle avoidance

Camera must feel premium.

Never jitter.

Never clip through walls.

---

# INTERACTION SYSTEM

Trigger Range:

3 meters

Prompt:

[E] Interact

Supported Objects:

* Blackboards
* Computers
* Exhibition Booths
* Information Panels
* Screens

Interaction Flow:

Approach
↓
Prompt Appears
↓
Press E
↓
Camera Focus
↓
UI Opens
↓
User Reads Content
↓
Exit

---

# UI DESIGN

Style:

Apple + Notion + Modern Museum

Characteristics:

* Glassmorphism
* Smooth transitions
* Soft shadows
* Rounded corners
* Minimal clutter

Avoid:

* RPG menus
* Inventory systems
* HUD overload

---

# AUDIO DESIGN

Ambient:

* Birds
* Wind
* Campus sounds

Interactive:

* Door sounds
* UI sounds
* Footsteps

Music:

Soft instrumental

Optional toggle.

---

# EASTER EGGS

Hidden Notebook

First Python Program

Secret Roof Access

Dream Board

Graduation Statue

Hidden Founder Office

These reward exploration.

---

# MVP FEATURES

## Phase 1

Environment

Deliverables:

* Campus Gate
* Courtyard
* Hall Of Origins
* Character Controller
* Camera

---

## Phase 2

Exploration

Deliverables:

* AI Research Laboratory
* Navigation
* Interactions

---

## Phase 3

Portfolio Content

Deliverables:

* Project Booths
* GitHub Integration
* Screenshots
* Project Details

---

## Phase 4

Polish

Deliverables:

* Audio
* Lighting
* Particles
* Weather
* Day Cycle

---

## Phase 5

Expansion

Deliverables:

* NPCs
* Story Events
* Dynamic Campus

---

# SUCCESS METRICS

Visitor should say:

"I explored a university campus and naturally learned who Subash is."

NOT:

"I viewed a portfolio website."

---

# TECHNICAL ARCHITECTURE

Frontend:

Next.js 15

Language:

TypeScript

3D Engine:

Three.js

Renderer:

React Three Fiber

Animation:

GSAP

State:

Zustand

Physics:

React Three Rapier

UI:

TailwindCSS

Deployment:

Vercel

---

# PROJECT STRUCTURE

src/

app/

game/
player/
camera/
controls/
interaction/

world/
campus/
buildings/
props/
lighting/

portfolio/
about/
skills/
projects/
achievements/
vision/

ui/
panels/
modals/
overlays/

store/
zustand/

assets/
models/
textures/
audio/

lib/
utils/

---

# FUTURE EXPANSION

Multiplayer Campus

Recruiter Analytics

Live Project Demos

AI Campus Guide

Voice Narration

NPC Students

Dynamic Events

Day/Night Cycles

Seasonal Themes

Campus Festivals

---

END OF DOCUMENT
