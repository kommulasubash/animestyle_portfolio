// ============================================================
// SUBASH UNIVERSITY — HALL OF ORIGINS CONTENT DATA
// src/portfolio/data/hallOfOrigins.ts
//
// Single source of truth for every piece of content shown
// inside the Hall of Origins.
// RULE: Never hardcode strings inside 3D components or JSX.
// ============================================================

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────

export interface TimelineEntry {
  id: string
  year: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  /** 'milestone' | 'education' | 'project' | 'realization' */
  type: 'milestone' | 'education' | 'project' | 'realization'
  /** 0–1 position along the timeline track */
  trackPosition: number
}

export interface EducationEntry {
  id: string
  institution: string
  degree: string
  field: string
  period: string
  grade?: string
  highlights: string[]
}

export interface CareerGoalEntry {
  id: string
  title: string
  description: string
  horizon: 'near' | 'mid' | 'far'
  /** near = 0–1yr, mid = 1–3yr, far = 3–5yr */
  horizonLabel: string
}

export interface AboutData {
  headline: string
  subheadline: string
  philosophy: string
  openingLine: string
  paragraphs: string[]
}

export interface InteractionWallContent {
  id: string
  label: string
  description: string
  /** Which panel this triggers */
  panelTarget: 'about' | 'timeline' | 'education' | 'goals'
  worldPosition: [number, number, number]
  worldRotation: number
}

export interface EasterEggContent {
  id: string
  name: string
  description: string
  interactionText: string
  worldPosition: [number, number, number]
}

export interface LorePlaque {
  id: string
  text: string
  worldPosition: [number, number, number]
  worldRotation?: number
}

// ─────────────────────────────────────────────────────────────
// ABOUT ME
// ─────────────────────────────────────────────────────────────

export const ABOUT_DATA: AboutData = {
  headline: 'Subash Gelli',
  subheadline: 'Full Stack AI Engineer · Systems Architect · Builder',
  philosophy:
    'I believe the best engineers don\'t just write code — they architect systems that think and interfaces that feel alive.',
  openingLine: 'Welcome to where it all started.',
  paragraphs: [
    'I am a final-year Computer Science engineering student at Guru Nanak Institutions Technical Campus (Class of 2026). My journey began the same way most great ones do — with a screen, an insatiable curiosity, and a question that refused to stay unanswered.',
    'I build at the intersection of AI, Full Stack development, and product strategy. I\'ve shipped production web applications, explored intraday trading automation, engineered 3D portfolio systems, and led client projects. For me, AI tools are a velocity multiplier—a way to build bolder and faster without compromising depth.',
    'My philosophy is simple: spec deeply, build fast, polish relentlessly. Every structure in this campus began as a problem I found fascinating and refused to leave unsolved.',
  ],
}

// ─────────────────────────────────────────────────────────────
// TIMELINE
// ─────────────────────────────────────────────────────────────

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'tl_01',
    year: '2019',
    title: 'The First Print Statement',
    subtitle: 'Hello, World.',
    description:
      'Ran my first Python script. A single line of code. A print statement. Watched it execute and immediately knew I had found something I would never stop doing.',
    tags: ['Python', 'Beginning', 'Curiosity'],
    type: 'realization',
    trackPosition: 0,
  },
  {
    id: 'tl_02',
    year: '2022',
    title: 'B.Tech CSE Begins',
    subtitle: 'Guru Nanak Institutions Technical Campus',
    description:
      'Enrolled in Computer Science Engineering. Dove deep into data structures, algorithms, compiler design, and blockchain — building the foundational vocabulary needed to architect complex software systems.',
    tags: ['GNITC', 'Hyderabad', 'CSE', 'Foundation'],
    type: 'education',
    trackPosition: 0.2,
  },
  {
    id: 'tl_03',
    year: '2023',
    title: 'First Freelance Projects',
    subtitle: 'No-Code Automation & Web Development',
    description:
      'Mastered Zapier, HubSpot CRM, and web fundamentals. Learned the critical difference between what clients ask for and what they actually need. Built and delivered my first real-world products.',
    tags: ['Freelance', 'Automation', 'Client Work'],
    type: 'milestone',
    trackPosition: 0.4,
  },
  {
    id: 'tl_04',
    year: '2024',
    title: 'AI Tools as Core Stack',
    subtitle: 'Claude · ChatGPT · GitHub Copilot',
    description:
      'Adopted AI coding agents as core development accelerators. Shipped Tatva Lifestyle (luxury Next.js site), MindLog (Flutter journaling app), and multiple client projects — multiplying my development velocity by 10×.',
    tags: ['AI-Augmented Dev', 'Next.js', 'Flutter'],
    type: 'milestone',
    trackPosition: 0.6,
  },
  {
    id: 'tl_05',
    year: '2025',
    title: 'Subash University',
    subtitle: 'The Portfolio That Proves the Point',
    description:
      'Architected an interactive 3D campus using Next.js 15, React Three Fiber, TypeScript, Zustand, and Rapier physics. Authored comprehensive specification bibles before writing a single line of code.',
    tags: ['R3F', 'TypeScript', 'Game Systems', 'Architecture'],
    type: 'project',
    trackPosition: 0.8,
  },
  {
    id: 'tl_06',
    year: '2026',
    title: 'Full Stack AI Engineer',
    subtitle: 'Campus Hire · Industry Ready',
    description:
      'Graduating with a B.Tech in CSE. Ready to bring high-velocity engineering, systems thinking, and an AI-augmented approach to top-tier production teams.',
    tags: ['AI Engineer', 'Full Stack', 'Graduating'],
    type: 'milestone',
    trackPosition: 1,
  },
]

// ─────────────────────────────────────────────────────────────
// EDUCATION
// ─────────────────────────────────────────────────────────────

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'edu_01',
    institution: 'Guru Nanak Institutions Technical Campus',
    degree: 'Bachelor of Technology',
    field: 'Computer Science & Engineering',
    period: '2022 – 2026',
    grade: 'Expected First Class',
    highlights: [
      'Compiler Design: Built custom lexical analysers and parse trees.',
      'Blockchain Technology: Studied consensus mechanisms and distributed ledgers.',
      'Data Structures & Algorithms: Strong competitive programming foundation.',
      'Major Project: Malaria Detection system utilizing Deep Learning (CNN, ResNet).',
      'Leadership: Mentored and led a 4-person engineering team for final year capstone.',
    ],
  },
  {
    id: 'edu_02',
    institution: 'Self-Directed Mastery',
    degree: 'Continuous Education',
    field: 'AI Engineering · Full Stack · Product',
    period: '2023 – Present',
    highlights: [
      '3D Web Engineering: React Three Fiber & Three.js ecosystem.',
      'AI Systems: LLM integrations, RAG pipelines, and vector databases.',
      'Modern Web: Next.js 15 App Router, strict TypeScript, Tailwind CSS.',
      'Financial Systems: Intraday trading & NSE/Nifty 50 market dynamics.',
      'Digital Marketing: Content creation & strategy for Gen Z audiences.',
    ],
  },
]

// ─────────────────────────────────────────────────────────────
// CAREER GOALS
// ─────────────────────────────────────────────────────────────

export const CAREER_GOALS: CareerGoalEntry[] = [
  {
    id: 'goal_01',
    title: 'Ship Production AI Systems',
    description:
      'Join an elite engineering team building real LLM-powered products. Take ownership of the full stack — from model integration and vector stores to the fluid React interfaces users interact with daily.',
    horizon: 'near',
    horizonLabel: '0 – 1 Year',
  },
  {
    id: 'goal_02',
    title: 'Lead an Engineering Pod',
    description:
      'Transition from high-velocity individual contributor to technical lead. Architect systems that scale elegantly, mentor junior engineers, and set the unyielding standards for a specialized pod.',
    horizon: 'mid',
    horizonLabel: '1 – 3 Years',
  },
  {
    id: 'goal_03',
    title: 'Build a Product from Zero',
    description:
      'Launch a definitive SaaS product that solves a real, painful problem for a massive market. Everything I have built so far has been training for this moment. Subash University is merely prototype #1.',
    horizon: 'far',
    horizonLabel: '3 – 5 Years',
  },
]

// ─────────────────────────────────────────────────────────────
// INTERACTION WALL DISPLAYS
// Repositioned for the new modern interior layout:
//   Lobby (south) → Hallway → Exhibition (north)
// ─────────────────────────────────────────────────────────────

export const INTERACTION_DISPLAYS: InteractionWallContent[] = [
  {
    id: 'display_about',
    label: 'About Me',
    description: 'Learn the story behind the campus and its creator.',
    panelTarget: 'about',
    worldPosition: [-14, 1.5, 70],     // North-west wall — About Me area
    worldRotation: Math.PI * 0.5,
  },
  {
    id: 'display_timeline',
    label: 'Journey Timeline',
    description: 'Trace the path from the first "Hello World" to today.',
    panelTarget: 'timeline',
    worldPosition: [-18, 1.5, 58],     // West wall — Timeline wall
    worldRotation: Math.PI * 0.5,
  },
  {
    id: 'display_education',
    label: 'Education',
    description: 'Explore the academic and self-taught foundations of knowledge.',
    panelTarget: 'education',
    worldPosition: [14, 1.5, 70],      // North-east — Education kiosk
    worldRotation: -Math.PI * 0.5,
  },
  {
    id: 'display_goals',
    label: 'Career Vision',
    description: 'See where the horizon points for the next 5 years.',
    panelTarget: 'goals',
    worldPosition: [0, 1.5, 74],       // North wall center — Career Goals
    worldRotation: Math.PI,
  },
]

// ─────────────────────────────────────────────────────────────
// LORE PLAQUES & EASTER EGGS
// ─────────────────────────────────────────────────────────────

export const LORE_PLAQUES: LorePlaque[] = [
  {
    id: 'plaque_01',
    text: '"The best time to start was yesterday. The second best time is now." — A.P.J. Abdul Kalam',
    worldPosition: [-18, 1.2, 64],     // West wall, lobby transition
  },
  {
    id: 'plaque_02',
    text: 'Subash University • Est. 2022 • Built on Curiosity • Fueled by Coffee',
    worldPosition: [18, 1.2, 64],      // East wall, lobby transition
  },
  {
    id: 'plaque_03',
    text: 'Legacy Knowledge Archive — Please do not tap on the glass.',
    worldPosition: [14, 1.2, 55],      // East wall near display cases
    worldRotation: -Math.PI * 0.5,
  }
]

export const EASTER_EGGS: EasterEggContent[] = [
  {
    id: 'egg_first_script',
    name: 'The First Python Script',
    description: 'A weathered floppy disk containing a simple print statement.',
    interactionText: 'print("Hello, World!") ... The spark that started the fire.',
    worldPosition: [-6, 0.8, 50],      // Lobby area, near reception
  },
  {
    id: 'egg_first_server',
    name: 'The First Server',
    description: 'An old, noisy PC tower repurposed as a doorstop.',
    interactionText: '*Humming loudly* ... Still serving, just in a different way.',
    worldPosition: [-2, 0.2, 46],      // Near entrance
  },
  {
    id: 'egg_vintage_console',
    name: 'Vintage Game Console',
    description: 'Hooked up to a small CRT monitor in the lounge area.',
    interactionText: 'High Score: 9999 ... Some foundations are built on play.',
    worldPosition: [14, 1.0, 68],      // East wing, exhibition area
  }
]

// ─────────────────────────────────────────────────────────────
// BUILDING METADATA
// Updated for the modern university building proportions
// ─────────────────────────────────────────────────────────────

export const HALL_OF_ORIGINS_META = {
  id: 'hall_of_origins',
  name: 'Hall of Origins',
  subtitle: 'Where the journey began.',
  description:
    'A modern university building preserving the foundations of a developer\'s story — from the first print statement to graduating as a Full Stack AI Engineer.',
  worldCenter: [0, 0, 60] as [number, number, number],
  entrancePosition: [0, 0, 42] as [number, number, number],
  exitPosition: [0, 0, 78] as [number, number, number],
  cameraFocusOnEnter: [0, 2, 60] as [number, number, number],
  dimensions: { width: 44, depth: 36, height: 10 },
  ambientAudioSrc: '/audio/hall_ambient.mp3',
  zoneColor: '#2C3E50',   // Modern dark slate blue
}
