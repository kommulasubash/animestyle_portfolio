import { Suspense } from 'react'
import { CampusGround } from './CampusGround'
import { ModularPath } from '../environment/ModularPath'
import { Courtyard } from '../environment/Courtyard'
import { CampusWalls } from '../environment/CampusWalls'
import { StylizedTree } from '../environment/StylizedTree'
import { CampusSignage } from '../environment/CampusSignage'
import { RockCluster, InstancedBenches, InstancedLampPosts } from '../environment/EnvironmentProps'

export function CampusLayout() {
  return (
    <group>
      {/* 1. Terrain & Colliders */}
      <CampusGround />

      {/* 2. Perimeter Walls */}
      <CampusWalls />

      {/* ════════════════════════════════════════════════════════
          3. WALKABLE PATHS
          Continuous route: Spawn → Gate → Hall of Origins → Courtyard
          ════════════════════════════════════════════════════════ */}

      {/* Spawn (130) → Gate (112) */}
      <ModularPath position={[0, 0.01, 121]} size={[8, 18]} materialType="cobblestone" />

      {/* Gate (112) → Hall entrance plaza (87) */}
      <ModularPath position={[0, 0.01, 99.5]} size={[8, 25]} materialType="cobblestone" />

      {/* Hall entrance approach plaza — widened pad in front of steps */}
      <ModularPath position={[0, 0.01, 84]} size={[16, 6]} materialType="cobblestone" />

      {/* Path splitting to go AROUND the Hall of Origins (East side) */}
      <ModularPath position={[20, 0.01, 84]} size={[24, 6]} materialType="cobblestone" />
      <ModularPath position={[28, 0.01, 54.5]} size={[8, 65]} materialType="cobblestone" />
      <ModularPath position={[14, 0.01, 25]} size={[20, 8]} materialType="cobblestone" />

      {/* Hall of Origins south path (25) → Courtyard edge (15) */}
      <ModularPath position={[0, 0.01, 20]} size={[8, 10]} materialType="cobblestone" />

      {/* Courtyard to AI Lab (West) */}
      <ModularPath position={[-35.5, 0.01, 0]} size={[8, 41]} materialType="concrete" rotationY={Math.PI / 2} />

      {/* Courtyard to Innovation (East) */}
      <ModularPath position={[34.5, 0.01, 0]} size={[8, 39]} materialType="wood" rotationY={Math.PI / 2} />

      {/* Courtyard to Achievement (South) */}
      <ModularPath position={[0, 0.01, -35.5]} size={[8, 41]} materialType="concrete" />

      {/* Achievement to Founder */}
      <ModularPath position={[0, 0.01, -117.5]} size={[8, 25]} materialType="concrete" />

      {/* ════════════════════════════════════════════════════════
          4. CENTRAL COURTYARD (Hub)
          ════════════════════════════════════════════════════════ */}
      <Courtyard position={[0, 0, 0]} />
      
      {/* ════════════════════════════════════════════════════════
          5. STYLIZED VEGETATION
          Trees clustered with landscaping, performance-optimized.
          ════════════════════════════════════════════════════════ */}
      <group>
        {/* ── SPAWN AREA ─────────────────────────────── */}
        <StylizedTree position={[-15, 0, 120]} scale={2.5} variant="pine" />
        <StylizedTree position={[15, 0, 120]} scale={2.5} variant="pine" />
        
        {/* ── MAIN PATH (Spawn → Hall of Origins) ──── */}
        <StylizedTree position={[-18, 0, 100]} scale={2} variant="cherry" />
        <StylizedTree position={[18, 0, 100]} scale={2} variant="cherry" />

        {/* ── HALL OF ORIGINS FLANKING CLUSTERS ─────── */}
        <StylizedTree position={[-28, 0, 55]} scale={2.2} variant="cherry" />
        <StylizedTree position={[-26, 0, 68]} scale={1.5} variant="pine" />
        <StylizedTree position={[36, 0, 55]} scale={2.2} variant="cherry" />
        <StylizedTree position={[34, 0, 68]} scale={1.5} variant="pine" />
        
        {/* ── COURTYARD CHERRY BLOSSOMS ────────────── */}
        <StylizedTree position={[-25, 0, 25]} scale={2} variant="cherry" />
        <StylizedTree position={[25, 0, 25]} scale={2} variant="cherry" />
        <StylizedTree position={[-25, 0, -25]} scale={2} variant="cherry" />
        <StylizedTree position={[25, 0, -25]} scale={2} variant="cherry" />
        
        {/* ── AI LAB PATH (West) ────────────────────── */}
        <StylizedTree position={[-30, 0, 10]} scale={1.8} variant="pine" />
        <StylizedTree position={[-55, 0, 15]} scale={2.2} variant="green" />
        
        {/* ── INNOVATION CENTER PATH (East) ──────────  */}
        <StylizedTree position={[30, 0, 10]} scale={1.8} variant="autumn" />
        <StylizedTree position={[55, 0, 15]} scale={2.2} variant="green" />
        
        {/* ── SOUTH PATH (Courtyard → Achievement) ── */}
        <StylizedTree position={[-15, 0, -40]} scale={1.8} variant="green" />
        <StylizedTree position={[15, 0, -40]} scale={2} variant="pine" />
        
        {/* ── FOUNDER AREA ──────────────────────────── */}
        <StylizedTree position={[-20, 0, -130]} scale={2} variant="pine" />
        <StylizedTree position={[20, 0, -130]} scale={2} variant="pine" />
      </group>

      {/* ════════════════════════════════════════════════════════
          6. ROCK CLUSTERS (reduced for performance)
          ════════════════════════════════════════════════════════ */}
      <group>
        {/* Hall of Origins landscaping beds */}
        <RockCluster position={[-26, 0, 50]} scale={1.2} count={3} />
        <RockCluster position={[36, 0, 50]} scale={1.2} count={3} />

        {/* Key landscape accents */}
        <RockCluster position={[-40, 0, -10]} scale={1} count={3} />
        <RockCluster position={[40, 0, -10]} scale={1.3} count={4} />
        <RockCluster position={[0, 0, -100]} scale={1.5} count={5} />
        <RockCluster position={[-80, 0, 30]} scale={1.2} count={4} />
        <RockCluster position={[80, 0, 30]} scale={1.2} count={4} />
      </group>

      {/* ════════════════════════════════════════════════════════
          7. BENCHES — always beside paths, never on circulation
          Offset ±6m from path centerline (path is 8m wide = ±4m edges)
          ════════════════════════════════════════════════════════ */}
      <InstancedBenches
        benches={[
          { position: [-7, 0, 95], rotationY: Math.PI / 2 },
          { position: [7, 0, 95], rotationY: -Math.PI / 2 },
          { position: [-12, 0, 84], rotationY: Math.PI / 2 },
          { position: [22, 0, 84], rotationY: -Math.PI / 2 },
          { position: [-20, 0, 0], rotationY: 0 },
          { position: [20, 0, 0], rotationY: Math.PI },
          { position: [-7, 0, -35], rotationY: Math.PI / 2 },
          { position: [7, 0, -47], rotationY: -Math.PI / 2 }
        ]}
      />

      {/* ════════════════════════════════════════════════════════
          8. PATH LAMP POSTS
          ════════════════════════════════════════════════════════ */}
      <InstancedLampPosts
        lampPosts={[
          { position: [-6, 0, 110] },
          { position: [6, 0, 110] },
          { position: [-6, 0, 90] },
          { position: [6, 0, 90] },
          { position: [-6, 0, 50] },
          { position: [6, 0, 50] },
          { position: [-8, 0, 84] },
          { position: [8, 0, 84] },
          { position: [-6, 0, 25] },
          { position: [6, 0, 25] },
          { position: [-20, 0, 6] },
          { position: [-40, 0, 6] },
          { position: [20, 0, 6] },
          { position: [40, 0, 6] },
          { position: [-6, 0, -20] },
          { position: [6, 0, -20] },
          { position: [-6, 0, -50] },
          { position: [6, 0, -50] }
        ]}
      />

      {/* 9. Campus Signage */}
      <Suspense fallback={null}>
        <CampusSignage />
      </Suspense>
    </group>
  )
}
