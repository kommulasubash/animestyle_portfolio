# MOTION-DESIGN-BIBLE.md

# Subash University — Motion Design Bible

> **Version:** 1.0  
> **Phase:** Production Animation Design  
> **Owner:** Lead Motion Designer / Art Director  
> **Purpose:** Production-ready GSAP animation specifications for engineering implementation  
> **Design Philosophy:** Water-like motion — continuous, natural, never mechanical  
> **Reference:** [UI-BIBLE.md](./UI-BIBLE.md), [UI-COMPONENT-SPEC.md](./UI-COMPONENT-SPEC.md)

---

## Table of Contents

1. [Core Animation Philosophy](#1-core-animation-philosophy)
2. [GSAP Configuration & Setup](#2-gsap-configuration--setup)
3. [Timing & Easing System](#3-timing--easing-system)
4. [Page Transitions](#4-page-transitions)
5. [Camera Transitions](#5-camera-transitions)
6. [Modal & Panel Animations](#6-modal--panel-animations)
7. [Interaction Prompts](#7-interaction-prompts)
8. [Hover States & Micro-interactions](#8-hover-states--micro-interactions)
9. [Loading Screens](#9-loading-screens)
10. [Building Entry Animations](#10-building-entry-animations)
11. [Achievement Unlock Animations](#11-achievement-unlock-animations)
12. [Ambient UI Effects](#12-ambient-ui-effects)
13. [Animation Performance Rules](#13-animation-performance-rules)
14. [Accessibility & Reduced Motion](#14-accessibility--reduced-motion)
15. [GSAP Utility Library](#15-gsap-utility-library)

---

## 1. Core Animation Philosophy

### The Water Principle

All motion should feel like water — continuous, natural, never mechanical. Movement isn't decoration; it's communication.

### The Four Laws of Motion

#### 1. Anticipation
Elements lean into their destination. Before moving forward, they briefly move backward.

```javascript
// Example: Button press
// Before moving up, the element dips down slightly
gsap.to(button, {
  scaleY: 0.95,
  scaleX: 1.02,
  duration: 0.08,
  ease: 'power2.in'
});
```

#### 2. Follow-through
Elements settle beyond their target, then spring back to rest. Nothing stops instantly.

```javascript
// Example: Panel closing overshoots then settles
gsap.to(panel, {
  x: 80,
  opacity: 0,
  duration: 0.25,
  ease: 'power2.out',
  onComplete: () => {
    gsap.to(panel, {
      x: 100,
      duration: 0.08,
      ease: 'power1.out'
    });
  }
});
```

#### 3. Squash & Stretch
Subtle deformation shows life and physicality.

```javascript
// Example: Interaction prompt pulse
gsap.to(prompt, {
  scale: 1.05,
  duration: 0.15,
  ease: 'power2.out',
  yoyo: true,
  repeat: 1
});
```

#### 4. Secondary Action
Supporting elements reinforce the primary action, adding depth.

```javascript
// Example: Panel opens with trailing glow
gsap.to(panel, { x: 0, opacity: 1, duration: 0.35 });
gsap.to(panelGlow, { opacity: 0.6, duration: 0.4, delay: 0.1 });
gsap.to(panelShadow, { scale: 1.02, duration: 0.35 });
```

### Animation Communication Matrix

| Animation Type | Communicates | Feel |
|----------------|--------------|------|
| Fade + Scale | Appearance / Focus | Gentle, inviting |
| Slide + Fade | Navigation / Flow | Directional, purposeful |
| Bounce / Spring | Playfulness / Feedback | Energetic, responsive |
| Slow Drift | Ambient life | Calm, immersive |
| Quick Snap | Urgency / Precision | Efficient, sharp |

---

## 2. GSAP Configuration & Setup

### Core GSAP Setup

```javascript
// gsap.config.js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

// Register plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

// Apple-like custom easings
CustomEase.create('apple.smooth', '0.25, 0.1, 0.25, 1');
CustomEase.create('apple.enter', '0, 0, 0.2, 1');
CustomEase.create('apple.exit', '0.4, 0, 1, 1');
CustomEase.create('apple.spring', '0.34, 1.56, 0.64, 1');
CustomEase.create('apple.bounce', '0.68, -0.55, 0.265, 1.55');

// Performance configuration
gsap.config({
  force3D: true,
  nullTargetWarn: false,
  trialWarn: false
});

// Default settings
gsap.defaults({
  ease: 'apple.smooth',
  duration: 0.35
});
```

### CSS Custom Properties for Animation Tokens

```css
/* animation-tokens.css */
:root {
  /* ══════════════════════════════════════════════════════════════
     DURATION TOKENS
     Use these, never magic numbers in GSAP calls
     ══════════════════════════════════════════════════════════════ */
  
  /* Micro: Instant feedback, barely perceptible */
  --duration-instant: 100ms;
  
  /* Fast: Quick responses, hover states */
  --duration-fast: 150ms;
  
  /* Normal: Standard transitions */
  --duration-normal: 250ms;
  
  /* Slow: Deliberate, panel movements */
  --duration-slow: 350ms;
  
  /* Dramatic: Camera movements, major reveals */
  --duration-dramatic: 500ms;
  
  /* Cinematic: Building entries, loading screens */
  --duration-cinematic: 800ms;
  
  /* Epic: Achievement unlocks, major celebrations */
  --duration-epic: 1200ms;

  /* ══════════════════════════════════════════════════════════════
     EASING TOKENS
     These map to GSAP CustomEase definitions
     ══════════════════════════════════════════════════════════════ */
  
  /* Default: Smooth, Apple-like curve */
  --ease-default: 'apple.smooth';
  --ease-default-css: cubic-bezier(0.25, 0.1, 0.25, 1);
  
  /* Enter: Elements appearing */
  --ease-enter: 'apple.enter';
  --ease-enter-css: cubic-bezier(0, 0, 0.2, 1);
  
  /* Exit: Elements leaving */
  --ease-exit: 'apple.exit';
  --ease-exit-css: cubic-bezier(0.4, 0, 1, 1);
  
  /* Spring: Playful bounce, feedback */
  --ease-spring: 'apple.spring';
  --ease-spring-css: cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* Bounce: Extra playful, achievements */
  --ease-bounce: 'apple.bounce';
  --ease-bounce-css: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  
  /* Linear: Only for ambient loops */
  --ease-linear: 'none';
  --ease-linear-css: linear;

  /* ══════════════════════════════════════════════════════════════
     TRANSFORM TOKENS
     Standard transform values
     ══════════════════════════════════════════════════════════════ */
  
  /* Scale */
  --scale-subtle: 1.02;
  --scale-normal: 1.05;
  --scale-dramatic: 1.1;
  --scale-press: 0.97;
  
  /* Translation */
  --translate-y-subtle: -4px;
  --translate-y-normal: -8px;
  --translate-y-dramatic: -16px;
  --translate-x-panel: 60px;
  --translate-x-panel-exit: 100px;
  
  /* Rotation */
  --rotate-subtle: -2deg;
  --rotate-normal: -4deg;

  /* ══════════════════════════════════════════════════════════════
     OPACITY TOKENS
     ══════════════════════════════════════════════════════════════ */
  
  --opacity-transparent: 0;
  --opacity-ghost: 0.3;
  --opacity-dim: 0.5;
  --opacity-visible: 0.85;
  --opacity-solid: 1;
  
  /* ══════════════════════════════════════════════════════════════
     STAGGER DELAYS
     ══════════════════════════════════════════════════════════════ */
  
  --stagger-micro: 0.03s;
  --stagger-small: 0.05s;
  --stagger-normal: 0.08s;
  --stagger-large: 0.1s;
  --stagger-section: 0.15s;
}
```

---

## 3. Timing & Easing System

### Duration Hierarchy

```
┌─────────────────────────────────────────────────────────────────────────┐
│  TIMING PYRAMID                                                           │
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                        EPIC (1200ms)                             │     │
│  │              Achievement unlocks, major celebrations              │     │
│  │              Easing: ease-bounce                                 │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                              ▲                                          │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                      CINEMATIC (800ms)                           │     │
│  │              Building entries, loading screens                    │     │
│  │              Easing: ease-dramatic                              │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                              ▲                                          │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                       DRAMATIC (500ms)                           │     │
│  │              Camera movements, major reveals                      │     │
│  │              Easing: apple.smooth                                │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                              ▲                                          │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                         SLOW (350ms)                             │     │
│  │              Panel transitions, modal animations                  │     │
│  │              Easing: apple.smooth                                │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                              ▲                                          │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                        NORMAL (250ms)                            │     │
│  │              State changes, button clicks                        │     │
│  │              Easing: apple.smooth                                │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                              ▲                                          │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                         FAST (150ms)                             │     │
│  │              Hover states, micro-interactions                    │     │
│  │              Easing: power2.out                                  │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                              ▲                                          │
│  ┌─────────────────────────────────────────────────────────────────┐     │
│  │                       INSTANT (100ms)                            │     │
│  │              Focus rings, immediate feedback                      │     │
│  │              Easing: power2.in                                   │     │
│  └─────────────────────────────────────────────────────────────────┘     │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
```

### Easing Curve Reference

```javascript
// easing-reference.js

/**
 * Apple-like easing curves for GSAP
 * These create the premium, natural motion feel
 */

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STANDARD CURVES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// apple.smooth - Default for most animations
// Feels natural, like objects moving through water
'0.25, 0.1, 0.25, 1'

// apple.enter - Elements appearing into view
// Accelerates smoothly from rest
'0, 0, 0.2, 1'

// apple.exit - Elements leaving view
// Decelerates smoothly to rest
'0.4, 0, 1, 1'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DYNAMIC CURVES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// apple.spring - Playful bounce for feedback
// Slight overshoot, satisfying settle
'0.34, 1.56, 0.64, 1'

// apple.bounce - Extra playful, for celebrations
// Noticeable bounce, energetic
'0.68, -0.55, 0.265, 1.55'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SPECIALTY CURVES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// easeInQuad - Slow start, fast end
// '0.55, 0.085, 0.68, 0.53'

// easeOutQuad - Fast start, slow end
// '0.25, 0.46, 0.45, 0.94'

// easeInOutQuad - Slow start, slow middle, slow end
// '0.455, 0.03, 0.515, 0.955'

// power3.out - Punchy, for emphasis
// '0.215, 0.61, 0.355, 1'

// power4.out - Very smooth, cinematic
// '0.165, 0.84, 0.44, 1'
```

### GSAP Easing Quick Reference

| CSS Easing | GSAP Equivalent | Use Case |
|------------|-----------------|----------|
| `apple.smooth` | `'power2.inOut'` | Default transitions |
| `apple.enter` | `'power2.out'` | Elements appearing |
| `apple.exit` | `'power2.in'` | Elements leaving |
| `apple.spring` | `'back.out(1.4)'` | Playful feedback |
| `apple.bounce` | `'elastic.out(1, 0.3)'` | Celebrations |

---

## 4. Page Transitions

### Campus-to-Building Transition

**Trigger:** Player enters building zone  
**Feel:** Immersive warp, like stepping through a portal  
**Duration:** 800ms cinematic

```javascript
// campus-to-building-transition.js

/**
 * Campus to Building Transition
 * 
 * The player transitions from campus exploration into a building.
 * The world fades as if being pulled through a lens.
 */

// ══════════════════════════════════════════════════════════════════
// CONFIGURATION
// ══════════════════════════════════════════════════════════════════

const CAMPUS_TRANSITION = {
  // Phase 1: World dimming
  phase1: {
    duration: 300,
    actions: [
      // Dim the 3D world
      { target: '.world-canvas', props: { filter: 'brightness(1)', opacity: 1 } },
      // Start ambient sound fade
      { target: '#ambient-audio', props: { volume: 0.3 } },
      // Subtle camera zoom
      { target: '.camera-container', props: { scale: 1.02 } }
    ]
  },
  
  // Phase 2: Building reveal
  phase2: {
    duration: 500,
    delay: 200,
    actions: [
      // Fade to white/light transition
      { target: '.transition-overlay', props: { opacity: 0 } },
      // Panel begins sliding in
      { target: '.building-panel', props: { x: -60, opacity: 0 } },
      { target: '.building-panel', props: { x: 0, opacity: 1 }, { delay: 0.2 } }
    ]
  },
  
  // Phase 3: Settle
  phase3: {
    duration: 300,
    delay: 400,
    actions: [
      // Final camera settle
      { target: '.camera-container', props: { scale: 1 } },
      // Panel content stagger
      { target: '.panel-content > *', props: { opacity: 0, y: 20 }, { delay: 0.5 } },
      { target: '.panel-content > *', props: { opacity: 1, y: 0 }, { stagger: 0.08 } }
    ]
  }
};

// ══════════════════════════════════════════════════════════════════
// ANIMATION TIMELINE
// ══════════════════════════════════════════════════════════════════

function playCampusToBuildingTransition(panelContent) {
  const tl = gsap.timeline({
    defaults: { ease: 'apple.smooth' }
  });
  
  // Create transition overlay if not exists
  let overlay = document.querySelector('.transition-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'transition-overlay';
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: linear-gradient(135deg, #0a0f1a 0%, #151c2c 100%);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
    `;
    document.body.appendChild(overlay);
  }
  
  // Phase 1: World fades
  tl.to(overlay, { opacity: 1, duration: 0.3 })
    .to('.world-canvas', { 
      filter: 'brightness(0.3)', 
      duration: 0.4 
    }, '-=0.2')
    .to('.camera-container', {
      scale: 1.05,
      duration: 0.4
    }, '-=0.4');
  
  // Phase 2: Panel enters
  tl.to(overlay, { opacity: 0, duration: 0.5 })
    .fromTo(panelContent, 
      { x: 60, opacity: 0, scale: 0.96 },
      { x: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'apple.smooth' },
      '-=0.3'
    );
  
  // Phase 3: Content stagger
  const contentItems = panelContent.querySelectorAll('.panel-section');
  tl.fromTo(contentItems,
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.12, duration: 0.4, ease: 'apple.enter' },
    '-=0.2'
  );
  
  return tl;
}
```

### Building-to-Campus Transition

**Trigger:** Player exits building  
**Feel:** Emergence from the portal back into the world  
**Duration:** 600ms dramatic

```javascript
// building-to-campus-transition.js

function playBuildingToCampusTransition(panelElement) {
  const tl = gsap.timeline({
    defaults: { ease: 'apple.smooth' },
    onComplete: () => {
      // Restore world brightness
      gsap.to('.world-canvas', { filter: 'brightness(1)', duration: 0.3 });
      gsap.to('#ambient-audio', { volume: 1, duration: 0.5 });
    }
  });
  
  // Phase 1: Panel exits (faster than enter - player is leaving)
  tl.to(panelElement, {
    x: 80,
    opacity: 0,
    scale: 0.96,
    duration: 0.25,
    ease: 'apple.exit'
  });
  
  // Phase 2: World restoration
  tl.to('.world-canvas', {
    filter: 'brightness(1.1)',
    duration: 0.3
  }, '-=0.15')
  .fromTo('.world-canvas',
    { filter: 'brightness(0.5)' },
    { filter: 'brightness(1)', duration: 0.4 },
    0
  );
  
  // Phase 3: Camera reset with subtle overshoot
  tl.to('.camera-container', {
    scale: 0.98,
    duration: 0.15,
    ease: 'power2.in'
  }, 0)
  .to('.camera-container', {
    scale: 1,
    duration: 0.4,
    ease: 'apple.spring'
  });
  
  return tl;
}
```

### Panel-to-Panel Transition

**Trigger:** Navigating between content panels  
**Feel:** Seamless content swap, like flipping cards  
**Duration:** 350ms normal

```javascript
// panel-to-panel-transition.js

/**
 * Cross-fade between different content panels
 * Used for: About → Skills → Projects → Achievements → Vision
 */

function playPanelSwapTransition(outgoingPanel, incomingPanel) {
  const tl = gsap.timeline();
  
  // Outgoing panel
  tl.to(outgoingPanel, {
    opacity: 0,
    x: -30,
    scale: 0.98,
    duration: 0.2,
    ease: 'apple.exit'
  });
  
  // Incoming panel - start from opposite direction
  tl.fromTo(incomingPanel,
    { 
      opacity: 0, 
      x: 30, 
      scale: 0.98,
      display: 'block'
    },
    {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 0.3,
      ease: 'apple.enter'
    },
    '-=0.1'
  );
  
  // Content re-stagger for incoming
  const incomingContent = incomingPanel.querySelectorAll('.content-item');
  tl.fromTo(incomingContent,
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.05, duration: 0.25, ease: 'apple.enter' },
    '-=0.15'
  );
  
  return tl;
}
```

---

## 5. Camera Transitions

### Camera System Animation Controller

```javascript
// camera-animation-controller.js

/**
 * Centralized camera animation system
 * Handles all camera movements with consistent feel
 */

class CameraAnimationController {
  constructor() {
    this.defaults = {
      duration: 0.6,
      ease: 'apple.smooth'
    };
  }

  // ══════════════════════════════════════════════════════════════
  // FOCUS ON TARGET
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Camera smoothly focuses on a specific point
   * Used when player interacts with objects
   */
  focusOnTarget(targetPosition, options = {}) {
    const {
      duration = 0.6,
      zoom = 1,
      delay = 0
    } = options;
    
    const tl = gsap.timeline({ delay });
    
    // Anticipation - slight pull back
    tl.to('.camera-controls', {
      fieldOfView: 75 * (1 + (zoom - 1) * 0.3),
      duration: duration * 0.2,
      ease: 'power2.in'
    });
    
    // Main movement
    tl.to('.camera-controls', {
      position: targetPosition,
      fieldOfView: 75 * zoom,
      duration: duration * 0.6,
      ease: 'apple.smooth'
    });
    
    // Settle - slight overshoot then back
    tl.to('.camera-controls', {
      fieldOfView: 75 * (zoom * 0.98),
      duration: duration * 0.2,
      ease: 'apple.spring'
    });
    
    return tl;
  }

  // ══════════════════════════════════════════════════════════════
  // ORBITAL PAN
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Continuous orbital camera movement
   * Used for showcase moments, building previews
   */
  startOrbitalPan(centerPoint, options = {}) {
    const {
      radius = 10,
      speed = 30, // seconds per full rotation
      height = 2,
      tilt = 0.3
    } = options;
    
    // Create orbiting animation
    const orbitTl = gsap.timeline({ repeat: -1 });
    
    orbitTl.to(centerPoint, {
      rotation: Math.PI * 2,
      duration: speed,
      ease: 'none',
      onUpdate: () => {
        const angle = gsap.getProperty(centerPoint, 'rotation');
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        gsap.to('.camera', {
          x: x,
          y: height,
          z: z,
          duration: 0.1 // Smooth following
        });
        
        // Tilt toward center
        gsap.to('.camera', {
          rotationX: tilt * Math.sin(angle),
          rotationY: -angle,
          duration: 0.1
        });
      }
    });
    
    return orbitTl;
  }

  // ══════════════════════════════════════════════════════════════
  // BUILDING ENTRY CAMERA
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Cinematic camera movement into building
   * Dramatic reveal sequence
   */
  buildingEntryCamera(buildingMesh, options = {}) {
    const {
      duration = 1.2,
      startPosition = { x: 0, y: 5, z: 15 },
      lookAtPosition = { x: 0, y: 1, z: 0 },
      endPosition = { x: 0, y: 1.6, z: 2 }
    } = options;
    
    const tl = gsap.timeline();
    
    // Initial dramatic pull back
    tl.fromTo('.camera',
      { 
        position: startPosition,
        lookAt: lookAtPosition
      },
      {
        duration: 0.3,
        ease: 'power2.in'
      }
    );
    
    // Dolly forward with slight arc
    tl.to('.camera', {
      x: endPosition.x,
      y: endPosition.y,
      z: endPosition.z,
      duration: duration - 0.3,
      ease: 'power3.out',
      lookAt: { x: 0, y: endPosition.y, z: 0 }
    });
    
    // Final settle
    tl.to('.camera', {
      y: endPosition.y + 0.05,
      duration: 0.1,
      ease: 'power2.out'
    })
    .to('.camera', {
      y: endPosition.y,
      duration: 0.15,
      ease: 'apple.spring'
    });
    
    return tl;
  }

  // ══════════════════════════════════════════════════════════════
  // BUILDING EXIT CAMERA
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Camera pulls back out of building
   * Quicker than entry, player is leaving
   */
  buildingExitCamera(options = {}) {
    const {
      duration = 0.8,
      startPosition = { x: 0, y: 1.6, z: 2 },
      endPosition = { x: 0, y: 5, z: 15 }
    } = options;
    
    const tl = gsap.timeline();
    
    // Quick lift
    tl.to('.camera', {
      y: startPosition.y + 0.5,
      duration: 0.15,
      ease: 'power2.in'
    });
    
    // Pull back and rise
    tl.to('.camera', {
      x: endPosition.x,
      y: endPosition.y,
      z: endPosition.z,
      duration: duration - 0.15,
      ease: 'power3.inOut'
    });
    
    return tl;
  }

  // ══════════════════════════════════════════════════════════════
  // SHAKE EFFECT
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Subtle camera shake for impact moments
   */
  shake(intensity = 'light') {
    const shakeConfig = {
      light: { x: 0.02, y: 0.02, duration: 0.1, repeat: 3 },
      medium: { x: 0.05, y: 0.05, duration: 0.08, repeat: 5 },
      heavy: { x: 0.1, y: 0.1, duration: 0.06, repeat: 8 }
    };
    
    const config = shakeConfig[intensity];
    const tl = gsap.timeline();
    
    for (let i = 0; i < config.repeat; i++) {
      tl.to('.camera', {
        x: `+=${config.x * (Math.random() > 0.5 ? 1 : -1)}`,
        y: `+=${config.y * (Math.random() > 0.5 ? 1 : -1)}`,
        duration: config.duration,
        ease: 'none'
      });
    }
    
    tl.to('.camera', {
      x: 0,
      y: 0,
      duration: 0.2,
      ease: 'apple.spring'
    });
    
    return tl;
  }
}

// Export singleton instance
export const cameraAnimator = new CameraAnimationController();
```

---

## 6. Modal & Panel Animations

### Panel Open Animation

**Trigger:** User opens any content panel  
**Feel:** Smooth emergence, like opening a book  
**Duration:** 350ms slow

```javascript
// panel-open.js

/**
 * Standard panel opening animation
 * Used for: About, Skills, Projects, Achievements, Vision panels
 */

function animatePanelOpen(panelElement, options = {}) {
  const {
    direction = 'right', // 'right' | 'bottom' | 'center'
    staggerContent = true,
    delay = 0
  } = options;
  
  // Define entry animations per direction
  const entryAnimations = {
    right: {
      from: { x: 60, opacity: 0, scale: 0.97 },
      to: { x: 0, opacity: 1, scale: 1 }
    },
    bottom: {
      from: { y: 80, opacity: 0, scale: 0.98 },
      to: { y: 0, opacity: 1, scale: 1 }
    },
    center: {
      from: { scale: 0.9, opacity: 0 },
      to: { scale: 1, opacity: 1 }
    }
  };
  
  const entry = entryAnimations[direction];
  const tl = gsap.timeline({ delay });
  
  // Set initial state
  gsap.set(panelElement, entry.from);
  
  // Main panel entry
  tl.to(panelElement, {
    ...entry.to,
    duration: 0.35,
    ease: 'apple.smooth'
  });
  
  // Content stagger (header first, then sections)
  if (staggerContent) {
    const header = panelElement.querySelector('.panel-header');
    const sections = panelElement.querySelectorAll('.panel-section');
    
    if (header) {
      tl.fromTo(header,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.25, ease: 'apple.enter' },
        '-=0.15'
      );
    }
    
    if (sections.length) {
      tl.fromTo(sections,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.3, ease: 'apple.enter' },
        '-=0.2'
      );
    }
  }
  
  // Subtle shadow expansion
  const shadow = panelElement.querySelector('.panel-shadow');
  if (shadow) {
    tl.fromTo(shadow,
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'apple.smooth' },
      0
    );
  }
  
  return tl;
}
```

### Panel Close Animation

**Trigger:** User closes panel  
**Feel:** Quick exit, player wants to return to world  
**Duration:** 250ms normal

```javascript
// panel-close.js

function animatePanelClose(panelElement, options = {}) {
  const {
    direction = 'right',
    immediate = false // For rapid closes, skip animation
  } = options;
  
  if (immediate) {
    gsap.set(panelElement, { opacity: 0, display: 'none' });
    return;
  }
  
  const exitAnimations = {
    right: { x: 80, opacity: 0, scale: 0.97 },
    bottom: { y: 80, opacity: 0, scale: 0.98 },
    center: { scale: 0.95, opacity: 0 }
  };
  
  const tl = gsap.timeline();
  
  // Quick content fade (faster than entry)
  const sections = panelElement.querySelectorAll('.panel-section, .panel-header');
  tl.to(sections, {
    opacity: 0,
    y: -10,
    stagger: 0.02,
    duration: 0.1,
    ease: 'power2.in'
  });
  
  // Panel exit
  tl.to(panelElement, {
    ...exitAnimations[direction],
    duration: 0.2,
    ease: 'apple.exit'
  }, '-=0.1');
  
  return tl;
}
```

### Modal Overlay Animation

**Trigger:** Background dim for panels  
**Feel:** Subtle depth, focus on content  
**Duration:** 300ms slow

```javascript
// modal-overlay.js

function animateModalOverlay(overlayElement, action = 'open') {
  if (action === 'open') {
    return gsap.fromTo(overlayElement,
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 0.3,
        ease: 'apple.smooth'
      }
    );
  } else {
    return gsap.to(overlayElement, {
      opacity: 0,
      duration: 0.2,
      ease: 'apple.exit'
    });
  }
}
```

### Toast Notification Animation

**Trigger:** System messages, confirmations  
**Feel:** Non-intrusive, smooth arrival  
**Duration:** 300ms enter, 250ms exit

```javascript
// toast-animation.js

/**
 * Toast notification animation system
 * Slides up from bottom, auto-dismisses
 */

const ToastAnimator = {
  container: null,
  
  init() {
    // Create toast container if not exists
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      this.container.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 12px;
        pointer-events: none;
      `;
      document.body.appendChild(this.container);
    }
  },
  
  show(message, options = {}) {
    this.init();
    
    const {
      type = 'info', // 'info' | 'success' | 'warning' | 'error'
      duration = 4000,
      icon = null
    } = options;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icon || this.getDefaultIcon(type)}</span>
      <span class="toast-message">${message}</span>
    `;
    toast.style.cssText = `
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 20px;
      background: rgba(29, 29, 31, 0.95);
      backdrop-filter: blur(20px);
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #f1f5f9;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      pointer-events: auto;
      white-space: nowrap;
    `;
    
    this.container.appendChild(toast);
    
    // Animation timeline
    const tl = gsap.timeline();
    
    // Enter: Slide up + fade
    tl.fromTo(toast,
      { y: 20, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: 'apple.spring' }
    );
    
    // Subtle hover to prevent immediate dismiss feeling
    tl.to(toast, { 
      y: -2, 
      duration: 2, 
      ease: 'sine.inOut',
      yoyo: true,
      repeat: Math.floor(duration / 4000)
    });
    
    // Exit: Slide down + fade
    tl.to(toast, {
      y: 20,
      opacity: 0,
      scale: 0.95,
      duration: 0.25,
      ease: 'apple.exit',
      onComplete: () => toast.remove()
    }, `+=${duration / 1000}`);
    
    return tl;
  },
  
  getDefaultIcon(type) {
    const icons = {
      info: 'ℹ️',
      success: '✓',
      warning: '⚠️',
      error: '✕'
    };
    return icons[type] || icons.info;
  }
};
```

---

## 7. Interaction Prompts

### Prompt Appear Animation

**Trigger:** Player approaches interactable object  
**Feel:** Gentle materialization, like focusing eyes  
**Duration:** 200ms fast

```javascript
// interaction-prompt.js

/**
 * Interaction Prompt Animation System
 * Handles the contextual prompts that guide player actions
 */

class InteractionPromptAnimator {
  constructor() {
    this.currentPrompt = null;
    this.pulseInterval = null;
  }
  
  /**
   * Show prompt with fade + scale
   */
  show(promptElement, options = {}) {
    const {
      iconDelay = 0,
      textDelay = 0.05,
      pulse = true
    } = options;
    
    // Cancel any existing animations
    this.hide(promptElement, true);
    
    const tl = gsap.timeline();
    
    // Reset state
    gsap.set(promptElement, { opacity: 0, scale: 0.9, display: 'flex' });
    
    // Icon entrance (slightly before text)
    const icon = promptElement.querySelector('.prompt-icon');
    if (icon) {
      tl.fromTo(icon,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.15, ease: 'back.out(2)' },
        iconDelay
      );
    }
    
    // Text entrance
    const label = promptElement.querySelector('.prompt-label');
    if (label) {
      tl.fromTo(label,
        { y: 5, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.15, ease: 'apple.enter' },
        textDelay
      );
    }
    
    // Full element fade in
    tl.to(promptElement, {
      opacity: 1,
      scale: 1,
      duration: 0.2,
      ease: 'apple.smooth'
    }, 0);
    
    // Start pulse animation if enabled
    if (pulse) {
      this.startPulse(promptElement);
    }
    
    this.currentPrompt = promptElement;
    return tl;
  }
  
  /**
   * Hide prompt with quick fade
   */
  hide(promptElement, immediate = false) {
    this.stopPulse();
    
    if (immediate) {
      gsap.set(promptElement, { opacity: 0, display: 'none' });
      return;
    }
    
    return gsap.to(promptElement, {
      opacity: 0,
      scale: 0.95,
      duration: 0.15,
      ease: 'apple.exit',
      onComplete: () => {
        gsap.set(promptElement, { display: 'none' });
      }
    });
  }
  
  /**
   * Idle pulse animation - subtle glow fluctuation
   */
  startPulse(promptElement) {
    this.stopPulse();
    
    const glow = promptElement.querySelector('.prompt-glow');
    if (!glow) return;
    
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(glow, {
      opacity: 0.8,
      scale: 1.05,
      duration: 1.5,
      ease: 'sine.inOut'
    });
    
    this.pulseInterval = tl;
  }
  
  stopPulse() {
    if (this.pulseInterval) {
      this.pulseInterval.kill();
      this.pulseInterval = null;
    }
  }
  
  /**
   * Locked state - user can't interact
   */
  showLocked(promptElement) {
    const tl = gsap.timeline();
    
    // Quick shake
    tl.to(promptElement, {
      x: -3,
      duration: 0.05,
      ease: 'none'
    })
    .to(promptElement, {
      x: 3,
      duration: 0.05,
      ease: 'none'
    })
    .to(promptElement, {
      x: -2,
      duration: 0.05,
      ease: 'none'
    })
    .to(promptElement, {
      x: 0,
      duration: 0.1,
      ease: 'apple.spring'
    });
    
    // Flash red briefly
    const border = promptElement.querySelector('.prompt-border');
    if (border) {
      tl.to(border, {
        borderColor: 'rgba(239, 68, 68, 0.6)',
        duration: 0.1
      }, 0)
      .to(border, {
        borderColor: 'rgba(255, 255, 255, 0.15)',
        duration: 0.3
      });
    }
    
    return tl;
  }
}

// Export singleton
export const promptAnimator = new InteractionPromptAnimator();
```

### Crosshair Animation

**Trigger:** Targeting different object types  
**Feel:** Responsive, informative  
**Duration:** 150ms fast

```javascript
// crosshair-animation.js

/**
 * Crosshair state animations
 * Indicates what's being targeted
 */

const CrosshairAnimator = {
  defaultScale: 1,
  defaultOpacity: 0.4,
  
  /**
   * Set to idle state - subtle, non-distracting
   */
  setIdle(crosshairElement) {
    gsap.to(crosshairElement, {
      scale: this.defaultScale,
      opacity: this.defaultOpacity,
      borderColor: 'rgba(255, 255, 255, 0.4)',
      boxShadow: 'none',
      duration: 0.15,
      ease: 'power2.out'
    });
  },
  
  /**
   * Target interactable object - highlight
   */
  setInteractable(crosshairElement) {
    const tl = gsap.timeline();
    
    tl.to(crosshairElement, {
      scale: 1.2,
      opacity: 1,
      borderColor: 'rgba(0, 212, 255, 1)',
      boxShadow: '0 0 10px rgba(0, 212, 255, 0.5)',
      duration: 0.15,
      ease: 'power2.out'
    });
    
    // Subtle pulse
    tl.to(crosshairElement, {
      scale: 1.3,
      duration: 0.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 1
    });
    
    return tl;
  },
  
  /**
   * Locked/unavailable target
   */
  setLocked(crosshairElement) {
    gsap.to(crosshairElement, {
      scale: 0.9,
      opacity: 0.6,
      borderColor: 'rgba(239, 68, 68, 0.8)',
      duration: 0.1,
      ease: 'power2.in'
    });
  },
  
  /**
   * Use action triggered
   */
  triggerUse(crosshairElement) {
    const tl = gsap.timeline();
    
    // Quick expansion
    tl.to(crosshairElement, {
      scale: 1.5,
      opacity: 1,
      duration: 0.1,
      ease: 'power2.out'
    });
    
    // Contract with glow
    tl.to(crosshairElement, {
      scale: 1,
      opacity: this.defaultOpacity,
      borderColor: 'rgba(255, 255, 255, 0.4)',
      boxShadow: 'none',
      duration: 0.2,
      ease: 'apple.spring'
    });
    
    return tl;
  }
};
```

---

## 8. Hover States & Micro-interactions

### Button Hover Animation

**Trigger:** Mouse enters/leaves button  
**Feel:** Responsive, physical feedback  
**Duration:** 150ms fast

```javascript
// button-hover.js

/**
 * Standard button hover/active animations
 * Foundation for all interactive elements
 */

const ButtonAnimator = {
  /**
   * Hover state - lift and brighten
   */
  onHover(buttonElement) {
    const tl = gsap.timeline();
    
    // Primary lift
    tl.to(buttonElement, {
      y: -2,
      scale: 1.02,
      duration: 0.15,
      ease: 'power2.out'
    });
    
    // Shadow expansion
    const shadow = buttonElement.querySelector('.button-shadow');
    if (shadow) {
      tl.to(shadow, {
        y: -4,
        opacity: 0.15,
        duration: 0.15,
        ease: 'power2.out'
      }, 0);
    }
    
    // Background brighten
    const bg = buttonElement.querySelector('.button-bg');
    if (bg) {
      tl.to(bg, {
        brightness: 1.1,
        duration: 0.15,
        ease: 'power2.out'
      }, 0);
    }
    
    return tl;
  },
  
  /**
   * Hover out - return to default
   */
  onHoverOut(buttonElement) {
    const tl = gsap.timeline();
    
    tl.to(buttonElement, {
      y: 0,
      scale: 1,
      duration: 0.2,
      ease: 'power2.inOut'
    });
    
    const shadow = buttonElement.querySelector('.button-shadow');
    if (shadow) {
      tl.to(shadow, {
        y: 0,
        opacity: 0.1,
        duration: 0.2,
        ease: 'power2.inOut'
      }, 0);
    }
    
    return tl;
  },
  
  /**
   * Press/active state - press down
   */
  onPress(buttonElement) {
    return gsap.to(buttonElement, {
      y: 1,
      scale: 0.98,
      duration: 0.1,
      ease: 'power2.in'
    });
  },
  
  /**
   * Release - spring back
   */
  onRelease(buttonElement) {
    const tl = gsap.timeline();
    
    tl.to(buttonElement, {
      scale: 1.02,
      duration: 0.08,
      ease: 'power2.out'
    })
    .to(buttonElement, {
      scale: 1,
      y: 0,
      duration: 0.2,
      ease: 'apple.spring'
    });
    
    return tl;
  },
  
  /**
   * Loading state - subtle pulse
   */
  setLoading(buttonElement) {
    const tl = gsap.timeline({ repeat: -1 });
    
    tl.to(buttonElement, {
      opacity: 0.7,
      duration: 0.6,
      ease: 'sine.inOut',
      yoyo: true
    });
    
    // Disable interactions
    buttonElement.style.pointerEvents = 'none';
    
    return tl;
  },
  
  /**
   * Disable state
   */
  setDisabled(buttonElement) {
    return gsap.to(buttonElement, {
      opacity: 0.5,
      scale: 0.98,
      duration: 0.2,
      ease: 'power2.out',
      onComplete: () => {
        buttonElement.style.pointerEvents = 'none';
      }
    });
  }
};
```

### Card Hover Animation

**Trigger:** Mouse enters/leaves card  
**Feel:** Elevation, focus  
**Duration:** 200ms normal

```javascript
// card-hover.js

/**
 * Card hover animation
 * Used for project cards, achievement cards, skill cards
 */

const CardAnimator = {
  /**
   * Hover enter - lift with shadow expansion
   */
  onHover(cardElement) {
    const tl = gsap.timeline();
    
    // Main lift
    tl.to(cardElement, {
      y: -6,
      scale: 1.02,
      duration: 0.2,
      ease: 'power2.out'
    });
    
    // Shadow grow
    tl.to(cardElement, {
      boxShadow: '0 16px 40px rgba(0, 0, 0, 0.25), 0 0 20px rgba(0, 212, 255, 0.08)',
      duration: 0.25,
      ease: 'power2.out'
    }, 0);
    
    // Border glow (if accent exists)
    const accent = cardElement.querySelector('.card-accent');
    if (accent) {
      tl.to(accent, {
        opacity: 1,
        scale: 1.05,
        duration: 0.2
      }, 0);
    }
    
    // Image zoom (if exists)
    const image = cardElement.querySelector('.card-image');
    if (image) {
      tl.to(image, {
        scale: 1.05,
        duration: 0.4,
        ease: 'power2.out'
      }, 0);
    }
    
    return tl;
  },
  
  /**
   * Hover out - settle down
   */
  onHoverOut(cardElement) {
    const tl = gsap.timeline();
    
    tl.to(cardElement, {
      y: 0,
      scale: 1,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      duration: 0.25,
      ease: 'power2.inOut'
    });
    
    const accent = cardElement.querySelector('.card-accent');
    if (accent) {
      tl.to(accent, {
        opacity: 0,
        scale: 1,
        duration: 0.2
      }, 0);
    }
    
    const image = cardElement.querySelector('.card-image');
    if (image) {
      tl.to(image, {
        scale: 1,
        duration: 0.4,
        ease: 'power2.out'
      }, 0);
    }
    
    return tl;
  }
};
```

### Toggle Switch Animation

**Trigger:** Toggle state change  
**Feel:** Satisfying snap with overshoot  
**Duration:** 250ms spring

```javascript
// toggle-animation.js

/**
 * Toggle switch animation
 * Playful feedback with satisfying snap
 */

const ToggleAnimator = {
  /**
   * Toggle on - satisfying snap to 'on' position
   */
  toggleOn(toggleElement) {
    const knob = toggleElement.querySelector('.toggle-knob');
    const track = toggleElement.querySelector('.toggle-track');
    
    const tl = gsap.timeline();
    
    // Knob slides with overshoot
    tl.to(knob, {
      x: '100%',
      duration: 0.25,
      ease: 'apple.spring'
    });
    
    // Track color change
    if (track) {
      tl.to(track, {
        backgroundColor: '#10b981', // Success green
        duration: 0.2,
        ease: 'power2.out'
      }, 0);
    }
    
    // Subtle bounce at end
    tl.to(knob, {
      scaleX: 1.05,
      scaleY: 0.95,
      duration: 0.1,
      ease: 'power2.out'
    })
    .to(knob, {
      scaleX: 1,
      scaleY: 1,
      duration: 0.15,
      ease: 'apple.spring'
    });
    
    return tl;
  },
  
  /**
   * Toggle off - slide back
   */
  toggleOff(toggleElement) {
    const knob = toggleElement.querySelector('.toggle-knob');
    const track = toggleElement.querySelector('.toggle-track');
    
    const tl = gsap.timeline();
    
    tl.to(knob, {
      x: 0,
      duration: 0.2,
      ease: 'power2.out'
    });
    
    if (track) {
      tl.to(track, {
        backgroundColor: '#64748b', // Muted gray
        duration: 0.2,
        ease: 'power2.out'
      }, 0);
    }
    
    return tl;
  },
  
  /**
   * Hover preview - subtle anticipation
   */
  onHover(toggleElement) {
    return gsap.to(toggleElement, {
      scale: 1.05,
      duration: 0.15,
      ease: 'power2.out'
    });
  }
};
```

### Icon Button Animation

**Trigger:** Hover and click on icon buttons  
**Feel:** Light, responsive  
**Duration:** 100ms instant

```javascript
// icon-button-animation.js

const IconButtonAnimator = {
  /**
   * Hover - subtle background reveal
   */
  onHover(buttonElement) {
    return gsap.to(buttonElement, {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      scale: 1.05,
      duration: 0.1,
      ease: 'power2.out'
    });
  },
  
  /**
   * Hover out
   */
  onHoverOut(buttonElement) {
    return gsap.to(buttonElement, {
      backgroundColor: 'transparent',
      scale: 1,
      duration: 0.15,
      ease: 'power2.inOut'
    });
  },
  
  /**
   * Click - quick scale bounce
   */
  onClick(buttonElement) {
    const tl = gsap.timeline();
    
    tl.to(buttonElement, {
      scale: 0.9,
      duration: 0.08,
      ease: 'power2.in'
    })
    .to(buttonElement, {
      scale: 1.1,
      duration: 0.12,
      ease: 'apple.spring'
    })
    .to(buttonElement, {
      scale: 1,
      duration: 0.1,
      ease: 'power2.out'
    });
    
    return tl;
  },
  
  /**
   * Active/selected state
   */
  setSelected(buttonElement) {
    return gsap.to(buttonElement, {
      backgroundColor: 'rgba(0, 212, 255, 0.15)',
      scale: 1.02,
      duration: 0.15,
      ease: 'power2.out'
    });
  }
};
```

---

## 9. Loading Screens

### Initial Loading Screen

**Trigger:** App/page load  
**Feel:** Branded, informative but quick  
**Duration:** Until assets ready, min 800ms

```javascript
// initial-loading.js

/**
 * Initial loading screen animation
 * Shows progress, creates anticipation
 */

const InitialLoadingScreen = {
  container: null,
  progressBar: null,
  
  init() {
    this.container = document.querySelector('.loading-screen');
    this.progressBar = this.container?.querySelector('.loading-progress');
    
    if (!this.container) return;
    
    const tl = gsap.timeline();
    
    // Logo entrance
    const logo = this.container.querySelector('.loading-logo');
    if (logo) {
      tl.fromTo(logo,
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'apple.enter' }
      );
    }
    
    // Progress bar setup
    if (this.progressBar) {
      tl.fromTo(this.progressBar,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power2.out' },
        '-=0.2'
      );
    }
    
    // Pulsing dots
    const dots = this.container.querySelectorAll('.loading-dot');
    if (dots.length) {
      tl.to(dots, {
        opacity: 0.5,
        scale: 0.8,
        stagger: { each: 0.15, repeat: -1 },
        duration: 0.4,
        ease: 'sine.inOut'
      }, 0);
    }
  },
  
  /**
   * Update progress bar
   */
  setProgress(progress) {
    if (!this.progressBar) return;
    
    gsap.to(this.progressBar, {
      scaleX: progress,
      duration: 0.3,
      ease: 'power2.out'
    });
  },
  
  /**
   * Complete loading and exit
   */
  complete() {
    const tl = gsap.timeline({
      onComplete: () => {
        this.container.style.display = 'none';
      }
    });
    
    // Progress bar fill complete
    if (this.progressBar) {
      tl.to(this.progressBar, {
        scaleX: 1,
        duration: 0.2,
        ease: 'power2.out'
      });
    }
    
    // Logo pulse
    const logo = this.container.querySelector('.loading-logo');
    if (logo) {
      tl.to(logo, {
        scale: 1.1,
        duration: 0.2,
        ease: 'power2.out'
      })
      .to(logo, {
        opacity: 0,
        scale: 1.2,
        duration: 0.4,
        ease: 'apple.exit'
      });
    }
    
    // Container fade
    tl.to(this.container, {
      opacity: 0,
      duration: 0.5,
      ease: 'apple.smooth'
    }, '-=0.2');
    
    // Trigger world entrance
    tl.call(() => {
      document.dispatchEvent(new CustomEvent('loading-complete'));
    });
    
    return tl;
  }
};
```

### Skeleton Loading Animation

**Trigger:** Content loading within panels  
**Feel:** Smooth shimmer, not jarring  
**Duration:** Continuous shimmer

```css
/* skeleton-loading.css */

.skeleton {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.04) 0%,
    rgba(255, 255, 255, 0.08) 50%,
    rgba(255, 255, 255, 0.04) 100%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s ease-in-out infinite;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Skeleton shapes */
.skeleton-line {
  height: 14px;
  border-radius: 4px;
  margin-bottom: 8px;
}

.skeleton-line:last-child {
  width: 60%;
}

.skeleton-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.skeleton-card {
  border-radius: 12px;
  padding: 16px;
}
```

### Spinner Animation

**Trigger:** Short operations, button loading  
**Feel:** Light, non-blocking  
**Duration:** Continuous

```javascript
// spinner-animation.js

/**
 * Custom spinner animation
 * Elegant, not dizzying
 */

function createSpinner(container, options = {}) {
  const {
    size = 24,
    color = '#00d4ff',
    strokeWidth = 2.5,
    speed = 1
  } = options;
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 50 50');
  svg.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    animation: spinner-rotate ${1 / speed}s linear infinite;
  `;
  
  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  circle.setAttribute('cx', '25');
  circle.setAttribute('cy', '25');
  circle.setAttribute('r', '20');
  circle.setAttribute('fill', 'none');
  circle.setAttribute('stroke', color);
  circle.setAttribute('stroke-width', strokeWidth);
  circle.setAttribute('stroke-linecap', 'round');
  circle.style.cssText = `
    stroke-dasharray: 80;
    stroke-dashoffset: 60;
    animation: spinner-dash ${1.5 / speed}s ease-in-out infinite;
  `;
  
  svg.appendChild(circle);
  container.appendChild(svg);
  
  // Add keyframes if not exists
  if (!document.querySelector('#spinner-keyframes')) {
    const style = document.createElement('style');
    style.id = 'spinner-keyframes';
    style.textContent = `
      @keyframes spinner-rotate {
        100% { transform: rotate(360deg); }
      }
      @keyframes spinner-dash {
        0% { stroke-dashoffset: 80; }
        50% { stroke-dashoffset: 20; }
        100% { stroke-dashoffset: 80; }
      }
    `;
    document.head.appendChild(style);
  }
  
  return svg;
}
```

### Progress Ring Animation

**Trigger:** Download/upload progress  
**Feel:** Satisfying fill  
**Duration:** Updates smoothly

```javascript
// progress-ring.js

/**
 * Circular progress indicator
 * Used for loading states, skill levels
 */

class ProgressRing {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      size: options.size || 48,
      strokeWidth: options.strokeWidth || 4,
      color: options.color || '#00d4ff',
      trackColor: options.trackColor || 'rgba(255, 255, 255, 0.1)',
      ...options
    };
    
    this.progress = 0;
    this.createRing();
  }
  
  createRing() {
    const { size, strokeWidth, color, trackColor } = this.options;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    
    this.element.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      position: relative;
    `;
    
    this.element.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}">
        <circle
          class="progress-track"
          cx="${size/2}"
          cy="${size/2}"
          r="${radius}"
          fill="none"
          stroke="${trackColor}"
          stroke-width="${strokeWidth}"
        />
        <circle
          class="progress-fill"
          cx="${size/2}"
          cy="${size/2}"
          r="${radius}"
          fill="none"
          stroke="${color}"
          stroke-width="${strokeWidth}"
          stroke-linecap="round"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${circumference}"
          transform="rotate(-90 ${size/2} ${size/2})"
        />
      </svg>
      <div class="progress-label" style="
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${size * 0.25}px;
        font-weight: 600;
        color: #f1f5f9;
      "></div>
    `;
    
    this.progressFill = this.element.querySelector('.progress-fill');
    this.progressLabel = this.element.querySelector('.progress-label');
    this.circumference = circumference;
  }
  
  setProgress(value, animated = true) {
    const offset = this.circumference * (1 - value / 100);
    this.progress = value;
    
    if (animated) {
      gsap.to(this.progressFill, {
        strokeDashoffset: offset,
        duration: 0.4,
        ease: 'power2.out'
      });
    } else {
      gsap.set(this.progressFill, { strokeDashoffset: offset });
    }
    
    this.progressLabel.textContent = `${Math.round(value)}%`;
  }
}
```

---

## 10. Building Entry Animations

### Cinematic Building Entry

**Trigger:** Player enters building zone  
**Feel:** Dramatic reveal, like entering a museum gallery  
**Duration:** 1200ms cinematic

```javascript
// building-entry.js

/**
 * Cinematic building entry animation
 * Orchestrates camera, lighting, and UI elements
 */

class BuildingEntryAnimator {
  constructor() {
    this.timeline = null;
  }
  
  /**
   * Execute full building entry sequence
   */
  enter(buildingData, options = {}) {
    const {
      buildingType = 'default',
      skipIntro = false
    } = options;
    
    this.timeline = gsap.timeline();
    
    if (skipIntro) {
      // Skip cinematic, go straight to content
      this.showContent(buildingData);
      return this.timeline;
    }
    
    // Phase 1: Approach
    this.phaseApproach(buildingData);
    
    // Phase 2: Entry
    this.phaseEntry(buildingData);
    
    // Phase 3: Content reveal
    this.phaseContentReveal(buildingData);
    
    return this.timeline;
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 1: APPROACH
  // ══════════════════════════════════════════════════════════════
  
  phaseApproach(buildingData) {
    // Camera pulls back slightly
    this.timeline.to('.camera', {
      z: '+=5',
      duration: 0.4,
      ease: 'power2.in'
    }, 0);
    
    // Building entrance glow intensifies
    const entrance = document.querySelector('.building-entrance');
    if (entrance) {
      this.timeline.to(entrance, {
        glowIntensity: 1.5,
        duration: 0.5,
        ease: 'power2.out'
      }, 0);
    }
    
    // Fade transition overlay
    let overlay = document.querySelector('.entry-overlay');
    if (!overlay) {
      overlay = this.createOverlay('entry-overlay');
    }
    
    this.timeline.to(overlay, {
      opacity: 0.3,
      duration: 0.5,
      ease: 'power2.out'
    }, 0.2);
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 2: ENTRY
  // ══════════════════════════════════════════════════════════════
  
  phaseEntry(buildingData) {
    const tl = gsap.timeline();
    
    // Camera dolly through entrance
    tl.to('.camera', {
      z: '-=8',
      duration: 0.8,
      ease: 'power3.inOut'
    }, 0);
    
    // Vignette effect
    const vignette = document.querySelector('.vignette-effect');
    if (vignette) {
      tl.fromTo(vignette,
        { opacity: 0 },
        { opacity: 0.4, duration: 0.6, ease: 'power2.out' },
        0
      );
    }
    
    // Transition to interior lighting
    const lighting = document.querySelector('.interior-lighting');
    if (lighting) {
      tl.to(lighting, {
        intensity: 1.2,
        duration: 0.5,
        ease: 'power2.inOut'
      }, 0.3);
    }
    
    // Overlay clears
    tl.to('.entry-overlay', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, 0.5);
    
    this.timeline.add(tl, 0.4);
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 3: CONTENT REVEAL
  // ══════════════════════════════════════════════════════════════
  
  phaseContentReveal(buildingData) {
    // Panel slides in
    const panel = document.querySelector('.building-panel');
    if (panel) {
      this.timeline.fromTo(panel,
        { x: 80, opacity: 0, scale: 0.97 },
        { x: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'apple.smooth' },
        0.8
      );
    }
    
    // Content stagger
    const content = panel?.querySelectorAll('.reveal-on-entry');
    if (content?.length) {
      this.timeline.fromTo(content,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.4, ease: 'apple.enter' },
        1.0
      );
    }
    
    // Building-specific accent animation
    this.animateBuildingAccent(buildingData.type);
  }
  
  /**
   * Building-specific accent animations
   */
  animateBuildingAccent(type) {
    const accents = {
      'hall-of-origins': () => {
        // Warm amber particles
        this.timeline.fromTo('.accent-particles',
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' },
          1.2
        );
      },
      'ai-research-lab': () => {
        // Cyan data streams
        this.timeline.fromTo('.data-streams',
          { strokeDashoffset: 1000 },
          { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' },
          1.0
        );
      },
      'innovation-center': () => {
        // Gradient pulse
        this.timeline.fromTo('.gradient-accent',
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power2.out' },
          1.1
        );
      },
      'achievement-center': () => {
        // Gold shimmer
        this.timeline.fromTo('.gold-accent',
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'apple.spring' },
          1.2
        );
      }
    };
    
    if (accents[type]) {
      accents[type]();
    }
  }
  
  /**
   * Exit animation (reverse of entry)
   */
  exit() {
    const tl = gsap.timeline({
      onComplete: () => {
        document.dispatchEvent(new CustomEvent('building-exit-complete'));
      }
    });
    
    // Panel exits
    tl.to('.building-panel', {
      x: 80,
      opacity: 0,
      scale: 0.97,
      duration: 0.3,
      ease: 'apple.exit'
    }, 0);
    
    // Camera pulls back
    tl.to('.camera', {
      z: '+=10',
      duration: 0.6,
      ease: 'power3.inOut'
    }, 0.1);
    
    // Overlay fade
    tl.to('.exit-overlay', {
      opacity: 0.6,
      duration: 0.4,
      ease: 'power2.in'
    }, 0.2);
    
    tl.to('.exit-overlay', {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, 0.8);
    
    return tl;
  }
  
  /**
   * Create transition overlay element
   */
  createOverlay(className) {
    const overlay = document.createElement('div');
    overlay.className = className;
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: #0a0f1a;
      z-index: 9998;
      pointer-events: none;
      opacity: 0;
    `;
    document.body.appendChild(overlay);
    return overlay;
  }
}

export const buildingEntryAnimator = new BuildingEntryAnimator();
```

---

## 11. Achievement Unlock Animations

### Achievement Unlock Sequence

**Trigger:** Player unlocks achievement  
**Feel:** Celebratory, memorable, worthy of the achievement  
**Duration:** 1200ms epic

```javascript
// achievement-unlock.js

/**
 * Achievement unlock animation system
 * Celebrates accomplishments with satisfying fanfare
 */

class AchievementUnlockAnimator {
  constructor() {
    this.isUnlocking = false;
  }
  
  /**
   * Play full achievement unlock sequence
   */
  unlock(achievement, options = {}) {
    if (this.isUnlocking) return;
    this.isUnlocking = true;
    
    const container = this.createUnlockContainer();
    const tl = gsap.timeline({
      onComplete: () => {
        this.cleanup(container);
        this.isUnlocking = false;
        document.dispatchEvent(new CustomEvent('achievement-unlock-complete'));
      }
    });
    
    // Phase 1: Screen flash (subtle)
    this.phaseFlash(tl);
    
    // Phase 2: Badge entrance
    this.phaseBadgeEntrance(tl, achievement, container);
    
    // Phase 3: Text reveal
    this.phaseTextReveal(tl, achievement);
    
    // Phase 4: Particle celebration
    this.phaseParticles(tl, achievement.type);
    
    // Phase 5: Auto-dismiss
    tl.to(container, {
      opacity: 0,
      scale: 0.9,
      duration: 0.4,
      ease: 'apple.exit'
    }, '+=3'); // Show for 3 seconds before fading
    
    return tl;
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 1: FLASH
  // ══════════════════════════════════════════════════════════════
  
  phaseFlash(timeline) {
    const flash = document.createElement('div');
    flash.className = 'achievement-flash';
    flash.style.cssText = `
      position: fixed;
      inset: 0;
      background: white;
      opacity: 0;
      pointer-events: none;
      z-index: 10000;
    `;
    document.body.appendChild(flash);
    
    timeline.to(flash, {
      opacity: 0.15,
      duration: 0.1,
      ease: 'power2.out'
    }, 0)
    .to(flash, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    }, 0.1);
    
    setTimeout(() => flash.remove(), 500);
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 2: BADGE ENTRANCE
  // ══════════════════════════════════════════════════════════════
  
  phaseBadgeEntrance(timeline, achievement, container) {
    const badge = container.querySelector('.achievement-badge');
    
    // Initial state - off screen, small
    gsap.set(badge, {
      y: 100,
      scale: 0.5,
      opacity: 0,
      rotation: -10
    });
    
    // Main entrance with bounce
    timeline.to(badge, {
      y: 0,
      scale: 1,
      opacity: 1,
      rotation: 0,
      duration: 0.6,
      ease: 'apple.bounce'
    }, 0.2);
    
    // Badge glow pulse
    const glow = badge.querySelector('.badge-glow');
    if (glow) {
      timeline.fromTo(glow,
        { scale: 0.8, opacity: 0 },
        { scale: 1.2, opacity: 0.6, duration: 0.4, ease: 'power2.out' },
        0.5
      )
      .to(glow, {
        scale: 1,
        opacity: 0.4,
        duration: 0.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: 3
      }, 0.9);
    }
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 3: TEXT REVEAL
  // ══════════════════════════════════════════════════════════════
  
  phaseTextReveal(timeline, achievement) {
    const title = document.querySelector('.achievement-title');
    const subtitle = document.querySelector('.achievement-subtitle');
    
    if (title) {
      timeline.fromTo(title,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: 'apple.enter' },
        0.6
      );
    }
    
    if (subtitle) {
      timeline.fromTo(subtitle,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'apple.enter' },
        0.75
      );
    }
    
    // Achievement type label
    const label = document.querySelector('.achievement-label');
    if (label) {
      timeline.fromTo(label,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(3)' },
        0.9
      );
    }
  }
  
  // ══════════════════════════════════════════════════════════════
  // PHASE 4: PARTICLES
  // ══════════════════════════════════════════════════════════════
  
  phaseParticles(timeline, type) {
    const colors = this.getParticleColors(type);
    const container = document.querySelector('.achievement-container');
    
    // Create particle burst
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'achievement-particle';
      particle.style.cssText = `
        position: absolute;
        width: ${4 + Math.random() * 6}px;
        height: ${4 + Math.random() * 6}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%;
        left: 50%;
        top: 40%;
        opacity: 0;
      `;
      container.appendChild(particle);
      
      const angle = (Math.PI * 2 / 20) * i;
      const distance = 80 + Math.random() * 60;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      
      timeline.to(particle, {
        x,
        y,
        opacity: 1,
        scale: 0,
        duration: 0.8 + Math.random() * 0.4,
        ease: 'power2.out'
      }, 0.7);
      
      timeline.to(particle, {
        opacity: 0,
        duration: 0.3
      }, 1.3);
    }
  }
  
  /**
   * Get particle colors based on achievement type
   */
  getParticleColors(type) {
    const colorMap = {
      award: ['#FFD700', '#FFA500', '#FFEC8B'], // Gold tones
      certificate: ['#00D4FF', '#00BFFF', '#87CEEB'], // Blue tones
      competition: ['#9B59B6', '#E74C3C', '#F39C12'], // Purple/red tones
      internship: ['#27AE60', '#2ECC71', '#A8E6CF'], // Green tones
      publication: ['#00D4FF', '#9B59B6', '#E91E63'] // Cyan/magenta tones
    };
    
    return colorMap[type] || colorMap.award;
  }
  
  /**
   * Create unlock container
   */
  createUnlockContainer() {
    const container = document.createElement('div');
    container.className = 'achievement-container';
    container.innerHTML = `
      <div class="achievement-backdrop"></div>
      <div class="achievement-content">
        <div class="achievement-badge">
          <div class="badge-glow"></div>
          <div class="badge-icon"></div>
        </div>
        <div class="achievement-label">ACHIEVEMENT UNLOCKED</div>
        <div class="achievement-title">${this.currentAchievement?.title || 'Achievement'}</div>
        <div class="achievement-subtitle">${this.currentAchievement?.description || ''}</div>
      </div>
    `;
    container.style.cssText = `
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      pointer-events: none;
    `;
    
    document.body.appendChild(container);
    return container;
  }
  
  /**
   * Cleanup after animation
   */
  cleanup(container) {
    gsap.to(container, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => container.remove()
    });
  }
}

export const achievementAnimator = new AchievementUnlockAnimator();
```

### Achievement Badge Hover Animation

**Trigger:** Hovering over earned achievement  
**Feel:** Proud, premium  
**Duration:** 200ms normal

```javascript
// achievement-badge-hover.js

const AchievementBadgeAnimator = {
  /**
   * Hover on earned achievement
   */
  onHover(badgeElement) {
    const tl = gsap.timeline();
    
    // Lift
    tl.to(badgeElement, {
      y: -8,
      scale: 1.05,
      duration: 0.2,
      ease: 'power2.out'
    });
    
    // Glow intensify
    const glow = badgeElement.querySelector('.badge-glow');
    if (glow) {
      tl.to(glow, {
        opacity: 0.8,
        scale: 1.1,
        duration: 0.2
      }, 0);
    }
    
    // Subtle rotation
    tl.to(badgeElement, {
      rotation: 2,
      duration: 0.3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 1
    }, 0);
    
    return tl;
  },
  
  /**
   * Hover out
   */
  onHoverOut(badgeElement) {
    return gsap.to(badgeElement, {
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.25,
      ease: 'apple.smooth'
    });
  },
  
  /**
   * Locked achievement hover
   */
  onLockedHover(badgeElement) {
    return gsap.to(badgeElement, {
      opacity: 0.7,
      duration: 0.15
    });
  }
};
```

---

## 12. Ambient UI Effects

### Floating Particles Effect

**Trigger:** Continuous ambient  
**Feel:** Living world, subtle magic  
**Duration:** 8s loop

```javascript
// ambient-particles.js

/**
 * Ambient floating particles
 * Creates sense of life without distraction
 */

class AmbientParticles {
  constructor(container, options = {}) {
    this.container = container;
    this.options = {
      count: options.count || 30,
      color: options.color || 'rgba(255, 255, 255, 0.3)',
      size: options.size || { min: 2, max: 5 },
      speed: options.speed || { min: 20, max: 40 },
      area: options.area || { width: '100%', height: '100%' },
      ...options
    };
    
    this.particles = [];
    this.isRunning = false;
  }
  
  /**
   * Initialize particles
   */
  init() {
    const { count, color, size } = this.options;
    
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'ambient-particle';
      particle.style.cssText = `
        position: absolute;
        width: ${size.min + Math.random() * (size.max - size.min)}px;
        height: ${size.min + Math.random() * (size.max - size.min)}px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        will-change: transform, opacity;
      `;
      
      this.container.appendChild(particle);
      this.particles.push({
        element: particle,
        x: Math.random() * 100,
        y: Math.random() * 100,
        speedX: (Math.random() - 0.5) * 2,
        speedY: -1 - Math.random(),
        opacity: 0.2 + Math.random() * 0.4
      });
    }
    
    return this;
  }
  
  /**
   * Start animation loop
   */
  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.animate();
    return this;
  }
  
  /**
   * Animation loop using requestAnimationFrame
   */
  animate() {
    if (!this.isRunning) return;
    
    const { speed, area } = this.options;
    const duration = 8000; // 8 second base loop
    
    this.particles.forEach((particle, index) => {
      const offset = (index / this.particles.length) * duration;
      const progress = ((Date.now() + offset) % duration) / duration;
      
      // Sinusoidal movement
      const x = particle.x + Math.sin(progress * Math.PI * 2) * 10 * particle.speedX;
      const y = (progress * 100 + particle.y) % 100;
      
      gsap.set(particle.element, {
        x: `${x}%`,
        y: `${y}%`,
        opacity: particle.opacity * (0.5 + Math.sin(progress * Math.PI) * 0.5)
      });
    });
    
    requestAnimationFrame(() => this.animate());
  }
  
  /**
   * Stop animation
   */
  stop() {
    this.isRunning = false;
    return this;
  }
  
  /**
   * Cleanup
   */
  destroy() {
    this.stop();
    this.particles.forEach(p => p.element.remove());
    this.particles = [];
  }
}
```

### Glow Pulse Effect

**Trigger:** Ambient, highlight important elements  
**Feel:** Breathing, alive  
**Duration:** 3s loop

```javascript
// glow-pulse.js

/**
 * Subtle glow pulse animation
 * Used for: interactive highlights, active states
 */

function createGlowPulse(element, options = {}) {
  const {
    color = 'rgba(0, 212, 255, 0.4)',
    minOpacity = 0.3,
    maxOpacity = 0.7,
    minScale = 0.95,
    maxScale = 1.05,
    duration = 3
  } = options;
  
  // Create glow overlay
  const glow = document.createElement('div');
  glow.className = 'glow-pulse';
  glow.style.cssText = `
    position: absolute;
    inset: -10px;
    background: radial-gradient(circle, ${color} 0%, transparent 70%);
    border-radius: inherit;
    pointer-events: none;
    opacity: ${minOpacity};
    filter: blur(10px);
  `;
  
  element.style.position = 'relative';
  element.appendChild(glow);
  
  // Animate
  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  tl.to(glow, {
    opacity: maxOpacity,
    scale: maxScale,
    duration: duration / 2,
    ease: 'sine.inOut'
  })
  .to(glow, {
    opacity: minOpacity,
    scale: minScale,
    duration: duration / 2,
    ease: 'sine.inOut'
  });
  
  return {
    stop: () => tl.kill(),
    destroy: () => {
      tl.kill();
      glow.remove();
    }
  };
}
```

### Shimmer Effect

**Trigger:** Premium loading, decorative  
**Feel:** Luxurious, like brushed metal  
**Duration:** 2s loop per element

```javascript
// shimmer-effect.js

/**
 * Premium shimmer animation
 * Creates luxurious loading/delight effect
 */

function createShimmer(element, options = {}) {
  const {
    color = 'rgba(255, 255, 255, 0.1)',
    duration = 2,
    direction = 'right' // 'right' | 'down'
  } = options;
  
  // Create shimmer overlay
  const shimmer = document.createElement('div');
  shimmer.className = 'shimmer-effect';
  
  const angle = direction === 'right' ? 'to right' : 'to bottom';
  shimmer.style.cssText = `
    position: absolute;
    inset: 0;
    background: linear-gradient(
      ${angle},
      transparent 0%,
      ${color} 50%,
      transparent 100%
    );
    background-size: 200% 100%;
    pointer-events: none;
    border-radius: inherit;
  `;
  
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(shimmer);
  
  // Animate
  gsap.set(shimmer, { x: '-100%' });
  const tl = gsap.timeline({ repeat: -1 });
  tl.to(shimmer, {
    x: '100%',
    duration: duration,
    ease: 'power2.inOut'
  });
  
  return {
    stop: () => tl.kill(),
    destroy: () => {
      tl.kill();
      shimmer.remove();
    }
  };
}
```

### Parallax Effect

**Trigger:** Depth on scroll/hover  
**Feel:** Dimensional, premium  
**Duration:** Real-time response

```javascript
// parallax-effect.js

/**
 * Subtle parallax for depth
 * Creates premium layered feel
 */

const ParallaxController = {
  layers: [],
  sensitivity: 0.05,
  
  /**
   * Add element to parallax tracking
   */
  add(element, options = {}) {
    const {
      depth = 0.5, // 0 = no movement, 1 = full movement
      maxOffset = 20 // pixels
    } = options;
    
    const layer = {
      element,
      depth,
      maxOffset,
      baseTransform: gsap.getProperty(element, 'y') || 0
    };
    
    this.layers.push(layer);
    
    // Mouse move handler
    const onMouseMove = (e) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const x = (e.clientX - centerX) / centerX;
      const y = (e.clientY - centerY) / centerY;
      
      gsap.to(element, {
        x: x * maxOffset * depth,
        y: y * maxOffset * depth,
        duration: 0.5,
        ease: 'power2.out'
      });
    };
    
    document.addEventListener('mousemove', onMouseMove);
    layer.cleanup = () => document.removeEventListener('mousemove', onMouseMove);
    
    return layer;
  },
  
  /**
   * Remove element from tracking
   */
  remove(layer) {
    const index = this.layers.indexOf(layer);
    if (index > -1) {
      this.layers.splice(index, 1);
      layer.cleanup?.();
    }
  },
  
  /**
   * Cleanup all
   */
  destroy() {
    this.layers.forEach(layer => layer.cleanup?.());
    this.layers = [];
  }
};
```

### Subtle Float Animation

**Trigger:** Ambient, decorative elements  
**Feel:** Weightless, ethereal  
**Duration:** 4s loop, staggered

```javascript
// float-animation.js

/**
 * Gentle floating animation
 * Creates sense of weightlessness
 */

function createFloat(element, options = {}) {
  const {
    yAmount = 10,
    xAmount = 0,
    rotationAmount = 2,
    duration = 4,
    delay = 0
  } = options;
  
  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  
  tl.to(element, {
    y: -yAmount,
    x: xAmount,
    rotation: rotationAmount,
    duration: duration / 2,
    ease: 'sine.inOut',
    delay
  })
  .to(element, {
    y: yAmount,
    x: -xAmount,
    rotation: -rotationAmount,
    duration: duration / 2,
    ease: 'sine.inOut'
  });
  
  return {
    pause: () => tl.pause(),
    resume: () => tl.resume(),
    reverse: () => tl.reverse(),
    kill: () => tl.kill()
  };
}

/**
 * Staggered float for groups
 */
function createStaggeredFloat(container, childSelector, options = {}) {
  const {
    yAmount = 8,
    duration = 4,
    stagger = 0.3
  } = options;
  
  const children = container.querySelectorAll(childSelector);
  const floats = [];
  
  children.forEach((child, index) => {
    floats.push(createFloat(child, {
      ...options,
      duration: duration + Math.random() * 2,
      delay: index * stagger
    }));
  });
  
  return {
    pause: () => floats.forEach(f => f.pause()),
    resume: () => floats.forEach(f => f.resume()),
    kill: () => floats.forEach(f => f.kill())
  };
}
```

---

## 13. Animation Performance Rules

### Golden Rules

1. **Use `transform` and `opacity` only**
   - These are GPU-accelerated
   - Never animate `width`, `height`, `top`, `left`, `margin`, `padding`
   - Use `scale` instead of `width/height`, `translateX/Y` instead of `left/top`

2. **Batch DOM reads and writes**
   ```javascript
   // BAD - Forces layout thrashing
   elements.forEach(el => {
     const top = el.offsetTop;
     el.style.top = top + 10 + 'px';
   });
   
   // GOOD - Batch reads, then writes
   const tops = elements.map(el => el.offsetTop);
   elements.forEach((el, i) => {
     el.style.top = tops[i] + 10 + 'px';
   });
   ```

3. **Use `will-change` sparingly**
   ```javascript
   // Add before animation
   element.style.willChange = 'transform, opacity';
   
   // Animate...
   
   // Remove after animation
   element.style.willChange = 'auto';
   ```

4. **Target 60fps always**
   - Use `gsap.ticker` for frame-synced updates
   - Avoid `setInterval` for animations
   - Use `requestAnimationFrame` directly when needed

5. **Test on low-end devices**
   - Reduce particle counts on mobile
   - Simplify animations
   - Disable ambient effects on low power mode

### Performance Checklist

```javascript
// performance-check.js

const AnimationPerformance = {
  /**
   * Check if device can handle complex animations
   */
  canHandleComplexAnimations() {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    
    // Check for low power mode (macOS)
    if (navigator.getBattery) {
      navigator.getBattery().then(battery => {
        if (battery.level < 0.2 && !battery.charging) {
          return false;
        }
      });
    }
    
    // Check hardware concurrency
    if (navigator.hardwareConcurrency < 4) {
      return false;
    }
    
    return true;
  },
  
  /**
   * Get device tier for animation complexity
   */
  getDeviceTier() {
    if (!this.canHandleComplexAnimations()) return 'minimal';
    
    const cores = navigator.hardwareConcurrency || 2;
    if (cores >= 8) return 'high';
    if (cores >= 4) return 'medium';
    return 'low';
  },
  
  /**
   * Get animation config based on device
   */
  getAnimationConfig() {
    const tier = this.getDeviceTier();
    
    const configs = {
      high: {
        particleCount: 30,
        shadowComplexity: 'full',
        ambientEnabled: true,
        parallaxEnabled: true
      },
      medium: {
        particleCount: 15,
        shadowComplexity: 'simplified',
        ambientEnabled: true,
        parallaxEnabled: true
      },
      low: {
        particleCount: 5,
        shadowComplexity: 'none',
        ambientEnabled: false,
        parallaxEnabled: false
      },
      minimal: {
        particleCount: 0,
        shadowComplexity: 'none',
        ambientEnabled: false,
        parallaxEnabled: false
      }
    };
    
    return configs[tier];
  }
};
```

---

## 14. Accessibility & Reduced Motion

### Reduced Motion Implementation

```javascript
// reduced-motion.js

/**
 * Respect user's motion preferences
 */

const ReducedMotion = {
  preference: null,
  
  /**
   * Check if user prefers reduced motion
   */
  checkPreference() {
    this.preference = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return this.preference;
  },
  
  /**
   * Listen for preference changes
   */
  watch() {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', (e) => {
      this.preference = e.matches;
      document.dispatchEvent(new CustomEvent('motion-preference-change', {
        detail: { reduced: e.matches }
      }));
    });
  },
  
  /**
   * Should we animate?
   */
  shouldAnimate() {
    if (this.preference === null) {
      this.checkPreference();
    }
    return !this.preference;
  },
  
  /**
   * Get duration multiplier for reduced motion
   */
  getDurationMultiplier() {
    return this.shouldAnimate() ? 1 : 0.01; // Near-instant
  },
  
  /**
   * Animate with reduced motion support
   */
  animate(element, props, options = {}) {
    if (!this.shouldAnimate()) {
      // Apply final state instantly
      gsap.set(element, props);
      return;
    }
    
    return gsap.to(element, props, options);
  }
};

// Initialize
ReducedMotion.watch();

// Export
export { ReducedMotion };
```

### Animation with Reduced Motion Fallback

```javascript
// animation-with-fallback.js

/**
 * Example: Panel open with reduced motion support
 */

function openPanelWithMotion(panelElement) {
  const shouldReduce = !ReducedMotion.shouldAnimate();
  
  if (shouldReduce) {
    // Instant open
    gsap.set(panelElement, {
      opacity: 1,
      x: 0,
      display: 'flex'
    });
    return;
  }
  
  // Normal animation
  return gsap.to(panelElement, {
    opacity: 1,
    x: 0,
    display: 'flex',
    duration: 0.35,
    ease: 'apple.smooth'
  });
}
```

### CSS Reduced Motion

```css
/* reduced-motion.css */

/* Apply when user prefers reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  
  /* Preserve functional animations */
  .loading-spinner,
  .progress-indicator {
    animation-duration: 1s !important;
  }
}
```

---

## 15. GSAP Utility Library

### Animation Utility Functions

```javascript
// gsap-utils.js

/**
 * Shared GSAP utility functions
 * Reusable animation patterns
 */

export const AnimationUtils = {
  // ══════════════════════════════════════════════════════════════
  // SEQUENCE HELPERS
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Staggered fade in
   */
  fadeInStagger(elements, options = {}) {
    const {
      duration = 0.3,
      stagger = 0.08,
      delay = 0,
      y = 20,
      ease = 'apple.enter'
    } = options;
    
    return gsap.fromTo(elements,
      { y, opacity: 0 },
      { y: 0, opacity: 1, duration, stagger, delay, ease }
    );
  },
  
  /**
   * Staggered fade out
   */
  fadeOutStagger(elements, options = {}) {
    const {
      duration = 0.2,
      stagger = 0.05,
      delay = 0,
      y = -10,
      ease = 'apple.exit'
    } = options;
    
    return gsap.to(elements, {
      y,
      opacity: 0,
      duration,
      stagger,
      delay,
      ease
    });
  },
  
  /**
   * Scale in (for modals, cards)
   */
  scaleIn(element, options = {}) {
    const {
      duration = 0.35,
      delay = 0,
      scale = 0.95,
      ease = 'apple.smooth'
    } = options;
    
    gsap.set(element, { scale, opacity: 0, display: 'flex' });
    
    return gsap.to(element, {
      scale: 1,
      opacity: 1,
      duration,
      delay,
      ease
    });
  },
  
  /**
   * Scale out
   */
  scaleOut(element, options = {}) {
    const {
      duration = 0.25,
      scale = 0.95,
      ease = 'apple.exit'
    } = options;
    
    return gsap.to(element, {
      scale,
      opacity: 0,
      duration,
      ease,
      onComplete: () => {
        gsap.set(element, { display: 'none' });
      }
    });
  },
  
  // ══════════════════════════════════════════════════════════════
  // ENTRANCE HELPERS
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Slide in from direction
   */
  slideIn(element, direction = 'right', options = {}) {
    const {
      duration = 0.35,
      distance = 60,
      ease = 'apple.smooth'
    } = options;
    
    const fromValues = {
      right: { x: distance },
      left: { x: -distance },
      top: { y: -distance },
      bottom: { y: distance }
    };
    
    gsap.set(element, { ...fromValues[direction], opacity: 0 });
    
    return gsap.to(element, {
      ...fromValues[direction],
      opacity: 1,
      duration,
      ease
    });
  },
  
  /**
   * Slide out to direction
   */
  slideOut(element, direction = 'right', options = {}) {
    const {
      duration = 0.25,
      distance = 60,
      ease = 'apple.exit'
    } = options;
    
    const toValues = {
      right: { x: distance },
      left: { x: -distance },
      top: { y: -distance },
      bottom: { y: distance }
    };
    
    return gsap.to(element, {
      ...toValues[direction],
      opacity: 0,
      duration,
      ease,
      onComplete: () => {
        gsap.set(element, { display: 'none' });
      }
    });
  },
  
  // ══════════════════════════════════════════════════════════════
  // EFFECT HELPERS
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Typewriter text effect
   */
  typewriter(element, text, options = {}) {
    const {
      duration = 0.05,
      startDelay = 0
    } = options;
    
    element.textContent = '';
    const chars = text.split('');
    
    const tl = gsap.timeline({ delay: startDelay });
    
    chars.forEach((char, i) => {
      tl.call(() => {
        element.textContent += char;
      }, null, i * duration);
    });
    
    return tl;
  },
  
  /**
   * Counter animation (for numbers)
   */
  counter(element, endValue, options = {}) {
    const {
      duration = 1,
      startValue = 0,
      ease = 'power2.out',
      decimals = 0,
      prefix = '',
      suffix = ''
    } = options;
    
    const obj = { value: startValue };
    
    return gsap.to(obj, {
      value: endValue,
      duration,
      ease,
      onUpdate: () => {
        element.textContent = prefix + obj.value.toFixed(decimals) + suffix;
      }
    });
  },
  
  /**
   * Ripple effect
   */
  ripple(element, options = {}) {
    const {
      color = 'rgba(255, 255, 255, 0.3)',
      duration = 0.6,
      scale = 2
    } = options;
    
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      width: 20px;
      height: 20px;
      background: ${color};
      border-radius: 50%;
      pointer-events: none;
      transform: translate(-50%, -50%);
      left: ${rect.width / 2}px;
      top: ${rect.height / 2}px;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    const tl = gsap.timeline({
      onComplete: () => ripple.remove()
    });
    
    tl.fromTo(ripple,
      { scale: 0, opacity: 1 },
      { scale, opacity: 0, duration, ease: 'power2.out' }
    );
    
    return tl;
  },
  
  // ══════════════════════════════════════════════════════════════
  // STATE HELPERS
  // ══════════════════════════════════════════════════════════════
  
  /**
   * Toggle visibility with animation
   */
  toggle(element, show = !this.isVisible(element)) {
    if (show) {
      return this.slideIn(element, 'right');
    } else {
      return this.slideOut(element, 'right');
    }
  },
  
  /**
   * Check if element is visible
   */
  isVisible(element) {
    const opacity = gsap.getProperty(element, 'opacity');
    const display = gsap.getProperty(element, 'display');
    return opacity > 0 && display !== 'none';
  },
  
  /**
   * Kill all animations on element
   */
  killAll(element) {
    gsap.killTweensOf(element);
    gsap.set(element, { clearProps: 'all' });
  }
};
```

### GSAP Context for React/Component Cleanup

```javascript
// gsap-context.js

/**
 * GSAP Context for proper cleanup
 * Prevents memory leaks in SPAs
 */

class AnimationContext {
  constructor() {
    this.contexts = new Map();
  }
  
  /**
   * Create scoped context for component
   */
  create(componentId) {
    const ctx = gsap.context(() => {}, document.body);
    this.contexts.set(componentId, ctx);
    return ctx;
  }
  
  /**
   * Add animation to context
   */
  add(componentId, animation) {
    const ctx = this.contexts.get(componentId);
    if (ctx) {
      ctx.add(animation);
    }
  }
  
  /**
   * Revert all animations in context
   */
  revert(componentId) {
    const ctx = this.contexts.get(componentId);
    if (ctx) {
      ctx.revert();
      this.contexts.delete(componentId);
    }
  }
  
  /**
   * Revert all contexts (on page unload)
   */
  revertAll() {
    this.contexts.forEach(ctx => ctx.revert());
    this.contexts.clear();
  }
}

// Singleton instance
export const animationContext = new AnimationContext();

// Auto-cleanup on page unload
window.addEventListener('beforeunload', () => {
  animationContext.revertAll();
});
```

---

## Quick Reference Card

```
╔═══════════════════════════════════════════════════════════════════════════╗
║                    MOTION DESIGN QUICK REFERENCE                        ║
╠═══════════════════════════════════════════════════════════════════════════╣
║                                                                           ║
║  DURATIONS                                                                ║
║  ─────────────────────────────────────────────────────────────────────   ║
║  Instant    100ms    Focus rings, immediate feedback                     ║
║  Fast       150ms    Hover states, micro-interactions                    ║
║  Normal     250ms    State changes, button clicks                        ║
║  Slow       350ms    Panel transitions, modal animations                  ║
║  Dramatic   500ms    Camera movements, major reveals                     ║
║  Cinematic  800ms    Building entries, loading screens                   ║
║  Epic      1200ms    Achievement unlocks, celebrations                   ║
║                                                                           ║
║  EASINGS                                                                   ║
║  ─────────────────────────────────────────────────────────────────────   ║
║  apple.smooth    Default transitions        (0.25, 0.1, 0.25, 1)          ║
║  apple.enter     Elements appearing        (0, 0, 0.2, 1)                ║
║  apple.exit      Elements leaving          (0.4, 0, 1, 1)                ║
║  apple.spring    Playful bounce            (0.34, 1.56, 0.64, 1)         ║
║  apple.bounce    Extra playful              (0.68, -0.55, 0.265, 1.55)    ║
║                                                                           ║
║  ANIMATION RULES                                                          ║
║  ─────────────────────────────────────────────────────────────────────   ║
║  ✦ Only animate transform and opacity                                    ║
║  ✦ Batch DOM reads before writes                                          ║
║  ✦ Use will-change sparingly, remove after animation                      ║
║  ✦ Always respect prefers-reduced-motion                                 ║
║  ✦ Target 60fps — dropped frames are unacceptable                        ║
║                                                                           ║
║  KEY SEQUENCES                                                           ║
║  ─────────────────────────────────────────────────────────────────────   ║
║  Panel Open:    backdrop (200ms) → slide (300ms) → stagger (100ms each)   ║
║  Panel Close:   content (100ms) → slide (200ms) → backdrop (150ms)       ║
║  Building Entry: approach (400ms) → dolly (600ms) → content (500ms)       ║
║  Achievement:   flash (100ms) → badge (600ms) → text (400ms) → hold     ║
║                                                                           ║
║  PERFORMANCE CHECKLIST                                                    ║
║  ─────────────────────────────────────────────────────────────────────   ║
║  □ Tested on integrated graphics                                         ║
║  □ No layout thrashing                                                   ║
║  □ Animations are interruptible                                         ║
║  □ Reduced motion mode works                                             ║
║  □ Memory leaks prevented (GSAP contexts)                                ║
║                                                                           ║
╚═══════════════════════════════════════════════════════════════════════════╝
```

---

**END OF MOTION DESIGN BIBLE**

Document Version: 1.0  
Last Updated: 2024  
Author: Motion Design Team  

*Every animation should feel like water — continuous, natural, never mechanical.*
