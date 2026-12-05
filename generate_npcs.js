const fs = require('fs');
const path = require('path');

const types = ['student', 'faculty', 'researcher', 'visitor', 'security', 'maintenance'];
const actions = ['idle', 'walk', 'sit', 'study', 'talk', 'observe'];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function randInt(min, max) {
  return Math.floor(rand(min, max));
}

function randChoice(arr) {
  return arr[randInt(0, arr.length)];
}

const npcs = [];
let idCounter = 1;

npcs.push("  {\n" +
"    id: 'student_01',\n" +
"    type: 'student',\n" +
"    modelId: 'npc_student_01',\n" +
"    spawnPosition: [-10, 0, 5],\n" +
"    spawnRotation: 0,\n" +
"    walkSpeed: 2.5,\n" +
"    interactionRadius: 3,\n" +
"    dialogueId: 'student_greeting',\n" +
"    schedule: {\n" +
"      loop: true,\n" +
"      waypoints: [\n" +
"        { position: [-10, 0, 5], action: 'idle', duration: 3 },\n" +
"        { position: [-5, 0, 10], action: 'walk' },\n" +
"        { position: [0, 0, 10], action: 'sit', duration: 10 },\n" +
"        { position: [-5, 0, 10], action: 'walk' },\n" +
"        { position: [-10, 0, 5], action: 'idle', duration: 2 },\n" +
"      ]\n" +
"    }\n" +
"  }");
idCounter++;

npcs.push("  {\n" +
"    id: 'faculty_01',\n" +
"    type: 'faculty',\n" +
"    modelId: 'npc_faculty_01',\n" +
"    spawnPosition: [15, 0, -5],\n" +
"    spawnRotation: Math.PI,\n" +
"    walkSpeed: 1.5,\n" +
"    interactionRadius: 4,\n" +
"    dialogueId: 'faculty_philosophy',\n" +
"    schedule: {\n" +
"      loop: true,\n" +
"      waypoints: [\n" +
"        { position: [15, 0, -5], action: 'observe', duration: 5 },\n" +
"        { position: [10, 0, -5], action: 'walk' },\n" +
"        { position: [10, 0, 0], action: 'study', duration: 8 },\n" +
"        { position: [15, 0, -5], action: 'walk' },\n" +
"      ]\n" +
"    }\n" +
"  }");
idCounter++;

// Generate 28 more NPCs to reach 30
for (let i = idCounter; i <= 30; i++) {
  const type = randChoice(types);
  const idStr = i.toString().padStart(2, '0');
  const id = type + '_' + idStr;
  const modelId = 'npc_' + type + '_01'; 
  
  const spawnX = randInt(-80, 80);
  const spawnZ = randInt(-80, 120);
  
  const waypoints = [];
  const numWaypoints = randInt(3, 6);
  let curX = spawnX;
  let curZ = spawnZ;
  
  for (let w = 0; w < numWaypoints; w++) {
    const action = randChoice(actions);
    const duration = action === 'walk' ? undefined : randInt(3, 15);
    
    curX += randInt(-20, 20);
    curZ += randInt(-20, 20);
    curX = Math.max(-100, Math.min(100, curX));
    curZ = Math.max(-100, Math.min(150, curZ));
    
    if (action === 'walk') {
      waypoints.push("{ position: [" + curX + ", 0, " + curZ + "], action: 'walk' }");
    } else {
      waypoints.push("{ position: [" + curX + ", 0, " + curZ + "], action: '" + action + "', duration: " + duration + " }");
    }
  }
  waypoints.push("{ position: [" + spawnX + ", 0, " + spawnZ + "], action: 'walk' }");

  const speed = rand(1.2, 3.5).toFixed(1);
  const rot = rand(0, Math.PI * 2).toFixed(2);
  
  let npcStr = "  {\n";
  npcStr += "    id: '" + id + "',\n";
  npcStr += "    type: '" + type + "',\n";
  npcStr += "    modelId: '" + modelId + "',\n";
  npcStr += "    spawnPosition: [" + spawnX + ", 0, " + spawnZ + "],\n";
  npcStr += "    spawnRotation: " + rot + ",\n";
  npcStr += "    walkSpeed: " + speed + ",\n";
  npcStr += "    interactionRadius: 3,\n";
  npcStr += "    dialogueId: '" + id + "_dialogue',\n";
  npcStr += "    schedule: {\n";
  npcStr += "      loop: true,\n";
  npcStr += "      waypoints: [\n";
  npcStr += "        " + waypoints.join(",\n        ") + "\n";
  npcStr += "      ]\n";
  npcStr += "    }\n";
  npcStr += "  }";
  
  npcs.push(npcStr);
}

let fileContent = "// src/game/npc/npcDefinitions.ts\n";
fileContent += "import { NPCDefinition } from './types';\n\n";
fileContent += "export const NPC_DEFINITIONS: NPCDefinition[] = [\n";
fileContent += npcs.join(",\n") + "\n";
fileContent += "];\n";

fs.writeFileSync(path.join(__dirname, 'src/game/npc/npcDefinitions.ts'), fileContent, 'utf-8');
console.log('Successfully generated 30 NPCs.');
