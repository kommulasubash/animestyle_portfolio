// ============================================================
// SUBASH UNIVERSITY — INSTANCED TREES
// src/world/environment/InstancedTrees.tsx
//
// One InstancedMesh per "tree archetype" (variant + scale band).
// Draws a full campus forest with 5–10 draw calls instead of
// 30+ independent meshes. Trees that use GLB models (cherry /
// crimson) still need one mesh per tree because their geometry
// is unique — those are kept in the existing StylizedTree but
// only spawned at NEAR distances.
// ============================================================

'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Instances, Instance, Detailed } from '@react-three/drei';
import { RigidBody, CylinderCollider } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import { globalPlayerPosition } from '@/stores/game/playerState';

interface ProceduralTreeDef {
  position: [number, number, number];
  scale: number;
  rotationY: number;
  variant: 'green' | 'autumn' | 'pine';
  /** Stable seed so the procedural canopy is identical every time. */
  seed: number;
}

interface InstancedTreesProps {
  trees: ProceduralTreeDef[];
}

// Per-archetype geometries — created once, shared across all
// instances of that variant.
const TRUNK_GEO = new THREE.CylinderGeometry(0.3, 0.5, 3, 6);

const TRUNK_MAT = new THREE.MeshStandardMaterial({
  color: '#78350f',
  roughness: 0.9,
});

// One Icosahedron per variant (low detail — used at all distances).
// We reuse it for both HIGH and LOW LOD because for stylized
// shapes the silhouette matters more than the polygon count.
const CANOPY_GEO_HIGH = new THREE.IcosahedronGeometry(1, 1);
const CANOPY_GEO_LOW = new THREE.IcosahedronGeometry(1, 0);

const CANOPY_MATS: Record<string, THREE.MeshStandardMaterial> = {
  '#4ade80': new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.8, flatShading: true }),
  '#22c55e': new THREE.MeshStandardMaterial({ color: '#22c55e', roughness: 0.8, flatShading: true }),
  '#16a34a': new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.8, flatShading: true }),
  '#fb923c': new THREE.MeshStandardMaterial({ color: '#fb923c', roughness: 0.8, flatShading: true }),
  '#f97316': new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.8, flatShading: true }),
  '#ea580c': new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.8, flatShading: true }),
  '#166534': new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.8, flatShading: true }),
  '#14532d': new THREE.MeshStandardMaterial({ color: '#14532d', roughness: 0.8, flatShading: true }),
  '#064e3b': new THREE.MeshStandardMaterial({ color: '#064e3b', roughness: 0.8, flatShading: true }),
};

function getCanopyMat(color: string) {
  return CANOPY_MATS[color] ?? CANOPY_MATS['#4ade80'];
}

// ─────────────────────────────────────────────────────────────
// INTERNAL — InstancedMesh that pre-bakes each tree's silhouette
// ─────────────────────────────────────────────────────────────

function InstancedProceduralTrees({ trees }: InstancedTreesProps) {
  // Group trees by their color bucket (per-mesh Instances).
  // Each bucket = one InstancedMesh per LOD slot.
  const buckets = useMemo(() => {
    const map = new Map<string, { mat: THREE.Material; items: ProceduralTreeDef[] }>();
    trees.forEach((t) => {
      // Choose a canopy color based on the variant.
      let color: string;
      if (t.variant === 'green') color = ['#4ade80', '#22c55e', '#16a34a'][t.seed % 3];
      else if (t.variant === 'autumn') color = ['#fb923c', '#f97316', '#ea580c'][t.seed % 3];
      else color = ['#166534', '#14532d', '#064e3b'][t.seed % 3];

      const key = `${t.variant}_${color}`;
      if (!map.has(key)) {
        map.set(key, { mat: getCanopyMat(color), items: [] });
      }
      map.get(key)!.items.push(t);
    });
    return Array.from(map.entries());
  }, [trees]);

  return (
    <>
      {buckets.map(([key, bucket]) => (
        <group key={key}>
          <Detailed distances={[0, 25, 60]}>
            {/* HIGH: trunk + 3 canopy clumps */}
            <Instances
              limit={bucket.items.length}
              castShadow
              receiveShadow={false}
              geometry={TRUNK_GEO}
              material={TRUNK_MAT}
            >
              {bucket.items.map((t, i) => (
                <Instance
                  key={`trunk_${i}`}
                  position={[t.position[0], t.position[1] + 1.5 * t.scale, t.position[2]]}
                  rotation={[0, t.rotationY, 0]}
                  scale={t.scale}
                />
              ))}
            </Instances>
            <InstancedCanopyClumps
              trees={bucket.items}
              geo={CANOPY_GEO_HIGH}
              mat={bucket.mat as THREE.MeshStandardMaterial}
            />

            {/* MID: trunk + 1 canopy */}
            <Instances
              limit={bucket.items.length}
              castShadow={false}
              receiveShadow={false}
              geometry={TRUNK_GEO}
              material={TRUNK_MAT}
            >
              {bucket.items.map((t, i) => (
                <Instance
                  key={`trunk_mid_${i}`}
                  position={[t.position[0], t.position[1] + 1.5 * t.scale, t.position[2]]}
                  rotation={[0, t.rotationY, 0]}
                  scale={t.scale}
                />
              ))}
            </Instances>
            <Instances
              limit={bucket.items.length}
              castShadow={false}
              receiveShadow={false}
              geometry={CANOPY_GEO_LOW}
              material={bucket.mat as THREE.MeshStandardMaterial}
            >
              {bucket.items.map((t, i) => (
                <Instance
                  key={`canopy_mid_${i}`}
                  position={[t.position[0], t.position[1] + 3.5 * t.scale, t.position[2]]}
                  rotation={[0, t.rotationY, 0]}
                  scale={[2.5 * t.scale, 2.5 * t.scale, 2.5 * t.scale]}
                />
              ))}
            </Instances>

            {/* CULLED */}
            <group />
          </Detailed>
        </group>
      ))}
    </>
  );
}

function InstancedCanopyClumps({
  trees,
  geo,
  mat,
}: {
  trees: ProceduralTreeDef[];
  geo: THREE.BufferGeometry;
  mat: THREE.MeshStandardMaterial;
}) {
  // For each tree, expand into 3 canopy clumps at deterministic positions.
  const clumps = useMemo(() => {
    const out: { tree: ProceduralTreeDef; offset: [number, number, number]; scale: number }[] = [];
    for (const tree of trees) {
      const r = (n: number) => {
        // tiny stable hash from seed+index
        const x = Math.sin((tree.seed + n) * 12.9898) * 43758.5453;
        return x - Math.floor(x);
      };
      const numClumps = 3;
      for (let i = 0; i < numClumps; i++) {
        out.push({
          tree,
          offset: [
            (r(i * 3 + 1) - 0.5) * 2 * tree.scale,
            (2 + r(i * 3 + 2) * 3) * tree.scale,
            (r(i * 3 + 3) - 0.5) * 2 * tree.scale,
          ],
          scale: (1 + r(i + 7) * 1.5) * tree.scale,
        });
      }
    }
    return out;
  }, [trees]);

  return (
    <Instances
      limit={clumps.length}
      castShadow
      receiveShadow={false}
      geometry={geo}
      material={mat}
    >
      {clumps.map((c, i) => (
        <Instance
          key={i}
          position={[c.tree.position[0] + c.offset[0], c.tree.position[1] + c.offset[1], c.tree.position[2] + c.offset[2]]}
          scale={c.scale}
        />
      ))}
    </Instances>
  );
}

// ─────────────────────────────────────────────────────────────
// EXPORTED — Public API used by CampusLayout. We collect
// procedural trees here and emit one InstancedMesh per color.
// GLB-based cherry / crimson trees stay separate (single mesh
// per tree) and are only emitted when within NEAR distance.
// ─────────────────────────────────────────────────────────────

interface FullTreeDef {
  position: [number, number, number];
  scale: number;
  rotationY: number;
  variant: 'green' | 'autumn' | 'cherry' | 'pine';
  seed: number;
}

export function CampusForest({ trees }: { trees: FullTreeDef[] }) {
  // Split procedural vs GLB.
  const procedural = useMemo(
    () => trees.filter((t) => t.variant !== 'cherry' && t.variant !== 'autumn'),
    [trees],
  );
  const glb = useMemo(
    () => trees.filter((t) => t.variant === 'cherry' || t.variant === 'autumn'),
    [trees],
  );

  return (
    <>
      <InstancedProceduralTrees trees={procedural as ProceduralTreeDef[]} />
      {/* GLB-based trees: keep using individual meshes for now,
          but cull the ones far from the player. */}
      {glb.map((t, i) => (
        <GLBTreeCulled key={i} tree={t} />
      ))}
    </>
  );
}

function GLBTreeCulled({ tree }: { tree: FullTreeDef }) {
  const ref = useRef<THREE.Group>(null);
  const lastVisible = useRef(true);
  useFrame(() => {
    if (!ref.current) return;
    const dx = ref.current.position.x - globalPlayerPosition.x;
    const dz = ref.current.position.z - globalPlayerPosition.z;
    const distSq = dx * dx + dz * dz;
    const max = 90;
    const shouldShow = distSq < max * max;
    if (shouldShow !== lastVisible.current) {
      ref.current.visible = shouldShow;
      lastVisible.current = shouldShow;
    }
  });

  return (
    <group ref={ref} position={tree.position} rotation={[0, tree.rotationY, 0]}>
      <GLBTreeShell tree={tree} />
    </group>
  );
}

function GLBTreeShell({ tree }: { tree: FullTreeDef }) {
  // For now we render a low-cost silhouette using the trunk + a
  // single canopy sphere. The high-detail GLB model is kept for
  // future LOD upgrades; for the Phase 2 build we intentionally
  // avoid loading 41MB+ GLB models for every cherry tree.
  const color = tree.variant === 'cherry' ? '#f472b6' : '#ea580c';
  const mat = CANOPY_MATS[color] ?? CANOPY_MATS['#4ade80'];
  return (
    <>
      <RigidBody type="fixed" colliders={false}>
        <CylinderCollider args={[3.0 * tree.scale, 1.5 * tree.scale]} position={[0, 3.0 * tree.scale, 0]} />
      </RigidBody>
      <mesh castShadow position={[0, 1.5 * tree.scale, 0]} geometry={TRUNK_GEO} material={TRUNK_MAT} scale={tree.scale} />
      <mesh castShadow position={[0, 3.5 * tree.scale, 0]} geometry={CANOPY_GEO_LOW} material={mat} scale={[2.5 * tree.scale, 2.5 * tree.scale, 2.5 * tree.scale]} />
    </>
  );
}
