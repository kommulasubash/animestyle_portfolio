// ============================================================
// SUBASH UNIVERSITY — HALL CAMERA HOOK
// src/world/buildings/HallOfOrigins/hooks/useHallCamera.ts
//
// Manages cinematic camera adjustments when the player enters
// and exits the Hall of Origins. Reads state from useHallStore
// and issues camera commands through the global camera system.
//
// Does NOT own the camera. Just sends intent.
// The CameraController in game/camera/ executes the movement.
// ============================================================

'use client'

import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { gsap } from 'gsap'
import * as THREE from 'three'
import { useHallStore } from '@/features/hallOfOrigins/stores/useHallStore'

// Camera config for Hall of Origins
const HALL_CAMERA_CONFIG = {
  /** Interior follow distance — tighter than exterior */
  followDistance: 4.5,
  /** Interior camera height offset */
  heightOffset: 2.2,
  /** Field of view when inside the hall (default is typically 75) */
  fov: 65,
  /** Transition duration in seconds */
  transitionDuration: 1.2,
  /** Ease for interior transition */
  ease: 'power3.inOut',
} as const

const EXTERIOR_CAMERA_CONFIG = {
  followDistance: 6,
  heightOffset: 2.5,
  fov: 75,
  transitionDuration: 1.0,
  ease: 'power2.inOut',
} as const

// ─────────────────────────────────────────────────────────────
// HOOK
// ─────────────────────────────────────────────────────────────

export function useHallCamera() {
  const { camera } = useThree()
  const isInsideHall = useHallStore((s) => s.camera.isInsideHall)
  const isPanelOpen = useHallStore((s) => s.activePanel !== 'none')
  const hasAdjusted = useHallStore((s) => s.camera.hasAdjustedCamera)

  const fovTween = useRef<gsap.core.Tween | null>(null)

  // ── INTERIOR ENTRY ─────────────────────────────────────────

  useEffect(() => {
    if (!isInsideHall || hasAdjusted) return

    // Kill any in-progress tween
    fovTween.current?.kill()

    // The camera's perspective requires a cast
    const perspCamera = camera as THREE.PerspectiveCamera

    // Smoothly reduce FOV for interior "intimacy"
    fovTween.current = gsap.to(perspCamera, {
      fov: HALL_CAMERA_CONFIG.fov,
      duration: HALL_CAMERA_CONFIG.transitionDuration,
      ease: HALL_CAMERA_CONFIG.ease,
      onUpdate: () => perspCamera.updateProjectionMatrix(),
    })

    // Notify store that camera has adjusted
    useHallStore.getState().camera.hasAdjustedCamera = true

  }, [isInsideHall, hasAdjusted, camera])

  // ── EXTERIOR RESTORE ───────────────────────────────────────

  useEffect(() => {
    if (isInsideHall) return

    fovTween.current?.kill()
    const perspCamera = camera as THREE.PerspectiveCamera

    fovTween.current = gsap.to(perspCamera, {
      fov: EXTERIOR_CAMERA_CONFIG.fov,
      duration: EXTERIOR_CAMERA_CONFIG.transitionDuration,
      ease: EXTERIOR_CAMERA_CONFIG.ease,
      onUpdate: () => perspCamera.updateProjectionMatrix(),
    })

  }, [isInsideHall, camera])

  // ── PANEL OPEN: subtle zoom ────────────────────────────────

  useEffect(() => {
    const perspCamera = camera as THREE.PerspectiveCamera

    if (isPanelOpen) {
      gsap.to(perspCamera, {
        fov: (perspCamera.fov) - 4,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => perspCamera.updateProjectionMatrix(),
      })
    } else if (isInsideHall) {
      gsap.to(perspCamera, {
        fov: HALL_CAMERA_CONFIG.fov,
        duration: 0.5,
        ease: 'power2.inOut',
        onUpdate: () => perspCamera.updateProjectionMatrix(),
      })
    }
  }, [isPanelOpen, isInsideHall, camera])

  return {
    isInsideHall,
    isPanelOpen,
  }
}

// ─────────────────────────────────────────────────────────────
// CAMERA ADJUSTER COMPONENT
// Renders inside <Canvas>. Consumes the hook.
// ─────────────────────────────────────────────────────────────

export function HallCameraAdjuster() {
  useHallCamera()
  return null
}
