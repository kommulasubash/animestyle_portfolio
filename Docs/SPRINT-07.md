# Sprint 07 — Interaction Framework

> **Duration:** 1 Week
> **Theme:** "Seamless Engagement"
> **Goal:** Interaction Framework

---

## Goals
1. Establish a robust, reusable Interaction Framework for the campus environment.
2. Replace legacy generic triggers with specialized Interaction Components.
3. Ensure interactions are perfectly integrated with the Apple + Museum aesthetic UX.

---

## Tasks
*   **Interaction Manager**: Create the core `useInteractionManager` hook and registry for efficient interaction polling.
*   **Prompt**: Implement the contextual floating 3D glass pill prompt (`InteractionPrompt.tsx`).
*   **Trigger Zones**: Implement `InteractionZone.tsx` wrapping utility for mesh-based interaction bounding.
*   **Testing**: Verify framework functionality, ensuring no regressions on building interactions and panels.
*   **QA**: Audit UX across varying hardware and accessibility profiles (reduced motion, etc).

---

## Acceptance Criteria
- [ ] The player can approach an interactable object.
- [ ] The interaction prompt appears cleanly (using the defined UX design).
- [ ] Pressing `E` triggers an event (e.g. opening the UI Panel).
- [ ] The interaction system is fully reusable.
