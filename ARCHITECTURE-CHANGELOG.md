# Architecture Changelog

## Date: July 2026
## Scope: Phase 1 - Store Refactoring and Feature Organization

### Old Architecture
- **Monolithic State**: The application relied on a single `useGameStore` containing all logic for player, ui, settings, building states, portfolio, interactions, and achievements.
- **Tightly Coupled Files**: Stores, hooks, components, and types were grouped together by their file types, causing deep dependency trees and unrelated domains to intersect.
- **Brittle Imports**: Extensive use of deep relative imports (e.g., `../../../../store/...`) made it difficult to restructure or scale the application.

### New Architecture
- **Decoupled Stores**: `useGameStore` was split into domain-specific stores (`useGameState`, `useUIState`, `usePortfolioState`, `useWorldState`).
- **Feature-Based Modules**: Components, hooks, stores, and utilities were moved into feature-specific directories within `src/features/` (e.g., `hallOfOrigins`, `portfolio`, `player`).
- **Event-Driven Communication**: A new `eventSystem` handles cross-store and cross-module communication without direct imports, breaking circular dependencies.

### Files Changed
- `src/stores/game/useGameState.ts` (New)
- `src/stores/ui/useUIState.ts` (New)
- `src/stores/portfolio/usePortfolioState.ts` (New)
- `src/stores/world/useWorldState.ts` (New)
- `src/lib/eventSystem.ts` (New)
- `src/features/hallOfOrigins/*` (Migrated & Refactored)
- `src/features/portfolio/*` (Migrated & Refactored)
- `src/features/hud/*` (Migrated & Refactored)
- `src/features/npc/*` (Migrated & Refactored)
- `src/features/player/*` (Migrated & Refactored)
- `src/game/index.ts`, `src/ui/UIOverlay.tsx`, `src/game/Experience.tsx` (Updated imports)

### Migration Notes
- All deep relative imports pointing to stores or moved components have been updated to use absolute path aliases (e.g., `@/features/...` and `@/world/...`).
- No stores directly import `getState()` from other stores; logic that previously crossed domain boundaries was shifted to the `eventSystem.emit(...)` pattern.

### Future Recommendations
- **Component Splitting**: Further subdivide massive components (like `HallInterior.tsx`) into smaller chunks for easier testing and lazy-loading.
- **Dynamic Imports**: Use Next.js dynamic imports (`next/dynamic`) for heavy 3D assets to improve initial load performance.
- **Context vs Zustand**: Consider if any strictly localized state (like a specific panel's tab) belongs in React Context rather than the global Zustand stores.

### Constraints Honored
- **No Gameplay Changes**: Movement, physics, and interactions remain identical.
- **No UI Redesign**: The visual appearance of the application was preserved exactly.
- **Strict Architecture Focus**: The refactoring strictly adhered to improving the underlying code structure without altering the user experience.
