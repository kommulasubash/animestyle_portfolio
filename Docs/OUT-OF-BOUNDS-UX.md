# Out-of-Bounds User Experience (UX) Design

*Subash University — Graceful Boundary Handling*

This document outlines the player experience for when they attempt to leave the playable area (the campus) or fall out of bounds. The goal is to maintain the project's immersive anime aesthetic without resorting to harsh, fourth-wall-breaking "RETURN TO COMBAT AREA" screens.

---

## 1. Core Philosophy: The "Soft Pull" & Environmental Context
Rather than hitting a hard invisible wall or instantly dying, the game should feel like it is gently "pulling" the player back to safety. The environment itself should communicate that the player is wandering too far, using natural elements and established campus landmarks (like the Zen Rock Gardens or Bamboo Groves) as the enforcer.

---

## 2. Progressive Subtle Feedback (The Warning Phase)
As the player approaches the absolute boundary (e.g., trying to push past the dense Bamboo Groves near the AI Lab or the steep Corten steel retaining walls), the environment reacts to warn them before taking control.

### Visual Feedback
*   **The Anime Wind:** Stylized, semi-transparent wind streaks (speed lines) begin to blow *against* the player's movement direction, pushing them back toward the Central Courtyard. 
*   **Vignette & Desaturation:** The edges of the screen darken softly with a vignette, and the vibrant anime colors slowly desaturate by 20-30%, signaling a loss of focus or "leaving the story."
*   **Camera Behavior:** The camera smoothly pulls back slightly, increasing the FOV to make the player feel smaller against the environment.

### Audio & Haptic Feedback
*   **Audioscape:** The relaxing campus music fades down, replaced by the rising sound of howling wind rustling violently through the Bamboo Groves. 
*   **Haptics (Gamepad):** A very subtle, continuous low-frequency rumble that increases in intensity the closer they get to the absolute limit.

### NPC Reactions (From the Campus Population Bible)
*   **The "Stare":** If the player starts wandering far off-path near populated areas like the Hall of Origins, nearby NPCs (Students or Faculty) will break their `study` or `talk` state to enter the `observe` state, turning their heads to watch the player. This subtly signals that the player is doing something socially unusual or out of bounds.

---

## 3. The Warning Message (Diegetic Subtitles)
Instead of a blaring red UI popup, the warning should feel like the protagonist's internal monologue, grounding the player in the context of the portfolio.

*   **Format:** A clean, elegant subtitle appearing near the bottom center of the screen (in the same font used for dialogue).
*   **Contextual Message Examples:** 
    *   *"The wind is too strong out past the Bamboo Grove. I should head back to the Courtyard..."*
    *   *"There's nothing else to see out there right now. The Innovation Center is the other way."*
    *   *"I shouldn't stray too far. I still need to explore the Founder Institute."*
*   **Timing:** Appears 3 seconds before the forced respawn triggers, giving the player time to turn around naturally.

---

## 4. The Graceful Respawn (The Transition)
If the player ignores the warnings and crosses the absolute threshold (or falls off the map), the respawn must be seamless.

*   **The Transition Effect:** Instead of a harsh cut to a black screen, use a stylized transition tied to the Landscape Master Plan. 
    *   *The Cherry Blossom Sweep:* A sudden gust of wind blows a massive flurry of pink cherry blossom petals (from the Main Spine canopy) across the camera lens, temporarily obscuring the screen entirely.
*   **The Re-entry:** When the transition clears (approx. 1.2 seconds), the player is already placed safely back on the main campus pathway, facing *inward* toward a focal point (like the Innovation Fountain or the "Commit" Tree).
*   **Physics:** The player is placed gently on the ground with zero residual momentum, avoiding any jarring physics bouncing.

---

## 5. Accessibility Considerations
To ensure this UX is comfortable and understandable for all players:

*   **Motion Sickness (Vestibular Accessibility):** 
    *   The FOV camera pull-back must be extremely smooth. 
    *   Provide an option in the settings to **Disable Screen Shake / Motion Blur** during boundary events.
*   **Visual Impairments:** 
    *   Do not rely solely on color desaturation to indicate danger. The heavy vignette and prominent wind streaks provide contrast-based structural cues.
*   **Deaf/Hard of Hearing:** 
    *   The "howling wind" audio cue must be paired with the visual wind streaks. 
    *   The internal monologue subtitles ensure the warning is explicitly readable.
*   **Cognitive Accessibility:** 
    *   The "safe" direction is always explicitly communicated. When the player respawns, the camera is forcibly rotated to point them directly at their next point of interest, removing any disorientation about where they are or where they should go.
