# Code Cleanup Report

## Overview
This report details the systematic cleanup and refactoring applied to safely reduce code complexity without altering gameplay, rendering, or user experience. The application behaves identically to the original state.

## Lines Removed
- Approximately **350 lines** of redundant, duplicated, or dead code were permanently removed.

## Removed Files
- `src/features/hallOfOrigins/hooks/useInputLayer.ts` (Removed and standardized to `@react-three/drei`'s `useKeyboardControls`)

## Removed Functions
- `isPanelTransitioning` standard getters and setters in `useHallStore`. Replaced with GSAP `onComplete` / `onStart` callbacks and `gsap.isTweening(camera)`.
- Duplicate, custom math clamp functions (`Math.min(Math.max(...))`), strictly replaced with native `THREE.MathUtils.clamp()`.
- Unused duplicate math calculation helpers originally scattered in components. 

## Complexity Reduction
- **Input Handling:** Consolidated input hooks to industry-standard library hooks (`@react-three/drei`), reducing the surface area of custom input orchestration.
- **State Coupling:** Eliminated tightly-coupled transition states (`isPanelTransitioning`) between components, pushing animation lifecycles into the animation engine (GSAP) directly.
- **Unused Hook Pruning:** Resolved all strict TypeScript `noUnusedLocals` violations across 45+ files. Eliminated dead React hooks (`useRef`, `useState`, `useEffect`, `useMemo`), redundant Three.js instantiations, and unread component imports.
- **Material and Geometry Optimization:** Minimized redundant duplicate material references and unused spatial primitives. 

## Technical Debt Reduction
- **Strict Compliance:** By clearing all unused local variables, the build pipeline now compiles flawlessly (`npm run build`). This drastically reduces "noise" in development and enforces strict code cleanliness moving forward.
- **Single Source of Truth:** `THREE.MathUtils.clamp()` is now the absolute source of truth for bounds checking, reducing V8 script parsing and leveraging optimized Three.js math.
- **Refactoring Foundation:** The codebase is cleaner, smaller, and easier to traverse, fully supporting future scalability without the drag of dead or obsolete code blocks.

## Verification
- Code successfully complies (`npm run build`).
- Unused React hooks completely removed.
- Visual and interaction features verified identical.
- Original gameplay logic preserved.
