# SUBASH UNIVERSITY - ASSET PRODUCTION BIBLE

## OVERVIEW
This document details the complete list of 3D assets required to construct the Subash University environment. Given the target platform is a web deployment (WebGL/Three.js/React Three Fiber), all assets must be optimized:
*   Low to medium poly counts.
*   Baked lighting and shadows where possible.
*   Texture atlasing to reduce draw calls.
*   Minimal use of complex transparent materials unless essential.

## RECOMMENDED SOURCES
When sourcing or creating assets, prioritize the following sources in order to maintain a consistent "stylized realism" aesthetic and optimize production time:
1.  **Blender custom assets:** For hero pieces and unique architecture.
2.  **Poly Pizza:** For stylized, low-poly props, vegetation, and furniture.
3.  **Kenney:** For modular building blocks, simple props, and UI/decals.
4.  **Sketchfab:** For complex hero props (ensure CC0/purchased licenses and decimate before web use).

---

## PART 1: MVP ASSET LIST (Phase 1)
The MVP focuses on the "Golden Path" from the entrance directly to the Founder Institute to establish the core user flow and atmosphere.

### 1. Main Entrance
*   **Required Assets:**
    *   **Hero Assets:** The Welcome Arch (Priority: High, Complexity: Medium, Source: Blender custom)
    *   **Supporting Assets:** Wrought-iron gates, Gate hinges (Priority: High, Complexity: Low, Source: Blender custom / Sketchfab)
    *   **Vegetation:** Ancient oak trees (Priority: Medium, Complexity: Low, Source: Poly Pizza)
    *   **Props:** "Hello World" Plaque, Welcome directory sign (Priority: Medium, Complexity: Low, Source: Blender custom)
    *   **Landmarks:** The Welcome Arch (Same as hero)
    *   **Furniture:** Basic stone benches (Priority: Low, Complexity: Low, Source: Kenney)
    *   **Lighting Assets:** Embedded ground LED strips, Classic streetlamps (Priority: High, Complexity: Low, Source: Blender material / Poly Pizza)
    *   **Decals:** Subtle glowing directional lines on pavement, Fallen autumn leaves (Priority: Low, Complexity: Low, Source: Custom texture / Kenney)
    *   **Materials:** Light grey cobblestone, Wrought iron, Warm white LED emission, Old wood

### 2. Central Courtyard
*   **Required Assets:**
    *   **Hero Assets:** Innovation Fountain (Priority: High, Complexity: High, Source: Blender custom)
    *   **Supporting Assets:** Main circular walkway, sunken amphitheater steps (Priority: High, Complexity: Low, Source: Blender custom)
    *   **Vegetation:** Manicured grass patches, Cherry blossom trees (Priority: High, Complexity: Medium, Source: Kenney / Poly Pizza)
    *   **Props:** "Commit" Tree (Priority: Medium, Complexity: High, Source: Blender custom + Code for leaf colors)
    *   **Landmarks:** Innovation Fountain, The "Commit" Tree
    *   **Furniture:** Benches shaped like keyboard keys (Priority: Medium, Complexity: Low, Source: Blender custom)
    *   **Lighting Assets:** Low-profile pathway lights (Priority: Low, Complexity: Low, Source: Kenney)
    *   **Decals:** Cherry blossom petals on the ground (Priority: Low, Complexity: Low, Source: Custom texture)
    *   **Materials:** Matte concrete, Grass shader, Web-optimized water shader, Cherry blossom pink

### 3. Founder & Innovation Institute (Penthouse)
*   **Required Assets:**
    *   **Hero Assets:** The Executive Desk, Glowing "Contact" Terminal (Priority: High, Complexity: Medium, Source: Blender custom)
    *   **Supporting Assets:** Glass elevator doors, Panoramic glass walls, Elevator shaft interior (Priority: High, Complexity: Low, Source: Blender custom)
    *   **Vegetation:** High-end potted indoor plants (e.g., Monstera, Snake Plant) (Priority: Low, Complexity: Low, Source: Poly Pizza)
    *   **Props:** Digital globe (Priority: Low, Complexity: Medium, Source: Sketchfab)
    *   **Landmarks:** The Horizon Balcony (Priority: High, Complexity: Low, Source: Blender custom)
    *   **Furniture:** Ergonomic executive chair (Priority: Medium, Complexity: Medium, Source: Sketchfab)
    *   **Lighting Assets:** Elegant interior spot lighting fixtures (Priority: Medium, Complexity: Low, Source: Blender custom)
    *   **Decals:** Subtle floor reflection planes / fake reflections (Priority: Low, Complexity: Low, Source: Custom shader)
    *   **Materials:** Matte black marble, Dark mahogany wood, Frameless smart glass, Sunset orange emission

---

## PART 2: V2 ASSET LIST (Phase 2 & 3 Expansion)
The V2 list builds out the side areas: the history, the tech core, the applied projects, and the achievements.

### 4. Hall of Origins
*   **Required Assets:**
    *   **Hero Assets:** The First Server display (Priority: High, Complexity: Medium, Source: Sketchfab)
    *   **Supporting Assets:** Towering bookshelves, Glass display cases (Priority: High, Complexity: Medium, Source: Poly Pizza / Blender custom)
    *   **Vegetation:** Ivy for exterior brick walls (Priority: Medium, Complexity: Medium, Source: Poly Pizza)
    *   **Props:** Antique globes, Early 2000s CRT monitors, Framed code, First Python Script floppy disk (Priority: Medium, Complexity: Medium, Source: Poly Pizza / Sketchfab)
    *   **Landmarks:** The Founder Statue (exterior alcove) (Priority: Medium, Complexity: High, Source: Custom sculpt / Sketchfab)
    *   **Furniture:** Heavy mahogany reading desks, Leather armchairs (Priority: Medium, Complexity: Low, Source: Kenney / Poly Pizza)
    *   **Lighting Assets:** Vintage reading lamps with green glass shades (Priority: Medium, Complexity: Low, Source: Poly Pizza)
    *   **Decals:** Old paper scattering, Subtle dust overlays (Priority: Low, Complexity: Low, Source: Custom texture)
    *   **Materials:** Dark mahogany wood paneling, Traditional brick, Old paper, Tarnished brass

### 5. AI Research Laboratory
*   **Required Assets:**
    *   **Hero Assets:** The Neural Core hologram (Priority: High, Complexity: High, Source: Custom WebGL Shader / Blender)
    *   **Supporting Assets:** Server racks with blinking LEDs, Floor-to-ceiling glass walls (Priority: High, Complexity: Medium, Source: Sketchfab / Blender custom)
    *   **Vegetation:** None (Clinical environment)
    *   **Props:** Floating terminal screens, Holographic data visualizations, "Bug Jar" fireflies (Priority: High, Complexity: Low, Source: Blender custom / Particle system)
    *   **Landmarks:** The Neural Core
    *   **Furniture:** Sleek minimalist standing desks (Priority: Medium, Complexity: Low, Source: Poly Pizza)
    *   **Lighting Assets:** Blue and deep purple neon light strips integrated into the floor/walls (Priority: High, Complexity: Low, Source: Blender material)
    *   **Decals:** Tech/circuit patterns routing along the floor (Priority: Low, Complexity: Low, Source: Custom texture)
    *   **Materials:** Polished concrete, Dark brushed aluminum, Cyan/Purple glass and emission

### 6. Innovation Center
*   **Required Assets:**
    *   **Hero Assets:** The Vision Wall (curved array of display screens) (Priority: High, Complexity: Medium, Source: Blender custom + Video textures)
    *   **Supporting Assets:** Exposed steel beams, Massive skylight frames (Priority: Medium, Complexity: Low, Source: Blender custom)
    *   **Vegetation:** Hanging planters from steel beams (Priority: Low, Complexity: Low, Source: Poly Pizza)
    *   **Props:** 3D printers, Scattered hardware prototypes, Laptops, Notebooks, Over-caffeinated Mug (Priority: Medium, Complexity: Low, Source: Poly Pizza / Kenney)
    *   **Landmarks:** The Vision Wall
    *   **Furniture:** Large wooden communal tables, Bean bag chairs (Priority: High, Complexity: Low, Source: Poly Pizza)
    *   **Lighting Assets:** Neon startup signs (text based), Industrial hanging lights (Priority: Medium, Complexity: Low, Source: Blender custom)
    *   **Decals:** Glass whiteboard marker scribbles, Colorful sticky notes on walls/desks (Priority: High, Complexity: Low, Source: Custom texture)
    *   **Materials:** Exposed brick, Whiteboard glass, Bright colorful plastics, Light plywood

### 7. Achievement Center
*   **Required Assets:**
    *   **Hero Assets:** The Graduation Monument (Priority: High, Complexity: Medium, Source: Blender custom)
    *   **Supporting Assets:** Curved gallery walls, Minimalist display pedestals (Priority: High, Complexity: Low, Source: Blender custom)
    *   **Vegetation:** None
    *   **Props:** 3D Physical trophies, High-res digital certificates in sleek frames (Priority: High, Complexity: Low, Source: Sketchfab / Custom texture)
    *   **Landmarks:** The Graduation Monument
    *   **Furniture:** Minimalist museum-style backless benches (Priority: Low, Complexity: Low, Source: Kenney)
    *   **Lighting Assets:** Museum-style ceiling spotlights focused on pedestals (Priority: High, Complexity: Low, Source: Blender custom)
    *   **Decals:** Subtle floor guides / exhibition numbers (Priority: Low, Complexity: Low, Source: Custom texture)
    *   **Materials:** Polished white marble, Gold/Brass accents, Clean white plaster

### 8. Secret Locations / Easter Eggs (V2 Polish)
*   **Required Assets:**
    *   **Rooftop Elements:** HVAC units, Telescope pointing to the stars, Fire escape stairs (Priority: Low, Complexity: Low, Source: Poly Pizza)
    *   **The "404" Room:** A solitary door with a glowing red keypad (Priority: Low, Complexity: Low, Source: Blender custom)
    *   **The Sandbox:** Zen sand garden area, Mini rake, Raked sand normal map (Priority: Low, Complexity: Low, Source: Blender custom)
    *   **Under the Bridge:** Small drainage pipe (Priority: Low, Complexity: Low, Source: Kenney)
    *   **Miscellaneous:** Rubber Duck, Vintage Game Console, Origami Swan (Priority: Low, Complexity: Low, Source: Poly Pizza)
