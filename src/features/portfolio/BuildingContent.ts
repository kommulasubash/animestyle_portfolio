// src/portfolio/BuildingContent.ts

import { PanelType } from './data/PortfolioData';

export interface BuildingConfig {
  id: string;
  name: string;
  panelType: PanelType;
  interactionPrompt?: string;
}

export const BUILDING_CONFIGS: Record<string, BuildingConfig> = {
  'hall-of-origins': {
    id: 'hall-of-origins',
    name: 'Hall of Origins',
    panelType: 'ABOUT',
    interactionPrompt: 'Read Biography'
  },
  'ai-research-lab': {
    id: 'ai-research-lab',
    name: 'AI Research Laboratory',
    panelType: 'SKILLS',
    interactionPrompt: 'View Skills'
  },
  'innovation-center': {
    id: 'innovation-center',
    name: 'Innovation Center',
    panelType: 'PROJECTS',
    interactionPrompt: 'Explore Projects'
  },
  'achievement-center': {
    id: 'achievement-center',
    name: 'Achievement Center',
    panelType: 'ACHIEVEMENTS',
    interactionPrompt: 'View Milestones'
  },
  'founder-institute': {
    id: 'founder-institute',
    name: 'Founder Institute',
    panelType: 'VISION',
    interactionPrompt: 'Discover Vision'
  }
};
