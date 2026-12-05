import { BuildingConfig } from '@/lib/types'

// Hall of Origins building config
export const hallOfOriginsConfig: BuildingConfig = {
  id: 'hall-of-origins',
  name: 'Hall of Origins',
  type: 'hall-of-origins',
  position: [-30, 0, -15],
  interactions: [
    {
      id: 'ho-timeline',
      type: 'board',
      title: 'Journey Timeline',
      description: 'Explore the personal journey and milestones',
      panelType: 'about',
      position: [-30, 1.5, -13],
    },
    {
      id: 'ho-education',
      type: 'display',
      title: 'Education',
      description: 'Academic background and certifications',
      panelType: 'about',
      position: [-28, 1.5, -15],
    },
    {
      id: 'ho-values',
      type: 'board',
      title: 'Core Values',
      description: 'What drives and motivates',
      panelType: 'about',
      position: [-32, 1.5, -15],
    },
  ],
}

// AI Research Lab config
export const aiLabConfig: BuildingConfig = {
  id: 'ai-lab',
  name: 'AI Research Laboratory',
  type: 'ai-lab',
  position: [30, 0, -20],
  interactions: [],
}

// Innovation Center config
export const innovationCenterConfig: BuildingConfig = {
  id: 'innovation-center',
  name: 'Innovation Center',
  type: 'innovation-center',
  position: [0, 0, -40],
  interactions: [],
}

// Achievement Center config
export const achievementCenterConfig: BuildingConfig = {
  id: 'achievement-center',
  name: 'Achievement Center',
  type: 'achievement-center',
  position: [-30, 0, 20],
  interactions: [],
}

// Founder Institute config
export const founderInstituteConfig: BuildingConfig = {
  id: 'founder-institute',
  name: 'Founder Institute',
  type: 'founder-institute',
  position: [30, 0, 20],
  interactions: [],
}

// All buildings
export const buildingsConfig: BuildingConfig[] = [
  hallOfOriginsConfig,
  aiLabConfig,
  innovationCenterConfig,
  achievementCenterConfig,
  founderInstituteConfig,
]
