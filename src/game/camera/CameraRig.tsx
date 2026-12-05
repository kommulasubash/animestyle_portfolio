// src/game/camera/CameraRig.tsx
'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useRapier } from '@react-three/rapier';
import { useWorldState } from '@/stores/world/useWorldState';
import { globalPlayerPosition } from '@/stores/game/playerState';
import * as THREE from 'three';
import { useOrbitInput } from './useOrbitInput';

interface CameraConfig {
  lookAtOffset: THREE.Vector3;
  smoothness: number;
  minZoom: number;
  maxZoom: number;
  maxPitchUp: number;
  maxPitchDown: number;
  collisionPadding: number;
}

const DEFAULT_CONFIG: CameraConfig = {
  lookAtOffset: new THREE.Vector3(0, 1.4, 0), // Head/neck framing to push player to lower-middle screen
  smoothness: 0.1,
  minZoom: 4.5, // Keep a full-body third-person view
  maxZoom: 10,
  maxPitchUp: 65 * (Math.PI / 180), // 65 deg
  maxPitchDown: -25 * (Math.PI / 180), // -25 deg
  collisionPadding: 0.5,
};

const PLAYER_COLLIDER_RADIUS = 0.35;
const idealPivotPos = new THREE.Vector3();
const pivotWorldPos = new THREE.Vector3();
const desiredCamWorldPos = new THREE.Vector3();
const rayDir = new THREE.Vector3();
const rayOrigin = new THREE.Vector3();
const finalCamPos = new THREE.Vector3();
const finalCamQuat = new THREE.Quaternion();
const focusCamPos = new THREE.Vector3();
const targetLookAt = new THREE.Vector3();
const focusUp = new THREE.Vector3(0, 1, 0);
const lookMatrix = new THREE.Matrix4();
const targetQuat = new THREE.Quaternion();
const dir = new THREE.Vector3();

export function CameraRig({ config = {} }: { config?: Partial<CameraConfig> }) {
  const cfg = { ...DEFAULT_CONFIG, ...config };
  const { camera } = useThree();
  const { rapier, world } = useRapier();
  const cameraMode = useWorldState(s => s.cameraMode);
  const focusTarget = useWorldState(s => s.focusTarget);
  
  const inputDelta = useOrbitInput();

  // Create hierarchy: Pivot -> SpringArm -> Target
  const { pivot, springArm, cameraTarget } = useMemo(() => {
    const p = new THREE.Object3D();
    const s = new THREE.Object3D();
    const t = new THREE.Object3D();
    p.add(s);
    s.add(t);
    return { pivot: p, springArm: s, cameraTarget: t };
  }, []);

  const zoomRef = useRef(6.5);

  // Initialization
  useEffect(() => {
    pivot.position.set(globalPlayerPosition.x, globalPlayerPosition.y + cfg.lookAtOffset.y, globalPlayerPosition.z);
    // Camera sits behind the player (+Z at the spawn), looking back through
    // the character toward campus. The negative pitch raises it above the
    // visual root and frames the full body rather than the spawn marker.
    pivot.rotation.y = 0;
    springArm.rotation.x = -0.2;
    cameraTarget.position.z = zoomRef.current;
  }, []);

  useFrame((_, delta) => {
    idealPivotPos.copy(globalPlayerPosition).add(cfg.lookAtOffset);

    if (cameraMode === 'exploration') {
      // 1. Update Zoom
      zoomRef.current += inputDelta.current.zoom;
      zoomRef.current = THREE.MathUtils.clamp(zoomRef.current, cfg.minZoom, cfg.maxZoom);

      // 2. Smoothly follow the player position (Translation)
      // High lerp factor or framerate independent damping to avoid jitter
      const lerpFactor = 1 - Math.exp(-15 * delta); // Adjust 15 for snappiness
      pivot.position.lerp(idealPivotPos, lerpFactor);

      // 3. Apply rotations (Yaw on Pivot, Pitch on SpringArm)
      pivot.rotation.y += inputDelta.current.yaw;
      springArm.rotation.x += inputDelta.current.pitch;
      
      // Clamp pitch
      springArm.rotation.x = THREE.MathUtils.clamp(
        springArm.rotation.x,
        cfg.maxPitchDown,
        cfg.maxPitchUp
      );

      // Reset input deltas
      inputDelta.current.yaw = 0;
      inputDelta.current.pitch = 0;
      inputDelta.current.zoom = 0;

      // 4. Spring Arm Collision Logic
      pivot.updateMatrixWorld();
      pivot.getWorldPosition(pivotWorldPos);

      // We want to test ray from pivot to the desired uncollided camera position
      cameraTarget.position.z = zoomRef.current;
      cameraTarget.updateMatrixWorld();
      cameraTarget.getWorldPosition(desiredCamWorldPos);

      rayDir.subVectors(desiredCamWorldPos, pivotWorldPos);
      const rayLen = rayDir.length();
      
      if (rayLen > 0.001) {
        rayDir.normalize();

        // Start ray just outside player's capsule
        rayOrigin.copy(pivotWorldPos).addScaledVector(rayDir, PLAYER_COLLIDER_RADIUS);
        const ray = new rapier.Ray(rayOrigin, rayDir);
        
        const maxDist = Math.max(0, rayLen - PLAYER_COLLIDER_RADIUS);
        const hit = world.castRay(ray, maxDist, true);

        let actualZoom = zoomRef.current;
        if (hit && hit.timeOfImpact < maxDist) {
          // move camera closer, clamped to not go inside player head
          actualZoom = Math.max(PLAYER_COLLIDER_RADIUS, (PLAYER_COLLIDER_RADIUS + hit.timeOfImpact) - cfg.collisionPadding);
        }

        // Apply actual zoom based on collision
        cameraTarget.position.z = actualZoom;
        cameraTarget.updateMatrixWorld();
      }

      // 5. Apply to Actual Camera
      cameraTarget.getWorldPosition(finalCamPos);
      cameraTarget.getWorldQuaternion(finalCamQuat);

      // We lerp the camera for extra smoothness, though the pivot is already smoothed
      const camLerp = 1 - Math.exp(-20 * delta); // Tightly follow the target
      camera.position.lerp(finalCamPos, camLerp);
      camera.quaternion.slerp(finalCamQuat, camLerp);

    } else if (cameraMode === 'focused' && focusTarget) {
      focusCamPos.set(
        focusTarget[0],
        focusTarget[1] + 1.5,
        focusTarget[2] + 4
      );
      
      targetLookAt.set(focusTarget[0], focusTarget[1], focusTarget[2]);
      
      const camLerp = 1 - Math.exp(-5 * delta);
      camera.position.lerp(focusCamPos, camLerp);
      
      // Look at target
      lookMatrix.lookAt(camera.position, targetLookAt, focusUp);
      targetQuat.setFromRotationMatrix(lookMatrix);
      camera.quaternion.slerp(targetQuat, camLerp);
      
      // Sync pivot so exiting focus is seamless relative to the player
      pivot.position.copy(idealPivotPos);
      
      // Try to estimate yaw/pitch from current camera to focus
      dir.subVectors(camera.position, idealPivotPos);
      const dist = dir.length();
      zoomRef.current = THREE.MathUtils.clamp(dist, cfg.minZoom, cfg.maxZoom);
      
      if (dist > 0.001) {
        dir.normalize();
        pivot.rotation.y = Math.atan2(dir.x, dir.z);
        springArm.rotation.x = -Math.asin(dir.y);
      }
    }
  });

  return null;
}
