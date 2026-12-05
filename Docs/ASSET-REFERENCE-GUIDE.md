# SUBASH UNIVERSITY - ASSET REFERENCE GUIDE

## 1. REACT THREE FIBER (R3F) PERFORMANCE OPTIMIZATION STRATEGY

To ensure our Stylized Realism art style runs smoothly in a browser environment using React Three Fiber, all assets must adhere to the following guidelines:

*   **Geometry:** Maintain low-to-medium poly counts. Rely on normal maps for detail rather than high-density meshes. Use `drei`'s `<Instances>` or `<Merged>` for repeating objects (trees, benches, lights).
*   **Textures:** Compress all textures to KTX2 or WebP format. Maximum texture resolution should be 2048x2048 for hero assets, and 1024x1024 or 512x512 for secondary/background assets. Use Texture Atlases for UI and smaller props to reduce draw calls.
*   **Materials:** Share materials wherever possible. Bake lighting (ambient occlusion and indirect shadows) into textures using Blender before exporting to reduce real-time lighting calculations. Use `MeshStandardMaterial` sparingly; prefer `MeshBasicMaterial` with baked lighting for static background elements.
*   **File Formats:** Export all models as `.glb` or `.gltf` and process them through `gltf-pipeline` for DRACO compression.
*   **Draw Calls:** Keep draw calls under 100-150 per scene by aggressive instancing and merging of static geometry.

---

## 2. ASSET CREATION STRATEGY

*   **Custom Modeled:** Hero assets, distinct architectural features, interactive elements, and anything essential to the personal narrative (e.g., The Founder Statue, Neural Core hologram, Innovation Fountain, Main Entrance Gate).
*   **Kitbashed:** Background architecture, secondary building modules, interior structural details (pipes, vents, generic walls). Combine existing packs to create unique structures quickly.
*   **Downloaded:** Generic foliage (trees, grass, bushes), standard furniture (chairs, benches, generic desks), basic props (coffee cups, sticky notes, generic server racks). Source from platforms like Sketchfab, Kenney.nl (stylized), or Quixel Megascans (scaled down and stylized).

---

## 3. CAMPUS AREA GUIDES

### A. Main Entrance
*   **Visual References:** Harvard Yard gates, Stanford University entrance, modern corporate campus signage.
*   **Asset References:** Wrought iron fencing, monumental stone pillars, sleek modern LED signage, cobblestone pathways, vintage streetlamps.
*   **Material References:** Weathered cobblestone (roughness 0.8), wrought iron (metallic 0.6, roughness 0.5), warm sandstone (roughness 0.9), glowing LED acrylic (emissive).
*   **Color References:** Earthy browns (#8B5A2B), sandstone yellows (#E6C280), dark iron (#2C2C2C), warm ambient gold (#FFD700).
*   **HDRI Recommendations:** Early morning, golden hour, low sun angle. Crisp, clear sky.
*   **Vegetation References:** Large, ancient Oak trees with orange/brown autumn leaves. Small manicured hedges along the path.
*   **AI Image Prompt:** `Concept art of a grand university entrance gate, stylized realism, wrought iron blending with modern glowing LED strips, cobblestone path, early morning golden hour lighting, autumn leaves falling softly, cinematic, high detail, Unreal Engine 5 render style.`

### B. Hall of Origins
*   **Visual References:** Trinity College Library, retro computer museums, classic academic studies.
*   **Asset References:** Heavy wooden bookshelves, vintage CRT monitors, early server towers, brass desk lamps, leather armchairs, display cases.
*   **Material References:** Dark mahogany wood (polished, roughness 0.3), red brick (roughness 0.85), warm brass (metallic 1.0, roughness 0.4), dusty glass (transmission, high roughness).
*   **Color References:** Mahogany (#4E070C), warm brass (#B5A642), faded paper white (#F5F5DC), brick red (#8A3324).
*   **HDRI Recommendations:** Warm, incandescent interior HDRI with strong directional light mimicking sunbeams through large arched windows.
*   **Vegetation References:** Potted ferns or small bonsai trees on desks (minimal).
*   **AI Image Prompt:** `Interior concept art of a grand classic university library mixed with a retro computer museum, dark mahogany wood paneling, warm incandescent lighting, volumetric sunbeams shining through large arched windows, dusty, nostalgic atmosphere, stylized realism.`

### C. Central Courtyard
*   **Visual References:** Apple Park inner ring, Japanese zen gardens, modern corporate campus quads.
*   **Asset References:** Circular paved walkways, geometric central fountain (Innovation Fountain), modern sleek benches, wayfinding totems.
*   **Material References:** Brushed steel (fountain, metallic 0.8, roughness 0.3), manicured grass, light grey paved concrete (roughness 0.7), cherry blossom wood.
*   **Color References:** Vibrant grass green (#4CBB17), cherry blossom pink (#FFB7C5), sky blue reflection (#87CEEB), light concrete grey (#D3D3D3).
*   **HDRI Recommendations:** Bright mid-day sun, clear blue sky, high contrast, sharp shadows.
*   **Vegetation References:** Manicured green grass lawns, vibrant Cherry Blossom trees, low geometric shrubs.
*   **AI Image Prompt:** `Concept art of a modern tech campus courtyard, stylized realism, manicured grass, cherry blossom trees, central futuristic water fountain with geometric metal shapes resembling data streams, bright mid-day sunlight, peaceful oasis, cinematic.`

### D. AI Research Laboratory
*   **Visual References:** Sci-fi data centers, modern server farms, sleek underground tech labs, quantum computing labs.
*   **Asset References:** Server racks, glowing holographic projectors (Neural Core), standing desks, multiple monitors, sleek glass walls, cables.
*   **Material References:** Polished concrete floors (roughness 0.1), dark grey anodized aluminum (metallic 0.5, roughness 0.4), tinted glass (transmission), neon cyan and purple emissive materials.
*   **Color References:** Deep space black (#0A0A0A), neon cyan (#00FFFF), deep purple (#800080), cool white (#F0F8FF).
*   **HDRI Recommendations:** Dark interior HDRI with predominantly cool blue and purple light sources. Spotlights focusing on the center.
*   **Vegetation References:** None. Sterile, tech-focused environment.
*   **AI Image Prompt:** `Interior concept art of a futuristic AI research laboratory, stylized realism, dark polished concrete floors, circular room with massive glowing blue neural network hologram in the center, server racks with blinking LEDs, cool neon cyan and purple lighting, humming with energy.`

### E. Innovation Center
*   **Visual References:** Modern startup garages, creative agency open offices, industrial chic lofts, maker spaces.
*   **Asset References:** Large wooden communal tables, 3D printers, scattered tablets/laptops, bean bags, massive screens (Vision Wall), exposed I-beams.
*   **Material References:** Exposed brick, raw steel beams (metallic 0.7, roughness 0.6), massive glass skylights, light birch wood (roughness 0.5), colorful matte plastics (sticky notes).
*   **Color References:** Birch wood (#FEEED5), industrial grey (#708090), vibrant orange (#FFA500), yellow sticky note (#FFFF88).
*   **HDRI Recommendations:** Bright, diffuse, shadowless daylight (overcast or large studio softboxes) pouring in from skylights.
*   **Vegetation References:** Overgrown hanging plants (pothos), large indoor potted monsteras to add a touch of chaos and life.
*   **AI Image Prompt:** `Interior concept art of an energetic startup innovation center, stylized realism, industrial chic, exposed brick walls, steel beams, massive glass skylights, large wooden communal tables covered in 3D prototypes and laptops, bright diffuse daylight, creative chaos.`

### F. Achievement Center
*   **Visual References:** High-end modern art galleries, award halls, minimalist museums.
*   **Asset References:** Pedestals, framed digital displays, physical trophies, velvet ropes (optional), minimalist benches.
*   **Material References:** Pristine white gallery walls, white marble floors (high gloss, roughness 0.05), gold/brass accents (metallic 1.0, roughness 0.2), frameless glass.
*   **Color References:** Pure white (#FFFFFF), marble veining (#EEEEEE), polished gold (#FFD700), deep shadow black (#111111).
*   **HDRI Recommendations:** Museum-style spot lighting. Very dark ambient with highly concentrated, bright spotlights on the displays.
*   **Vegetation References:** Very sparse, perhaps a single, highly manicured, sculptural plant (like an orchid) as an accent.
*   **AI Image Prompt:** `Interior concept art of a prestigious achievement gallery, stylized realism, curved white walls, white marble floors, spotlit pedestals displaying trophies and digital certificates, clean minimalist museum aesthetic, high contrast dramatic lighting.`

### G. Founder & Innovation Institute
*   **Visual References:** Billionaire CEO penthouse offices, ultra-modern luxury corporate suites, high-rise luxury apartments.
*   **Asset References:** Massive sleek black desk, interactive glowing pad ("Contact"), panoramic floor-to-ceiling windows, high-end minimalist seating.
*   **Material References:** Matte black marble floors (roughness 0.1), dark tinted glass, dark walnut wood (roughness 0.4), sleek monolithic stone.
*   **Color References:** Matte black (#1A1A1A), sunset orange (#FF4500), warm interior yellow (#FFDF00), dark walnut (#5C4033).
*   **HDRI Recommendations:** Late afternoon/twilight. Warm orange sunset hues, deep long shadows, glowing city lights in the extreme distance.
*   **Vegetation References:** A single, large, incredibly well-maintained Bonsai tree on the main desk.
*   **AI Image Prompt:** `Interior concept art of an ultra-modern executive penthouse office, stylized realism, matte black marble floors, massive sleek black desk, floor-to-ceiling windows overlooking a modern university campus, warm orange sunset lighting, visionary and premium atmosphere.`
