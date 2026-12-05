import { ABOUT_DATA } from './data/about';
import { SKILLS_DATA } from './data/skills';
import { PROJECTS_DATA } from './data/projects';
import { ACHIEVEMENTS_DATA } from './data/achievements';
import { VISION_DATA } from './data/vision';
import type { ContentItem } from './types';

const CONTENT_REGISTRY: Record<string, ContentItem> = {
  // About / Timeline
  timeline:      { type: 'timeline', data: ABOUT_DATA },
  welcome:       { type: 'timeline', data: ABOUT_DATA.slice(0, 1) },

  // Skills
  skills_all:    { type: 'skills', data: SKILLS_DATA },

  // Projects (dynamically add all projects by ID)
  ...Object.fromEntries(
    PROJECTS_DATA.map(p => [p.id, { type: 'project', data: p }])
  ),

  // Achievements
  achievements:  { type: 'achievements', data: ACHIEVEMENTS_DATA },

  // Vision
  vision:        { type: 'vision', data: VISION_DATA },
};

/**
 * Retrieves typed portfolio content by ID.
 * This hook is fully decoupled from Three.js and Zustand.
 */
export function usePortfolioContent(contentId: string): ContentItem | null {
  return CONTENT_REGISTRY[contentId] ?? null;
}
