import type { BuildingDefinition } from './types';

export const BUILDING_DEFINITIONS: BuildingDefinition[] = [
  {
    id: 'main_entrance',
    displayName: 'Main Entrance',
    position: [0, 0, 110],
    rotation: [0, 0, 0],
    exteriorRadius: 40,
    interiorLoadRadius: 0,        // no interior
    colliderSize: [20, 10, 4],
    contentPanelType: 'about',
    triggerZones: [
      {
        id: 'entrance_sign',
        label: 'Welcome',
        position: [0, 1, 115],
        radius: 10,
        panelType: 'about',
        panelContentId: 'welcome',
      },
    ],
  },
  {
    id: 'hall_of_origins',
    displayName: 'Hall of Origins',
    position: [0, 0, 60],
    rotation: [0, 0, 0],
    exteriorRadius: 60,
    interiorLoadRadius: 35,
    colliderSize: [44, 10, 36],
    contentPanelType: 'about',
    triggerZones: [
      {
        id: 'hoo_story',
        label: 'Read My Story',
        position: [0, 1, 82], // Just outside the entrance steps (North side)
        radius: 8,
        panelType: 'about',
        panelContentId: 'timeline',
      },
    ],
  },
  {
    id: 'ai_research_lab',
    displayName: 'AI Research Lab',
    position: [-80, 0, 0],
    exteriorRadius: 70,
    interiorLoadRadius: 35,
    colliderSize: [50, 12, 45],
    contentPanelType: 'skills',
    triggerZones: [
      {
        id: 'skills_terminal',
        label: 'View Tech Stack',
        position: [-55, 1, 0], // Eastern entrance
        radius: 8,
        panelType: 'skills',
        panelContentId: 'skills_all',
      },
    ],
  },
  {
    id: 'innovation_center',
    displayName: 'Innovation Center',
    position: [80, 0, 0],
    exteriorRadius: 70,
    interiorLoadRadius: 35,
    colliderSize: [55, 8, 40],
    contentPanelType: 'projects',
    triggerZones: [
      {
        id: 'projects_display',
        label: 'View Projects',
        position: [52, 1, 0], // Western entrance
        radius: 8,
        panelType: 'projects',
        panelContentId: 'ai_doc_qa',
      },
      {
        id: 'portfolio_display',
        label: 'View Portfolio Code',
        position: [52, 1, -10], // Near entrance
        radius: 8,
        panelType: 'projects',
        panelContentId: 'portfolio_v1',
      },
    ],
  },
  {
    id: 'achievement_center',
    displayName: 'Achievement Center',
    position: [0, 0, -80],
    exteriorRadius: 60,
    interiorLoadRadius: 30,
    colliderSize: [30, 10, 50],
    contentPanelType: 'achievements',
    triggerZones: [
      {
        id: 'achievements_board',
        label: 'View Achievements',
        position: [0, 1, -55], // Southern entrance
        radius: 8,
        panelType: 'achievements',
        panelContentId: 'achievements',
      },
    ],
  },
  {
    id: 'founder_institute',
    displayName: 'Founder Institute',
    position: [0, 0, -150],
    exteriorRadius: 80,
    interiorLoadRadius: 40,
    colliderSize: [40, 20, 40],
    contentPanelType: 'vision',
    triggerZones: [
      {
        id: 'vision_plaque',
        label: 'View Vision',
        position: [0, 1, -130], // Ground level entrance
        radius: 10,
        panelType: 'vision',
        panelContentId: 'vision',
      },
    ],
  }
];
