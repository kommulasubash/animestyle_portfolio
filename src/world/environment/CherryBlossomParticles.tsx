'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { qualityManager } from '@/game/performance/QualityManager'

interface CherryBlossomProps {
  position?: [number, number, number]
  count?: number
  radius?: number
}

// Shared petal geometry and material — created once
const petalGeo = new THREE.PlaneGeometry(0.15, 0.15)
const petalMat = new THREE.MeshBasicMaterial({
  color: '#f9a8d4',
  transparent: true,
  opacity: 0.8,
  side: THREE.DoubleSide,
  depthWrite: false,
})

export function CherryBlossomParticles({
  position = [0, 8, 0],
  count = 60,
  radius = 30,
}: CherryBlossomProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const visibleRef = useRef(true)
  const lastUpdate = useRef(0)

  // Pre-generate random parameters for each petal
  const petals = useMemo(() => {
    return Array.from({ length: count }, () => ({
      // Starting position within a cylinder
      x: (Math.random() - 0.5) * radius * 2,
      y: Math.random() * 10,
      z: (Math.random() - 0.5) * radius * 2,
      // Movement characteristics
      fallSpeed: 0.3 + Math.random() * 0.5,
      driftX: (Math.random() - 0.5) * 0.8,
      driftZ: (Math.random() - 0.5) * 0.8,
      wobbleSpeed: 1 + Math.random() * 3,
      wobbleAmp: 0.5 + Math.random() * 1.5,
      rotSpeed: (Math.random() - 0.5) * 4,
      // Color variation
      colorShift: Math.random(),
    }))
  }, [count, radius])

  // Pre-allocate matrix and color for per-frame updates
  const _matrix = useMemo(() => new THREE.Matrix4(), [])
  const _position = useMemo(() => new THREE.Vector3(), [])
  const _rotation = useMemo(() => new THREE.Euler(), [])
  const _quaternion = useMemo(() => new THREE.Quaternion(), [])
  const _scale = useMemo(() => new THREE.Vector3(1, 1, 1), [])
  const _color = useMemo(() => new THREE.Color(), [])

  // React to quality changes: show/hide based on budget.
  useEffect(() => {
    const unsub = qualityManager.subscribe((budget) => {
      visibleRef.current = budget.enableAmbientParticles;
      if (meshRef.current) {
        meshRef.current.visible = visibleRef.current;
        // For 'MINIMAL' we cut count to 25% of original.
        // For 'REDUCED' we keep full count but update at 10Hz.
        // For 'FULL' we update every frame.
      }
    });
    return unsub;
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    if (!visibleRef.current) return;

    const budget = qualityManager.getBudget();
    const now = state.clock.elapsedTime;

    // Throttle updates by quality level. Position matrices
    // are only rebuilt on the chosen cadence.
    const period =
      budget.particleQuality === 'FULL' ? 0 :
      budget.particleQuality === 'REDUCED' ? 0.1 :
      0.25; // MINIMAL

    if (period > 0 && now - lastUpdate.current < period) return;
    lastUpdate.current = now;

    // 'MINIMAL' renders 25% of the particles. We do this by
    // setting the unused instance scales to zero.
    const activeCount =
      budget.particleQuality === 'MINIMAL' ? Math.max(8, count >> 2) :
      count;

    for (let i = 0; i < count; i++) {
      const p = petals[i];

      // Gentle falling + drifting + wobbling
      let y = p.y - (now * p.fallSpeed) % 12;
      if (y < -2) y += 12; // Reset to top

      const wobble = Math.sin(now * p.wobbleSpeed) * p.wobbleAmp;
      const x = p.x + wobble * p.driftX;
      const z = p.z + Math.cos(now * p.wobbleSpeed * 0.7) * p.driftZ;

      _position.set(x, y, z);
      _rotation.set(
        now * p.rotSpeed * 0.5,
        now * p.rotSpeed,
        Math.sin(now * p.wobbleSpeed) * 0.5,
      );
      _quaternion.setFromEuler(_rotation);
      if (i < activeCount) {
        _matrix.compose(_position, _quaternion, _scale);
      } else {
        // Park unused instances off-screen.
        _matrix.compose(_position.set(0, -1000, 0), _quaternion, _scale);
      }
      meshRef.current.setMatrixAt(i, _matrix);

      // Slight color variation between pink shades
      _color.setHSL(0.93 + p.colorShift * 0.04, 0.7, 0.75 + p.colorShift * 0.1);
      meshRef.current.setColorAt(i, _color);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      <instancedMesh
        ref={meshRef}
        args={[petalGeo, petalMat, count]}
        frustumCulled={false}
      />
    </group>
  )
}
