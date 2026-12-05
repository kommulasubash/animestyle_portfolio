export type PanelType = 
  | 'about'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'vision'
  | 'settings'
  | 'timeline'
  | 'education'

export type PanelData = 
  | AboutData 
  | Skill[] 
  | Project[] 
  | Achievement[] 
  | VisionData 
  | Record<string, unknown>

// Building types
export type BuildingType =
  | 'gate'
  | 'courtyard'
  | 'hall-of-origins'
  | 'ai-lab'
  | 'innovation-center'
  | 'achievement-center'
  | 'founder-institute'

// Interaction types
export type InteractionType = 
  | 'board'
  | 'terminal'
  | 'booth'
  | 'kiosk'
  | 'display'
  | 'plaque'

// Interactable interface
export interface Interactable {
  id: string
  type: InteractionType
  title: string
  description: string
  panelType: PanelType
  data?: PanelData
  position: [number, number, number]
}

// Building configuration
export interface BuildingConfig {
  id: string
  name: string
  type: BuildingType
  position: [number, number, number]
  rotation?: number
  interactions: Interactable[]
}

// Player state
export interface PlayerState {
  position: {
    x: number
    y: number
    z: number
  }
  rotation: number
  velocity: {
    x: number
    y: number
    z: number
  }
  isMoving: boolean
  isRunning: boolean
}

// Camera state
export interface CameraState {
  mode: 'free' | 'focused' | 'cutscene'
  target: {
    x: number
    y: number
    z: number
  } | null
  offset: {
    x: number
    y: number
    z: number
  }
  fov: number
}

// Portfolio data types
export interface AboutData {
  name: string
  tagline: string
  bio: string
  avatar: string
  timeline: TimelineItem[]
  education: Education[]
  interests: string[]
  values: Value[]
}

export interface TimelineItem {
  year: string
  title: string
  description: string
}

export interface Education {
  institution: string
  degree: string
  year: string
  logo?: string
}

export interface Value {
  title: string
  description: string
  icon: string
}

export interface Skill {
  id: string
  name: string
  category: 'ai' | 'fullstack' | 'cloud' | 'mobile' | 'tools'
  proficiency: number
  projects: number
}

export interface Project {
  id: string
  title: string
  summary: string
  description: string
  technologies: string[]
  category: 'web' | 'ai' | 'mobile' | 'opensource'
  features: Feature[]
  githubUrl?: string
  demoUrl?: string
  images: string[]
  rating?: number
  year: string
}

export interface Feature {
  title: string
  description: string
  icon: string
}

export interface Achievement {
  id: string
  type: 'award' | 'certificate' | 'competition' | 'internship' | 'publication'
  title: string
  organization: string
  date: string
  description: string
  impact: string
  evidenceUrl?: string
  badge?: string
}

export interface VisionData {
  tagline: string
  roadmap: RoadmapItem[]
  upcomingProjects: UpcomingProject[]
  contactCTA: ContactCTA
}

export interface RoadmapItem {
  year: string
  title: string
  description: string
  status: 'completed' | 'current' | 'future'
}

export interface UpcomingProject {
  title: string
  description: string
  link?: string
}

export interface ContactCTA {
  lookingFor: string[]
  emailUrl: string
  resumeUrl: string
}
