// src/game/npc/npcDefinitions.ts
import { NPCDefinition } from './types';

export const NPC_DEFINITIONS: NPCDefinition[] = [
  {
    id: 'student_01',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [-10, 0, 5],
    spawnRotation: 0,
    walkSpeed: 2.5,
    interactionRadius: 3,
    dialogueId: 'student_greeting',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-10, 0, 5], action: 'idle', duration: 3 },
        { position: [-5, 0, 10], action: 'walk' },
        { position: [0, 0, 10], action: 'sit', duration: 10 },
        { position: [-5, 0, 10], action: 'walk' },
        { position: [-10, 0, 5], action: 'idle', duration: 2 },
      ]
    }
  },
  {
    id: 'faculty_01',
    type: 'faculty',
    modelId: 'npc_faculty_01',
    spawnPosition: [15, 0, -5],
    spawnRotation: Math.PI,
    walkSpeed: 1.5,
    interactionRadius: 4,
    dialogueId: 'faculty_philosophy',
    schedule: {
      loop: true,
      waypoints: [
        { position: [15, 0, -5], action: 'observe', duration: 5 },
        { position: [10, 0, -5], action: 'walk' },
        { position: [10, 0, 0], action: 'study', duration: 8 },
        { position: [15, 0, -5], action: 'walk' },
      ]
    }
  },
  {
    id: 'security_03',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [0, 0, 73],
    spawnRotation: 4.83,
    walkSpeed: 2.0,
    interactionRadius: 3,
    dialogueId: 'security_03_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-7, 0, 54], action: 'study', duration: 3 },
        { position: [-2, 0, 61], action: 'study', duration: 10 },
        { position: [-15, 0, 47], action: 'sit', duration: 13 },
        { position: [-17, 0, 58], action: 'talk', duration: 14 },
        { position: [0, 0, 73], action: 'walk' }
      ]
    }
  },
  {
    id: 'faculty_04',
    type: 'faculty',
    modelId: 'npc_faculty_01',
    spawnPosition: [73, 0, 90],
    spawnRotation: 1.53,
    walkSpeed: 1.9,
    interactionRadius: 3,
    dialogueId: 'faculty_04_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [85, 0, 102], action: 'study', duration: 10 },
        { position: [96, 0, 96], action: 'sit', duration: 6 },
        { position: [100, 0, 77], action: 'sit', duration: 9 },
        { position: [86, 0, 75], action: 'observe', duration: 11 },
        { position: [73, 0, 90], action: 'walk' }
      ]
    }
  },
  {
    id: 'student_05',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [63, 0, -62],
    spawnRotation: 4.92,
    walkSpeed: 2.7,
    interactionRadius: 3,
    dialogueId: 'student_05_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [57, 0, -78], action: 'observe', duration: 3 },
        { position: [46, 0, -82], action: 'talk', duration: 12 },
        { position: [27, 0, -91], action: 'sit', duration: 11 },
        { position: [42, 0, -79], action: 'sit', duration: 12 },
        { position: [63, 0, -62], action: 'walk' }
      ]
    }
  },
  {
    id: 'maintenance_06',
    type: 'maintenance',
    modelId: 'npc_maintenance_01',
    spawnPosition: [-9, 0, 70],
    spawnRotation: 5.95,
    walkSpeed: 2.7,
    interactionRadius: 3,
    dialogueId: 'maintenance_06_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [1, 0, 87], action: 'sit', duration: 13 },
        { position: [3, 0, 70], action: 'walk' },
        { position: [-17, 0, 68], action: 'talk', duration: 8 },
        { position: [-17, 0, 54], action: 'study', duration: 8 },
        { position: [-9, 0, 70], action: 'walk' }
      ]
    }
  },
  {
    id: 'student_07',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [49, 0, 66],
    spawnRotation: 1.07,
    walkSpeed: 2.3,
    interactionRadius: 3,
    dialogueId: 'student_07_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [57, 0, 73], action: 'talk', duration: 9 },
        { position: [75, 0, 82], action: 'walk' },
        { position: [60, 0, 88], action: 'idle', duration: 5 },
        { position: [52, 0, 103], action: 'observe', duration: 14 },
        { position: [49, 0, 66], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_08',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [50, 0, 21],
    spawnRotation: 5.62,
    walkSpeed: 2.1,
    interactionRadius: 3,
    dialogueId: 'visitor_08_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [36, 0, 35], action: 'talk', duration: 8 },
        { position: [42, 0, 21], action: 'observe', duration: 4 },
        { position: [29, 0, 20], action: 'observe', duration: 14 },
        { position: [18, 0, 3], action: 'study', duration: 4 },
        { position: [9, 0, 20], action: 'study', duration: 11 },
        { position: [50, 0, 21], action: 'walk' }
      ]
    }
  },
  {
    id: 'maintenance_09',
    type: 'maintenance',
    modelId: 'npc_maintenance_01',
    spawnPosition: [40, 0, 30],
    spawnRotation: 4.46,
    walkSpeed: 2.9,
    interactionRadius: 3,
    dialogueId: 'maintenance_09_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [46, 0, 23], action: 'study', duration: 3 },
        { position: [32, 0, 31], action: 'idle', duration: 5 },
        { position: [39, 0, 37], action: 'observe', duration: 12 },
        { position: [40, 0, 30], action: 'walk' }
      ]
    }
  },
  {
    id: 'security_10',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [-2, 0, 85],
    spawnRotation: 1.10,
    walkSpeed: 2.7,
    interactionRadius: 3,
    dialogueId: 'security_10_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-16, 0, 83], action: 'sit', duration: 9 },
        { position: [-35, 0, 81], action: 'idle', duration: 7 },
        { position: [-50, 0, 82], action: 'sit', duration: 11 },
        { position: [-2, 0, 85], action: 'walk' }
      ]
    }
  },
  {
    id: 'researcher_11',
    type: 'researcher',
    modelId: 'npc_researcher_01',
    spawnPosition: [-6, 0, 90],
    spawnRotation: 0.49,
    walkSpeed: 2.9,
    interactionRadius: 3,
    dialogueId: 'researcher_11_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-4, 0, 107], action: 'idle', duration: 6 },
        { position: [-2, 0, 104], action: 'study', duration: 13 },
        { position: [4, 0, 89], action: 'idle', duration: 14 },
        { position: [0, 0, 92], action: 'idle', duration: 4 },
        { position: [-5, 0, 96], action: 'idle', duration: 3 },
        { position: [-6, 0, 90], action: 'walk' }
      ]
    }
  },
  {
    id: 'security_12',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [-38, 0, 55],
    spawnRotation: 0.22,
    walkSpeed: 3.3,
    interactionRadius: 3,
    dialogueId: 'security_12_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-45, 0, 47], action: 'walk' },
        { position: [-32, 0, 56], action: 'study', duration: 6 },
        { position: [-52, 0, 43], action: 'walk' },
        { position: [-64, 0, 35], action: 'study', duration: 6 },
        { position: [-53, 0, 44], action: 'sit', duration: 10 },
        { position: [-38, 0, 55], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_13',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [-33, 0, 94],
    spawnRotation: 3.93,
    walkSpeed: 3.1,
    interactionRadius: 3,
    dialogueId: 'visitor_13_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-24, 0, 110], action: 'talk', duration: 3 },
        { position: [-12, 0, 95], action: 'study', duration: 5 },
        { position: [-31, 0, 78], action: 'study', duration: 11 },
        { position: [-21, 0, 61], action: 'walk' },
        { position: [-33, 0, 94], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_14',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [11, 0, 43],
    spawnRotation: 4.12,
    walkSpeed: 1.6,
    interactionRadius: 3,
    dialogueId: 'visitor_14_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-8, 0, 37], action: 'observe', duration: 11 },
        { position: [-28, 0, 52], action: 'idle', duration: 11 },
        { position: [-38, 0, 68], action: 'talk', duration: 3 },
        { position: [-57, 0, 82], action: 'sit', duration: 8 },
        { position: [11, 0, 43], action: 'walk' }
      ]
    }
  },
  {
    id: 'security_15',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [39, 0, 17],
    spawnRotation: 0.10,
    walkSpeed: 2.3,
    interactionRadius: 3,
    dialogueId: 'security_15_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [20, 0, 15], action: 'sit', duration: 5 },
        { position: [5, 0, 15], action: 'observe', duration: 10 },
        { position: [21, 0, 18], action: 'idle', duration: 7 },
        { position: [24, 0, 0], action: 'idle', duration: 3 },
        { position: [39, 0, 17], action: 'walk' }
      ]
    }
  },
  {
    id: 'student_16',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [8, 0, -21],
    spawnRotation: 1.62,
    walkSpeed: 2.9,
    interactionRadius: 3,
    dialogueId: 'student_16_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [13, 0, -38], action: 'idle', duration: 4 },
        { position: [5, 0, -40], action: 'idle', duration: 4 },
        { position: [24, 0, -27], action: 'idle', duration: 10 },
        { position: [8, 0, -21], action: 'walk' }
      ]
    }
  },
  {
    id: 'faculty_17',
    type: 'faculty',
    modelId: 'npc_faculty_01',
    spawnPosition: [27, 0, 17],
    spawnRotation: 3.10,
    walkSpeed: 2.0,
    interactionRadius: 3,
    dialogueId: 'faculty_17_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [39, 0, 14], action: 'talk', duration: 9 },
        { position: [38, 0, 31], action: 'observe', duration: 14 },
        { position: [55, 0, 19], action: 'walk' },
        { position: [59, 0, 26], action: 'observe', duration: 8 },
        { position: [42, 0, 14], action: 'observe', duration: 3 },
        { position: [27, 0, 17], action: 'walk' }
      ]
    }
  },
  {
    id: 'security_18',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [-66, 0, 116],
    spawnRotation: 5.22,
    walkSpeed: 2.9,
    interactionRadius: 3,
    dialogueId: 'security_18_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-68, 0, 114], action: 'walk' },
        { position: [-57, 0, 112], action: 'sit', duration: 3 },
        { position: [-51, 0, 100], action: 'talk', duration: 10 },
        { position: [-62, 0, 103], action: 'study', duration: 7 },
        { position: [-48, 0, 87], action: 'walk' },
        { position: [-66, 0, 116], action: 'walk' }
      ]
    }
  },
  {
    id: 'security_19',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [26, 0, 44],
    spawnRotation: 5.02,
    walkSpeed: 1.9,
    interactionRadius: 3,
    dialogueId: 'security_19_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [31, 0, 61], action: 'idle', duration: 11 },
        { position: [45, 0, 54], action: 'idle', duration: 12 },
        { position: [61, 0, 54], action: 'study', duration: 11 },
        { position: [63, 0, 71], action: 'idle', duration: 14 },
        { position: [26, 0, 44], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_20',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [-69, 0, -73],
    spawnRotation: 3.93,
    walkSpeed: 3.4,
    interactionRadius: 3,
    dialogueId: 'visitor_20_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-58, 0, -93], action: 'talk', duration: 14 },
        { position: [-45, 0, -84], action: 'study', duration: 6 },
        { position: [-27, 0, -75], action: 'walk' },
        { position: [-69, 0, -73], action: 'walk' }
      ]
    }
  },
  {
    id: 'maintenance_21',
    type: 'maintenance',
    modelId: 'npc_maintenance_01',
    spawnPosition: [9, 0, 73],
    spawnRotation: 1.44,
    walkSpeed: 3.1,
    interactionRadius: 3,
    dialogueId: 'maintenance_21_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [24, 0, 86], action: 'sit', duration: 9 },
        { position: [16, 0, 97], action: 'idle', duration: 9 },
        { position: [32, 0, 114], action: 'talk', duration: 3 },
        { position: [9, 0, 73], action: 'walk' }
      ]
    }
  },
  {
    id: 'student_22',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [10, 0, -37],
    spawnRotation: 5.74,
    walkSpeed: 2.2,
    interactionRadius: 3,
    dialogueId: 'student_22_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [9, 0, -23], action: 'walk' },
        { position: [-1, 0, -25], action: 'talk', duration: 5 },
        { position: [-21, 0, -22], action: 'study', duration: 9 },
        { position: [10, 0, -37], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_23',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [-69, 0, -76],
    spawnRotation: 4.02,
    walkSpeed: 1.6,
    interactionRadius: 3,
    dialogueId: 'visitor_23_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-76, 0, -80], action: 'talk', duration: 12 },
        { position: [-75, 0, -69], action: 'study', duration: 9 },
        { position: [-59, 0, -61], action: 'observe', duration: 5 },
        { position: [-74, 0, -79], action: 'walk' },
        { position: [-69, 0, -76], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_24',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [28, 0, 109],
    spawnRotation: 3.08,
    walkSpeed: 2.4,
    interactionRadius: 3,
    dialogueId: 'visitor_24_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [39, 0, 93], action: 'talk', duration: 10 },
        { position: [31, 0, 74], action: 'idle', duration: 5 },
        { position: [32, 0, 61], action: 'walk' },
        { position: [20, 0, 60], action: 'sit', duration: 8 },
        { position: [28, 0, 109], action: 'walk' }
      ]
    }
  },
  {
    id: 'student_25',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [-25, 0, 0],
    spawnRotation: 2.07,
    walkSpeed: 2.3,
    interactionRadius: 3,
    dialogueId: 'student_25_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-21, 0, -10], action: 'study', duration: 9 },
        { position: [-20, 0, 2], action: 'observe', duration: 14 },
        { position: [-2, 0, 13], action: 'idle', duration: 4 },
        { position: [-25, 0, 0], action: 'walk' }
      ]
    }
  },
  {
    id: 'faculty_26',
    type: 'faculty',
    modelId: 'npc_faculty_01',
    spawnPosition: [-20, 0, 56],
    spawnRotation: 0.41,
    walkSpeed: 2.6,
    interactionRadius: 3,
    dialogueId: 'faculty_26_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-28, 0, 49], action: 'study', duration: 5 },
        { position: [-47, 0, 47], action: 'walk' },
        { position: [-41, 0, 55], action: 'sit', duration: 8 },
        { position: [-27, 0, 74], action: 'observe', duration: 3 },
        { position: [-20, 0, 56], action: 'walk' }
      ]
    }
  },
  {
    id: 'visitor_27',
    type: 'visitor',
    modelId: 'npc_visitor_01',
    spawnPosition: [-15, 0, -31],
    spawnRotation: 0.56,
    walkSpeed: 1.8,
    interactionRadius: 3,
    dialogueId: 'visitor_27_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-4, 0, -46], action: 'study', duration: 5 },
        { position: [-5, 0, -60], action: 'study', duration: 14 },
        { position: [0, 0, -58], action: 'idle', duration: 3 },
        { position: [3, 0, -39], action: 'sit', duration: 10 },
        { position: [-15, 0, -31], action: 'walk' }
      ]
    }
  },
  {
    id: 'student_28',
    type: 'student',
    modelId: 'npc_student_01',
    spawnPosition: [-52, 0, 7],
    spawnRotation: 6.17,
    walkSpeed: 2.2,
    interactionRadius: 3,
    dialogueId: 'student_28_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-46, 0, 20], action: 'sit', duration: 5 },
        { position: [-41, 0, 1], action: 'study', duration: 13 },
        { position: [-23, 0, 5], action: 'observe', duration: 12 },
        { position: [-52, 0, 7], action: 'walk' }
      ]
    }
  },
  {
    id: 'security_29',
    type: 'security',
    modelId: 'npc_security_01',
    spawnPosition: [-68, 0, -19],
    spawnRotation: 2.90,
    walkSpeed: 2.4,
    interactionRadius: 3,
    dialogueId: 'security_29_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-88, 0, -33], action: 'study', duration: 14 },
        { position: [-93, 0, -17], action: 'observe', duration: 9 },
        { position: [-100, 0, -8], action: 'walk' },
        { position: [-98, 0, 5], action: 'talk', duration: 4 },
        { position: [-82, 0, -9], action: 'study', duration: 9 },
        { position: [-68, 0, -19], action: 'walk' }
      ]
    }
  },
  {
    id: 'researcher_30',
    type: 'researcher',
    modelId: 'npc_researcher_01',
    spawnPosition: [-78, 0, -44],
    spawnRotation: 3.93,
    walkSpeed: 2.6,
    interactionRadius: 3,
    dialogueId: 'researcher_30_dialogue',
    schedule: {
      loop: true,
      waypoints: [
        { position: [-96, 0, -45], action: 'sit', duration: 7 },
        { position: [-100, 0, -39], action: 'study', duration: 3 },
        { position: [-81, 0, -35], action: 'walk' },
        { position: [-78, 0, -44], action: 'walk' }
      ]
    }
  }
];
