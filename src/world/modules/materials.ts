import * as THREE from 'three'

// ─────────────────────────────────────────────────────────────
// SHARED MATERIALS (Anime/Toon Style)
// ─────────────────────────────────────────────────────────────

export const brickMat = new THREE.MeshToonMaterial({
  color: '#7B3F2A',       // warm terracotta brick
})

export const stoneTrimMat = new THREE.MeshToonMaterial({
  color: '#C4A882',       // sandstone
})

export const darkWoodMat = new THREE.MeshToonMaterial({
  color: '#3B1F14',       // dark mahogany
})

export const woodPanelingMat = new THREE.MeshToonMaterial({
  color: '#3B1F14',
})

export const glassMat = new THREE.MeshStandardMaterial({
  color: '#C4D8E0',
  roughness: 0.05,
  metalness: 0.1,
  transparent: true,
  opacity: 0.35,
})

export const glassCaseMat = new THREE.MeshStandardMaterial({
  color: '#C8DDE8',
  roughness: 0.05,
  metalness: 0.05,
  transparent: true,
  opacity: 0.25,
})

export const ironMat = new THREE.MeshToonMaterial({
  color: '#1A1A1A',
})

export const roofMat = new THREE.MeshToonMaterial({
  color: '#2C4A3E',       // dark slate green
})

export const signEmissiveMat = new THREE.MeshStandardMaterial({
  color: '#F5E6C8',
  emissive: '#F5E6C8',
  emissiveIntensity: 0.3,
  roughness: 0.6,
})

export const floorMat = new THREE.MeshToonMaterial({
  color: '#4E3829',
})

export const wallMat = new THREE.MeshToonMaterial({
  color: '#F2E4D0',       // warm cream plaster
})

export const brickInnerMat = new THREE.MeshToonMaterial({
  color: '#8A5040',
})

export const ceilingMat = new THREE.MeshToonMaterial({
  color: '#EDE0CC',
})

export const shelfMat = new THREE.MeshToonMaterial({
  color: '#5C3620',
})

export const brassMat = new THREE.MeshToonMaterial({
  color: '#B5A642',
})

export const displayItemMat = new THREE.MeshToonMaterial({
  color: '#8B8680',
})

export const plaqueMat = new THREE.MeshToonMaterial({
  color: '#C4A052',
})

// ─────────────────────────────────────────────────────────────
// MODERN UNIVERSITY BUILDING MATERIALS
// Used by the Hall of Origins (production building)
// ─────────────────────────────────────────────────────────────

/** Light grey exposed concrete — primary exterior/interior walls */
export const concreteMat = new THREE.MeshToonMaterial({
  color: '#B8BCC0',
})

/** Dark charcoal concrete — structural columns & accents */
export const darkConcreteMat = new THREE.MeshToonMaterial({
  color: '#3A3F44',
})

/** Blue-tinted transparent glass — curtain wall façade */
export const curtainWallGlassMat = new THREE.MeshStandardMaterial({
  color: '#8BBDD9',
  roughness: 0.02,
  metalness: 0.15,
  transparent: true,
  opacity: 0.3,
})

/** Dark steel — window frames, mullions, structural details */
export const steelFrameMat = new THREE.MeshToonMaterial({
  color: '#2A2D30',
})

/** Polished terrazzo — lobby floor */
export const terrazzoFloorMat = new THREE.MeshToonMaterial({
  color: '#D4CDC4',
})

/** Dark carpet — exhibition/hallway floor */
export const carpetMat = new THREE.MeshToonMaterial({
  color: '#3C3A38',
})

/** White acoustic ceiling tiles */
export const ceilingTileMat = new THREE.MeshToonMaterial({
  color: '#F0EDE8',
})

/** Warm walnut wood — reception desk, furniture */
export const receptionDeskMat = new THREE.MeshToonMaterial({
  color: '#6B4226',
})

/** University accent color — deep blue for branding elements */
export const accentMat = new THREE.MeshToonMaterial({
  color: '#1A3A5C',
})

/** White wall paint — clean modern interior walls */
export const modernWallMat = new THREE.MeshToonMaterial({
  color: '#E8E4DF',
})

/** Concrete dado — lower wall band */
export const dadoMat = new THREE.MeshToonMaterial({
  color: '#9EA3A8',
})

/** Flat roof material */
export const flatRoofMat = new THREE.MeshToonMaterial({
  color: '#5A6068',
})
