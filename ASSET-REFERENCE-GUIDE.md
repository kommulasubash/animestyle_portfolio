# Asset Reference Guide
**Project:** Animestyle Portfolio Campus
**Role:** Environment Art Director

This guide defines the visual target, asset acquisition strategy, and material pipelines necessary to achieve a stunning, performant "Anime/Ghibli-esque" aesthetic optimized for React Three Fiber (R3F) and WebGL.

---

## 1. Global Art Direction & Performance Strategy

### 1.1 R3F Performance Constraints
To run smoothly in a browser (60fps on mid-tier hardware):
- **Draw Calls:** Keep under 200. Use `THREE.InstancedMesh` for foliage, trees, and repeated architecture.
- **Polycount:** Target under 300k triangles for the entire scene.
- **Textures:** Max 2048x2048 for hero assets. Use 1024x1024 or smaller for environmental props. **Use KTX2/Basis compression** for all textures to drastically reduce VRAM.
- **Lighting:** Bake global illumination (GI) into lightmaps. Use a single directional light (sun) for dynamic shadows, constrained to a tight `shadow.camera.far` frustum around the player.
- **Materials:** Use `MeshToonMaterial` or `MeshStandardMaterial` with gradient maps to achieve the anime style. Avoid complex shader math where possible.

### 1.2 Global Environment References
- **HDRI Recommendations:** 
  - Use a low-res (1k) blurred anime sky HDRI from Polyhaven (e.g., `kloppenheim_02` or `spruit_sunrise`) mixed with an emissive anime sky dome mesh.
  - The HDRI should only drive ambient lighting, not the visible background.
- **Vegetation Pipeline:** 
  - **Trees:** Use flat, overlapping planes (camera-facing sprites or custom normals) with stylized foliage textures. (Ghibli tree technique).
  - **Grass:** Instanced geometry with a simple wind shader displacing the vertices. Color should lerp between a base green and tip yellow/light green.

---

## 2. Campus Areas

### 2.1 Main Entrance
The gateway into the portfolio. It needs to feel welcoming, grand, and set the tone immediately.

* **Visual References:** The grand staircases from *Your Name* or the academy gates in *My Hero Academia*.
* **Asset References:** Grand archway, cobblestone path, cherry blossom trees, stylized lamp posts.
* **Material References:** Clean white marble, wrought iron with subtle teal oxidization, soft pink emissive petals.
* **Color References:** 
  - Primary: `#F8F9FA` (Marble White)
  - Secondary: `#2C3E50` (Slate Iron)
  - Accent: `#FFB7B2` (Cherry Blossom Pink)
* **Vegetation References:** 
  - *Prunus serrulata* (Japanese Cherry). Volumetric, fluffy canopies.
* **Asset Strategy:**
  - **Kitbashed:** Archway structure and steps.
  - **Custom Modeled:** The "Welcome" sign and specific portfolio branding.
  - **Downloaded:** Foliage textures, cobblestone seamless textures.

### 2.2 Central Courtyard
The hub connecting all buildings. A place of tranquility and flow.

* **Visual References:** The bathhouse courtyard in *Spirited Away*, mixed with modern university quads.
* **Asset References:** Central water fountain, stylized benches, stone paths, koi fish (particles or simple animated meshes).
* **Material References:** Weathered stone, clear stylized water (using depth-based color absorption), moss decals.
* **Color References:**
  - Primary: `#8FC1E3` (Water Blue)
  - Secondary: `#A2D5C6` (Mint Grass)
  - Accent: `#F7C59F` (Soft Terracotta)
* **Vegetation References:** 
  - Neatly trimmed hedges, low-poly instanced grass.
* **Asset Strategy:**
  - **Kitbashed:** Benches, path tiles.
  - **Custom Modeled:** The central fountain (needs specific flow mapping for water).
  - **Downloaded:** Moss and stone textures, basic hedge meshes.

### 2.3 Hall of Origins (About Section)
A classic, slightly historical building representing the foundation of the creator.

* **Visual References:** The library from *Whisper of the Heart*. Warm, nostalgic, wooden.
* **Asset References:** Large oak doors, stained glass windows, ivy climbing the walls.
* **Material References:** Polished dark wood, glowing warm stained glass, matte plaster.
* **Color References:**
  - Primary: `#5C4033` (Dark Oak)
  - Secondary: `#F5F5DC` (Warm Plaster)
  - Accent: `#FFD700` (Amber Light glow)
* **Vegetation References:** 
  - Climbing Ivy (using decal projections or alpha planes).
* **Asset Strategy:**
  - **Downloaded:** Wood grain textures, Ivy alpha maps.
  - **Custom Modeled:** Stained glass windows to ensure correct baked emissive lighting.

### 2.4 AI Research Lab (Skills Section)
A futuristic, sleek contrast to the rest of the campus. Represents cutting-edge skills.

* **Visual References:** The laboratories in *Evangelion* or *Ghost in the Shell*, but brightened up. Clean, glowing, geometric.
* **Asset References:** Glass panels, glowing neon strips, holographic terminal interfaces, server racks.
* **Material References:** Frosted glass, brushed aluminum, high-intensity emissive screens.
* **Color References:**
  - Primary: `#E2E8F0` (Sleek Silver)
  - Secondary: `#1A202C` (Deep Screen Black)
  - Accent: `#00D4FF` (Neon Cyan)
* **Vegetation References:** 
  - None outside. Inside: minimalist bonsai or futuristic terrariums.
* **Asset Strategy:**
  - **Kitbashed:** Server racks, monitors.
  - **Custom Modeled:** The hero holographic terminal.
  - **Downloaded:** Tech decals, aluminum PBR materials.

### 2.5 Innovation Center (Projects Section)
A modern, open-concept exhibition hall.

* **Visual References:** Modern Japanese art museums (e.g., Naoshima), mixed with the stark architecture of *Summer Wars* virtual world.
* **Asset References:** Large curtain wall windows, floating display podiums, minimalist concrete pillars.
* **Material References:** Smooth polished concrete, tinted architectural glass.
* **Color References:**
  - Primary: `#FFFFFF` (Pure White)
  - Secondary: `#A0AEC0` (Concrete Grey)
  - Accent: `#F56565` (Vibrant Coral display highlights)
* **Vegetation References:** 
  - Potted bamboo along the glass walls.
* **Asset Strategy:**
  - **Custom Modeled:** The entire architectural shell (needs to perfectly fit the modular display podiums).
  - **Kitbashed:** Display podiums, lighting rigs.

---

## 3. AI Image Prompts (Midjourney / DALL-E)

Use these prompts to generate moodboards and visual targets for the 3D modeling team.

* **Main Entrance:**
  > *Studio Ghibli style anime background, a grand university entrance gate made of white marble, cobblestone path, vibrant pink cherry blossom trees framing the shot, bright sunny blue sky with fluffy cumulus clouds, high quality, highly detailed, serene anime aesthetic --ar 16:9*

* **Courtyard:**
  > *Anime style background art, Makoto Shinkai style, a tranquil university courtyard, a central stone water fountain with crystal clear blue water, lush green grass and trimmed hedges, sunlight dappling through leaves, highly detailed, cinematic lighting --ar 16:9*

* **Hall of Origins:**
  > *Studio Ghibli style, interior of a grand nostalgic library building, warm amber lighting streaming through stained glass windows, dark polished oak wood, ivy climbing on the exterior visible through the window, cozy, magical, detailed anime background --ar 16:9*

* **AI Research Lab:**
  > *Futuristic laboratory in the style of bright cyber anime, clean white and brushed aluminum surfaces, glowing neon cyan holographic screens and terminals, sleek modern architecture, daylight streaming in, high tech but welcoming, intricate details --ar 16:9*

* **Innovation Center:**
  > *Modern minimalist art museum interior in anime style, open concept exhibition hall, large floor-to-ceiling glass windows, floating display podiums with coral red highlights, smooth concrete floor, bright and airy, Summer Wars aesthetic, highly detailed --ar 16:9*

---

## 4. Asset Pipeline & React Three Fiber Optimization

### Pipeline
1. **Blockout (Blender):** Create low-poly versions of all buildings based on the `BuildingManager` collider dimensions.
2. **Texturing (Substance Painter):** Use a stylized smart material to ensure consistency. Bake lighting into the diffuse channel where possible (unlit workflow).
3. **Export:** Export as `.glb`. Use `gltf-pipeline` to apply Draco compression.

### R3F Implementation Rules
- Pass all loaded `.glb` files through `npx gltfjsx asset.glb -t` to generate declarative React components.
- Strip out unused materials and replace them with a shared `<meshBasicMaterial>` or a custom stylized shader to reduce draw calls.
- Use `@react-three/drei`'s `<Instances>` for the cherry blossom trees, courtyard grass, and fencing.
- Do NOT cast shadows from every object. Only cast shadows from the player and major silhouette-defining buildings.
