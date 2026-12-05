# Subash University — Landscape Master Plan

> **Version:** 1.0  
> **Purpose:** Production-ready environment design that naturally guides the player, eliminates artificial invisible walls, and creates an immersive, beautiful campus.  
> **Sources:** CAMPUS-BLUEPRINT.md, ART-DIRECTION-BIBLE.md, WORLD-BIBLE.md

---

## Philosophy: The Landscape Is the Tutorial

The landscape does not merely decorate the campus. It **teaches, guides, and constrains** the player without ever needing a UI arrow, a minimap, or an invisible wall.

| Principle | Implementation |
|-----------|---------------|
| **Pathways Lead** | Every destination has a visible path. The player instinctively follows stone. |
| **Barriers Block** | Hedges, walls, and dense trees create natural boundaries. No invisible walls needed. |
| **Openings Invite** | Gaps in hedges and arched gateways signal "enter here." |
| **Elevation Directs** | Slight rises guide the eye upward. The Founder Institute sits highest; the player sees it first. |
| **Light Draws** | Warm lamps at entrances and along paths pull the player forward. Dark areas feel off-limits. |
| **Focal Points Anchor** | The courtyard fountain is the visual center. Every path either leads to it or radiates from it. |

---

## Campus Zones & Landscape Strategy

```
                    NORTH (Founder Institute, hilltop)
                         ▲
                         │  stone staircase
                         │  flanked by hedges
    ┌─────────┐          │  ┌─────────┐
    │  AI Lab │◄─────────┼──┤Innovation│
    │ (west)  │  path    │  │ Center   │
    └────┬────┘          │  └────┬────┘
         │  ╔═════════════╪═══════╗
         └──►║  CENTRAL    ║◄──────┘
            ║  COURTYARD  ║  fountain
            ║  (hub)      ║  gardens
         ┌──►╚═════╦═══════╝◄──────┐
         │        ║               │
    ┌────┴────┐   ║   ┌───────────┴──┐
    │ Hall of │◄──┘   │ Achievement  │
    │ Origins │ path   │ Center       │
    └────┬────┘        └──────────────┘
         │
         │  stone path
         │  tree-lined avenue
         ▼
    ┌─────────┐
    │  MAIN   │
    │ ENTRANCE│  (spawn point)
    │  GATE   │
    └─────────┘
                         SOUTH
```

---

## 1. Roads & Pathways

### 1.1 The Grand Avenue (Main Entrance → Courtyard)

**Description:**  
A wide, straight stone avenue leading from the Main Entrance gate to the Central Courtyard. The path is paved with rectangular grey stone slabs, slightly weathered, with narrow grass gaps between them. The avenue is 6 meters wide — enough for two NPCs to walk side by side. A center line of lighter stone creates a subtle visual guide.

**Placement:**  
- Start: `z = +40` (just inside the gate)  
- End: `z = +5` (courtyard edge)  
- Width: 6 units  
- Material: `meshStandardMaterial`, color `#A9A9A9`, roughness 0.8  
- Y-position: `-0.02` (slightly sunken into ground, flush with grass)

**Player Guidance:**  
The avenue is the widest and straightest path on campus. The player spawns facing it. It is the only obvious path forward. No other directions are visible from spawn.

**Natural Barrier:**  
- Left and right of the avenue: dense oak trees (see Trees section) create a natural corridor.
- Beyond the trees: a low decorative wall (see Walls section) runs parallel to the avenue, blocking the player from wandering off.

**Production Spec:**
```typescript
// src/world/landscape/GrandAvenue.tsx
// 40 stone slabs, 2×1 each, spaced 0.1 apart
// Use <Instances> for performance
// Center line: lighter stone slabs, color `#C0C0C0`
```

---

### 1.2 The Radial Paths (Courtyard → Each Building)

**Description:**  
Five narrower stone paths radiate from the Central Courtyard like spokes on a wheel. Each path is 3 meters wide, paved with the same stone as the Grand Avenue but slightly darker and more worn. The paths curve gently — never perfectly straight — to create a organic, established feel.

**Placement:**
| Path | Start | End | Direction | Curve |
|------|-------|-----|-----------|-------|
| Path to Hall of Origins | Courtyard center | HoO entrance | North | Slight S-curve |
| Path to AI Lab | Courtyard center | AI Lab entrance | Northwest | Gentle left curve |
| Path to Innovation Center | Courtyard center | IC entrance | Northeast | Gentle right curve |
| Path to Achievement Center | Courtyard center | AC entrance | North (deeper) | Straight |
| Path to Founder Institute | Courtyard center | FI staircase | North (deepest) | Straight, ascending |

**Player Guidance:**  
From the courtyard, all five paths are visible. The player can see their destinations (building silhouettes) at the end of each path. The paths are the only clear routes through the gardens and hedges.

**Natural Barrier:**  
- Between paths: garden beds, hedges, and tree clusters prevent cross-country shortcuts.
- The curves subtly guide the player — they cannot see the full path, creating curiosity and forward momentum.

**Production Spec:**
```typescript
// src/world/landscape/RadialPaths.tsx
// 5 paths, each 3 units wide
// 20-30 stone slabs per path, curved placement
// Use <Instances> for all slabs
// Slab size: 1.5 × 0.8, slight random rotation (±2°) for organic feel
// Slab height: 0.05 (very thin, barely above ground)
```

---

### 1.3 The Secondary Path (Hall of Origins ↔ Achievement Center)

**Description:**  
A narrow gravel path that cuts behind the Hall of Origins and connects to the Achievement Center. It is less maintained than the radial paths — slightly uneven, with grass growing between the gravel stones. The path is 2 meters wide.

**Placement:**  
- Start: `x = -8, z = +15` (behind Hall of Origins)  
- End: `x = -5, z = -30` (Achievement Center side)  
- Width: 2 units

**Player Guidance:**  
This path is a **discoverable shortcut**. It is not visible from the main courtyard. The player finds it by exploring behind the Hall of Origins. This rewards curiosity.

**Natural Barrier:**  
- The path is flanked by tall hedges on both sides, creating a tunnel-like feel.
- One hedge has a **gap** — an opening that reveals the path. The gap is the only clue.

**Easter Egg Opportunity:**  
- Hidden behind a hedge bend: a small garden bench with a notebook (easter egg #14).

**Production Spec:**
```typescript
// src/world/landscape/SecondaryPath.tsx
// Gravel path: small scattered stones, color `#808080`
// Use <Instances> for gravel stones (50+ small instances)
// Slight elevation variation: y = -0.01 to +0.01
// Uneven edges: grass overlaps path by 0.2 units
```

---

### 1.4 The Founder Staircase (Path → Hilltop)

**Description:**  
A wide stone staircase ascending from the Achievement Center path to the Founder Institute. The staircase has 12 steps, each 0.3m high and 1.5m deep. The width is 4 meters. Stone balustrades (low walls with decorative pillars) run along both sides.

**Placement:**  
- Start: `z = -40` (end of radial path)  
- End: `z = -50` (Founder Institute platform)  
- Rise: 2 meters total (hilltop elevation)

**Player Guidance:**  
The staircase is the **visual climax** of the campus journey. It signals importance. The player knows something significant awaits at the top. The ascending steps create a sense of achievement.

**Natural Barrier:**  
- The balustrades block lateral movement. The player must walk up the stairs.
- Behind the balustrades: dense evergreen trees prevent climbing around.

**Production Spec:**
```typescript
// src/world/landscape/FounderStaircase.tsx
// 12 steps, each: boxGeometry [4, 0.3, 1.5]
// Step color: `#A9A9A9`, roughness 0.7
// Balustrade: thin stone walls, color `#8B8B8B`, height 0.8
// Add <Instances> for balustrade pillars (decorative caps)
// Step lighting: small warm lights embedded in balustrade (see Lighting)
```

---

## 2. Sidewalks & Edges

### 2.1 Path Curb Stones

**Description:**  
Every paved path has a subtle raised edge — a line of rectangular curb stones, 0.15m high and 0.1m wide, running along both sides. The curbs are weathered grey stone, slightly darker than the path itself.

**Function:**  
- Visual boundary: separates path from garden.
- Subtle physical boundary: the player feels the edge underfoot (not a hard collider, but a visual cue).
- Prevents grass from visually bleeding into the path.

**Placement:**  
- All along Grand Avenue and all 5 radial paths.
- Continuous line, with occasional gaps (organic wear).

**Production Spec:**
```typescript
// src/world/landscape/PathCurbs.tsx
// Curb stone: boxGeometry [0.1, 0.15, 1.0]
// Color: `#7A7A7A`, roughness 0.9
// Offset from path edge by 0.05 units
// Use <Instances> for all curb stones along all paths
// Random gap: every 15th stone is missing (organic feel)
```

---

### 2.2 The Courtyard Plaza Ring

**Description:**  
A wide circular stone plaza surrounding the Central Courtyard fountain. The plaza is 8 meters in radius, paved with the same stone as the paths but arranged in a concentric pattern — lighter stone in the center ring, darker stone in the outer ring.

**Function:**  
- Hub: the player naturally gathers here before choosing a path.
- Visual anchor: the concentric rings draw the eye to the fountain center.
- Social space: NPCs gather here (talk behavior).

**Placement:**  
- Center: `0, 0, 0` (fountain center)
- Radius: 8 units
- Width: 2 units (ring thickness)

**Production Spec:**
```typescript
// src/world/landscape/CourtyardPlaza.tsx
// Concentric ring: use <RingGeometry> or composed of curved stone segments
// Inner ring: color `#C0C0C0` (lighter)
// Outer ring: color `#A0A0A0` (darker)
// Subtle engraved pattern: concentric circles (normal map or simple geometry)
// Flush with ground: y = -0.01
```

---

## 3. Gardens

### 3.1 The Welcome Garden (Gate → Courtyard)

**Description:**  
A formal garden flanking the Grand Avenue. Symmetrical beds of flowers and low shrubs on both sides, creating a corridor of color. The garden is 4 meters deep on each side of the avenue. Flower colors: warm reds, yellows, and whites (autumn palette).

**Function:**  
- First impression: the player sees beauty immediately upon entering.
- Natural barrier: dense flower beds and shrubs block lateral movement.
- Seasonal feel: autumn colors reinforce the warm, nostalgic tone.

**Placement:**  
- Left: `x = -7 to -3`, `z = +35 to +10`
- Right: `x = +3 to +7`, `z = +35 to +10`
- Flower height: 0.3–0.8m

**Production Spec:**
```typescript
// src/world/landscape/WelcomeGarden.tsx
// Flower beds: clusters of small colored planes (low poly)
// Colors: red `#B22234`, yellow `#FFD700`, white `#F5F5F5`, orange `#FF8C00`
// Cluster size: 3-5 flowers per group, 20+ groups per side
// Shrubs: green spheres (low poly), radius 0.5-1.0, 8 per side
// Use <Instances> for each flower color and shrub size
// y = 0 (ground level); flowers sit on thin stems
```

---

### 3.2 The Scholar's Garden (Hall of Origins)

**Description:**  
A quiet, contemplative garden surrounding the Hall of Origins. Mature oak trees with wide canopies. Stone benches under the trees. A small reflective pond (2×3 meters) near the entrance. The garden feels scholarly and serene.

**Function:**  
- Atmosphere: reinforces the Hall of Origins' "personal story" theme.
- Seating: NPCs sit here (sit behavior).
- Reflection: the pond mirrors the building, creating a beautiful visual moment.

**Placement:**  
- Around Hall of Origins: `x = -10 to +10`, `z = +10 to +20`
- Pond: `x = +5, z = +12`, size 2×3
- Trees: 6 large oaks, scattered
- Benches: 3 under trees

**Production Spec:**
```typescript
// src/world/landscape/ScholarsGarden.tsx
// Oak trees: large trunk (cylinder, radius 0.6, height 4) + canopy (sphere, radius 3, color `#228B22`)
// 6 trees, scattered with 4m minimum spacing
// Pond: flat plane, color `#4682B4` (blue), y = -0.1, reflectivity 0.3
// Pond border: flat stones, color `#A9A9A9`
// Benches: see Benches section
// Ground: slightly darker grass `#3d5a35` (shaded by trees)
```

---

### 3.3 The Innovation Garden (Innovation Center)

**Description:**  
A vibrant, slightly chaotic garden outside the Innovation Center. Modern geometric planters with colorful flowers. A small outdoor whiteboard on a stand (scribbled with marker lines). Scattered prototyping materials — cardboard boxes, small metal frames. The garden feels creative and energetic.

**Function:**  
- Atmosphere: reinforces the Innovation Center's "creative chaos" theme.
- Social: NPCs gather near the whiteboard (talk behavior).
- Discoverable: the prototype materials are small easter eggs.

**Placement:**  
- Around Innovation Center: `x = +15 to +35`, `z = -20 to -10`
- Planters: 5 geometric boxes, color `#FF6B35`, `#4ECDC4`, `#FFE66D`, `#1A535C`, `#F7FFF7`
- Whiteboard: `x = +28, z = -12`, standing on a metal frame

**Production Spec:**
```typescript
// src/world/landscape/InnovationGarden.tsx
// Geometric planters: boxGeometry, various sizes, bright colors
// Flowers: same low-poly planes as Welcome Garden, but brighter colors
// Whiteboard: plane (2×1.5), color white, frame (thin boxes), metal color `#C0C0C0`
// Whiteboard scribbles: colored lines (random, looks like brainstorming)
// Prototype materials: small boxes, cylinders, scattered randomly
// Ground: slightly trampled grass `#5a4a3a` (worn from activity)
```

---

### 3.4 The Zen Garden (Achievement Center)

**Description:**  
A minimalist Japanese-inspired garden behind the Achievement Center. Raked gravel patterns (concentric circles), three large flat stones, and a single small maple tree with red leaves. A stone lantern near the entrance. The garden feels prestigious and quiet.

**Function:**  
- Atmosphere: reinforces the Achievement Center's "gallery" theme.
- Contemplation: the player pauses here, reflecting on achievements.
- Natural barrier: the gravel garden is surrounded by tall hedges on three sides.

**Placement:**  
- Behind Achievement Center: `x = -5 to +5`, `z = -38 to -32`
- Gravel area: 6×6, color `#D3D3D3`
- Raked pattern: concentric rings (thin darker lines)
- Stones: 3 flat stones, color `#808080`, size 0.8×0.5×0.2
- Maple tree: single tree, red canopy `#B22234`, trunk radius 0.3
- Stone lantern: box + cylinder, color `#696969`, height 1.2

**Production Spec:**
```typescript
// src/world/landscape/ZenGarden.tsx
// Gravel: flat plane, color `#D3D3D3`, roughness 0.9
// Raked pattern: concentric ring geometries (very thin), color `#A9A9A9`
// Stones: 3 flat boxes, slight random rotation
// Maple: cylinder trunk + cone canopy (red, `#B22234`)
// Lantern: 3 boxes + 1 cylinder, traditional stone lantern shape
// Surrounding hedge: tall box hedge (see Hedges section), 1.5m high
```

---

### 3.5 The AI Lab Terrace (AI Research Lab)

**Description:**  
A modern, sparse terrace outside the AI Lab. Polished concrete with geometric grass insets. LED strip lighting embedded in the ground (blue). A single abstract metal sculpture (twisted geometric form). The garden feels clinical and futuristic.

**Function:**  
- Atmosphere: reinforces the AI Lab's "high-tech" theme.
- Contrast: the sparse terrace contrasts with the lush gardens elsewhere, making the AI Lab feel distinct.
- Lighting: the blue LED strips glow at dusk, creating a sci-fi feel.

**Placement:**  
- Around AI Lab: `x = -30 to -20`, `z = -20 to -10`
- Terrace: concrete plane, color `#E0E0E0`, with 3 grass insets (squares, 1×1)
- LED strips: thin emissive lines, color `#00FFFF`, intensity 0.5
- Sculpture: twisted metal form, color `#C0C0C0`, height 2m

**Production Spec:**
```typescript
// src/world/landscape/AITerrace.tsx
// Terrace: flat plane, color `#E0E0E0`, smooth, reflective
// Grass insets: square planes, color `#4a6741`, slightly sunken
// LED strips: thin boxes (0.05 × 0.02 × 4), emissive `#00FFFF`, intensity 0.5
// Sculpture: composed of 3-4 twisted/rotated boxes, color `#C0C0C0`, metallic
// No benches, no trees — sparse and intentional
```

---

### 3.6 The Executive Lawn (Founder Institute)

**Description:**  
A perfectly manicured lawn surrounding the elevated Founder Institute. The lawn is a single large oval of pristine grass, darker and richer than the rest of the campus. A single stone bench at the edge of the lawn offers a panoramic view of the entire campus below.

**Function:**  
- Atmosphere: reinforces the Founder Institute's "premium" theme.
- Panoramic view: the bench at the lawn's edge is the best viewpoint on campus.
- Prestige: the lawn is larger and more perfect than any other garden.

**Placement:**  
- Around Founder Institute: `x = -12 to +12`, `z = -58 to -48`
- Oval lawn: 20×12, color `#2d4a22` (rich dark green)
- Bench: single stone bench at `x = 0, z = -48`, facing south (view of campus)

**Production Spec:**
```typescript
// src/world/landscape/ExecutiveLawn.tsx
// Lawn: large oval plane (use <EllipseGeometry> or scale a circle), color `#2d4a22`
// Slightly elevated above surrounding ground: y = 0.02
// Clean edge: sharp transition to surrounding grass (no overlap)
// Bench: single stone bench (see Benches), color `#A9A9A9`, facing south
// No trees, no flowers — minimal and intentional
// Optionally: subtle concentric mowing pattern (very thin darker rings)
```

---

## 4. Trees

### 4.1 Tree Strategy: Layered Canopy

The campus uses three layers of trees to create depth, frame views, and provide natural barriers:

| Layer | Type | Height | Purpose | Count |
|-------|------|--------|---------|-------|
| **Canopy** | Oak, Maple | 5–8m | Visual framing, shade, distant landmark | 12 |
| **Mid-story** | Shrubs, small trees | 2–4m | Path borders, garden edges | 20 |
| **Understory** | Flowers, ferns | 0.3–1m | Ground cover, color, detail | 60+ |

### 4.2 Oak Trees (Canopy Layer)

**Description:**  
Large, mature oak trees with thick trunks and wide, rounded canopies. The trunks are dark brown. The leaves are deep green with hints of autumn yellow and orange. The canopy casts wide, soft shadows on the ground.

**Placement:**
| Location | Count | Purpose |
|----------|-------|---------|
| Grand Avenue (both sides) | 6 | Avenue corridor, framing |
| Scholar's Garden (Hall of Origins) | 6 | Shade, contemplation |
| Behind buildings (east and west edges) | 4 | Campus edge barrier |
| Founder Institute lawn edge | 2 | Frame the panoramic view |

**Total:** 18 oak trees

**Production Spec:**
```typescript
// src/world/landscape/OakTrees.tsx
// Trunk: cylinder, radius 0.5-0.8, height 4-5, color `#5C4033`
// Canopy: sphere or dodecahedron, radius 2.5-3.5, color `#228B22` (with vertex color variation for autumn)
// Shadow: castShadow = true
// 3 size variations: small, medium, large (use <Instances> per size)
// Autumn variation: 30% of trees have canopy color `#DAA520` (golden)
// Sway animation: subtle vertex shader or useFrame rotation (very slow, 0.001 rad/frame)
```

---

### 4.3 Maple Trees (Accent)

**Description:**  
Smaller than oaks, with distinctive red and orange canopies. The trunks are lighter brown. Maples are used as accent trees — solitary, dramatic specimens that draw the eye.

**Placement:**
| Location | Count | Purpose |
|----------|-------|---------|
| Central Courtyard (north edge) | 2 | Color accent, autumn theme |
| Zen Garden (Achievement Center) | 1 | Minimalist focal point |
| Near Innovation Center entrance | 1 | Creative energy (bright red) |
| Secondary path bend | 1 | Discoverable beauty |

**Total:** 5 maple trees

**Production Spec:**
```typescript
// src/world/landscape/MapleTrees.tsx
// Trunk: cylinder, radius 0.3, height 3, color `#8B7355`
// Canopy: sphere, radius 2, color `#B22234` (red) or `#DAA520` (gold)
// 2 color variations: red (60%) and gold (40%)
// Use <Instances> per color
// Slightly more sway than oaks (lighter branches)
```

---

### 4.4 Pine Trees (Edge Barrier)

**Description:**  
Tall, narrow evergreen pine trees. Dark green, dense foliage. Planted in clusters at the campus perimeter to create a natural wall.

**Placement:**
| Location | Count | Purpose |
|----------|-------|---------|
| Campus east edge (x = +50) | 6 | Invisible wall replacement |
| Campus west edge (x = -50) | 6 | Invisible wall replacement |
| Campus north edge (z = -60) | 4 | Behind Founder Institute |
| Founder staircase flanks | 4 | Natural barrier alongside stairs |

**Total:** 20 pine trees

**Production Spec:**
```typescript
// src/world/landscape/PineTrees.tsx
// Trunk: cylinder, radius 0.3, height 5-6, color `#3d2817`
// Foliage: 3 stacked cones (large, medium, small), color `#1a472a`
// Very dense: no light passes through
// Use <Instances> for each cone size (3 <Instances> sets)
// No sway (evergreen, stiff)
// CastShadow = true
```

---

### 4.5 Tree Placement Rules

1. **No trees block paths.** All paths have a clear 3-meter width. Trees are offset by at least 2 meters from path edges.
2. **No trees block building entrances.** Every building entrance has a clear sight line from the path.
3. **Trees frame views.** Trees are placed to the left and right of the path to the Founder Institute, creating a natural "frame" for the hilltop building.
4. **Trees create natural barriers.** Dense pine clusters at the campus edge replace invisible walls. The player sees trees, not a void.
5. **Tree shadows enhance atmosphere.** The directional sun casts long shadows from oak trees across paths, creating a dappled light effect.

---

## 5. Benches

### 5.1 Bench Design

**Description:**  
Simple wooden park benches with horizontal slats and cast-iron legs. The wood is weathered grey-brown. The legs are ornate black iron. Each bench is 2 meters long and 0.8 meters high.

**Placement:**
| Location | Count | Purpose |
|----------|-------|---------|
| Grand Avenue (both sides) | 4 | Rest on the way in |
| Scholar's Garden (under oaks) | 3 | Contemplation, NPC sit behavior |
| Central Courtyard (around fountain) | 4 | Social gathering, NPC talk behavior |
| Innovation Garden | 2 | Creative brainstorming |
| Path to Founder Institute | 3 | Rest during ascent |
| Executive Lawn edge | 1 | Panoramic view |
| Zen Garden | 1 | Meditation |
| Secondary path (hidden) | 1 | Easter egg discovery spot |

**Total:** 19 benches

**Production Spec:**
```typescript
// src/world/landscape/Benches.tsx
// Seat: 3-4 thin boxes, color `#8B7D6B` (weathered wood), length 2.0
// Legs: 2 ornate iron frames, color `#1a1a1a`, height 0.8
// Use <Instances> for all benches (same geometry, varied rotation)
// 3 orientation variations: facing path, facing building, facing view
// y = 0 (ground level), sit height = 0.45
// NPC sit position: bench position + y=0.45, facing bench direction
```

---

### 5.2 The "Keyboard Key" Bench (Easter Egg)

**Description:**  
One bench near the Innovation Center is shaped like a large keyboard key. It is rectangular with rounded corners, grey in color, and has the letter "S" embossed on top.

**Placement:**  
- `x = +22, z = -12` (Innovation Garden)

**Function:**  
- Easter egg: a nod to the developer's journey (coding, keyboard, Subash's name starts with S).
- Visual interest: breaks the pattern of identical benches.

**Production Spec:**
```typescript
// src/world/landscape/KeyboardBench.tsx
// Shape: rounded box (use <RoundedBox> from Drei or simple box with beveled edges)
// Color: `#C0C0C0` (grey key)
// Letter "S": small embossed text (Drei <Text> or normal map)
// Height: 0.5 (lower than normal bench, like a keycap)
// Size: 1.5 × 0.8
// y = 0.05 (very low, almost ground level)
```

---

## 6. Fountains

### 6.1 The Central Courtyard Fountain (Already Built)

**Status:** Exists in Sprint 1. Enhance with:
- **Four corner jets:** Small water jets at the four corners of the fountain base, arcing inward.
- **Underwater lighting:** Warm point light at the base of the fountain, creating a glow from below.
- **Sound zone:** The fountain is audible within 10 meters. Soft bubbling water sound.

**Enhancement Spec:**
```typescript
// src/world/landscape/FountainEnhancement.tsx
// Corner jets: 4 small particle systems (Drei <Sparkles> or simple upward-moving spheres)
// Jet color: `#87CEEB` (light blue), opacity 0.6
// Underwater light: <pointLight> at fountain center, y=0.2, color `#ffdfba`, intensity 0.5
// Sound: ambient fountain audio (if audio system implemented in Sprint 7)
```

---

### 6.2 The Zen Garden Water Basin (Achievement Center)

**Description:**  
A small stone basin near the Zen Garden's maple tree. A thin stream of water pours from a bamboo spout into the basin. The water overflows gently into a small gravel bed below.

**Placement:**  
- `x = -2, z = -34` (Zen Garden)

**Function:**  
- Atmosphere: the sound of trickling water adds tranquility.
- Visual detail: a traditional Japanese tsukubai (water basin).

**Production Spec:**
```typescript
// src/world/landscape/ZenBasin.tsx
// Basin: stone bowl, hemisphere geometry, color `#808080`, radius 0.4
// Water surface: flat plane inside basin, color `#4682B4`, y = 0.1
// Bamboo spout: thin cylinder, color `#D2B48C`, angled 30°
// Water stream: thin cylinder from spout to basin, color `#87CEEB`, opacity 0.7
// Overflow: small plane on gravel bed, color `#4682B4`, opacity 0.3
// Gravel bed: around basin, 1×1, color `#D3D3D3`
```

---

### 6.3 The AI Lab Water Feature (AI Research Lab)

**Description:**  
A modern, minimalist water feature on the AI Lab terrace: a narrow channel of water running across the concrete, reflecting the blue LED strips. The water is perfectly still and mirror-like.

**Placement:**  
- `x = -25, z = -15` (AI Lab terrace, running east-west)

**Function:**  
- Atmosphere: the still water reflects the building and lights, creating a futuristic mirror effect.
- Contrast: the still water contrasts with the bubbling courtyard fountain.

**Production Spec:**
```typescript
// src/world/landscape/AIWaterFeature.tsx
// Channel: thin rectangular plane, 0.2 × 4, color `#4682B4`, highly reflective
// y = 0.01 (flush with terrace)
// Reflection: use Drei <Reflector> or high metalness/roughness material
// LED reflection: the blue LED strips reflect in the water surface
// No movement — perfectly still
```

---

## 7. Lighting

### 7.1 Pathway Lighting (Street Lamps)

**Description:**  
Elegant Victorian-style street lamps along all major paths. Each lamp is a tall iron pole (3.5m) with a warm-glowing lantern at the top. The light is a warm yellow (`#ffdfba`), with a small point light radius of 5 meters.

**Placement:**
| Path | Lamp Count | Spacing |
|------|------------|---------|
| Grand Avenue | 8 | Every 5 meters |
| Path to Hall of Origins | 4 | Every 4 meters |
| Path to AI Lab | 4 | Every 4 meters |
| Path to Innovation Center | 4 | Every 4 meters |
| Path to Achievement Center | 5 | Every 4 meters |
| Path to Founder Institute | 6 | Every 4 meters |
| Secondary path | 2 | At each end |

**Total:** 33 street lamps

**Function:**  
- **Guidance:** the lamps create a warm path of light. The player is drawn toward the lit areas.
- **Safety:** paths are well-lit; gardens between paths are dimmer, discouraging off-path exploration.
- **Atmosphere:** warm, inviting, golden-hour feel even at midday.

**Production Spec:**
```typescript
// src/world/landscape/StreetLamps.tsx
// Pole: cylinder, radius 0.05, height 3.5, color `#1a1a1a` (iron)
// Lantern base: small box, color `#1a1a1a`
// Lantern glass: emissive sphere or box, color `#ffdfba`, emissive intensity 0.8
// Light: <pointLight> at top, color `#ffdfba`, intensity 0.6, distance 5, decay 2
// Use <Instances> for all 33 lamps (same geometry)
// Shadow: castShadow = true (lantern casts soft shadow on ground)
// Night mode (post-MVP): lamps become primary light sources; paths glow
```

---

### 7.2 Building Entrance Lighting

**Description:**  
Each building entrance has accent lighting: warm spotlights above the doorway pointing down at the entrance. The light creates a welcoming pool at the door.

**Placement:**  
- One spotlight above each of the 5 building entrances.
- Color: `#ffdfba` (warm, consistent with street lamps)
- Intensity: 0.8
- Angle: 30° downward

**Production Spec:**
```typescript
// src/world/landscape/EntranceLights.tsx
// Housing: small box above door, color `#1a1a1a`
// Light: <SpotLight> from housing, color `#ffdfba`, intensity 0.8, angle 30°, penumbra 0.5
// Target: entrance ground (y = 0)
// 5 lights total, one per building
// castShadow = true
```

---

### 7.3 The Founder Staircase Lighting

**Description:**  
Small warm lights embedded in the balustrade of the Founder Staircase. One light every 3 steps. The lights create a golden path up the hill, making the staircase feel ceremonial and important.

**Placement:**  
- 4 small lights embedded in the balustrade (left and right)
- Position: every 3 steps, at y = step height + 0.3
- Color: `#ff8c42` (slightly warmer than street lamps, golden)
- Intensity: 0.5

**Production Spec:**
```typescript
// src/world/landscape/StaircaseLights.tsx
// Housing: small sphere or box embedded in balustrade, color `#1a1a1a`
// Light: <pointLight>, color `#ff8c42`, intensity 0.5, distance 3
// 4 lights per side (left and right), 8 total
// castShadow = false (too many small lights; shadow cost not worth it)
```

---

### 7.4 The AI Lab LED Strips

**Description:**  
Thin blue LED strip lights embedded in the ground of the AI Lab terrace. They create a futuristic runway effect leading to the entrance.

**Placement:**  
- Two parallel strips, 0.5m apart, leading from the path to the AI Lab entrance
- Length: 6 meters
- Color: `#00FFFF` (cyan), emissive intensity 0.5

**Production Spec:**
```typescript
// src/world/landscape/AI_LED_Strips.tsx
// Strip: thin box (0.05 × 0.02 × 6), color `#00FFFF`, emissive intensity 0.5
// 2 strips, parallel, 0.5 apart
// y = 0.01 (flush with terrace)
// No <pointLight> — just emissive material (cheaper, no shadow cost)
// Post-MVP: animate pulse (intensity oscillates 0.3-0.7)
```

---

### 7.5 The Courtyard Fountain Lighting

**Description:**  
Underwater warm light at the base of the fountain. The light glows upward through the water, creating a magical centerpiece.

**Placement:**  
- One point light at fountain center, y = 0.2
- Color: `#ffdfba` (warm)
- Intensity: 0.5

**Production Spec:**
```typescript
// src/world/landscape/FountainLight.tsx
// Light: <pointLight> at fountain center, y=0.2, color `#ffdfba`, intensity 0.5, distance 8
// Creates warm glow from below the water surface
// castShadow = false (water is transparent, shadow not visible)
```

---

### 7.6 Lighting Budget

| Light Type | Count | Total |
|------------|-------|-------|
| Street lamp point lights | 33 | 33 |
| Entrance spotlights | 5 | 5 |
| Staircase lights | 8 | 8 |
| Fountain light | 1 | 1 |
| AI LED strips (emissive only) | 2 | 0 (no light object) |
| **Total dynamic lights** | | **47** |

**Note:** The performance budget is < 8 lights visible at any time. Most lights are distant and culled by frustum. The campus is designed so that only 5-8 lights are visible from any single position. The remaining lights are beyond the camera's view or too distant to matter.

**Optimization:**  
- Use `distance` and `decay` on point lights to limit their effective range.
- Use emissive materials for AI LED strips (no light object needed).
- Cull lights beyond 30m from the player (update in `useFrame` if needed, or rely on frustum culling).

---

## 8. Hedges

### 8.1 Hedge Design

**Description:**  
Formal, manicured boxwood hedges. Dense, rectangular blocks of dark green foliage. The hedges are 1.2–1.5 meters high and 0.4 meters thick. They have clean, sharp edges (not organic blobs).

**Placement:**
| Location | Count | Purpose |
|----------|-------|---------|
| Grand Avenue sides (outer edge of gardens) | 2 runs × 25m | Avenue corridor barrier |
| Courtyard perimeter (between radial paths) | 5 segments | Path separation, garden enclosure |
| Zen Garden (3 sides) | 3 runs × 6m | Privacy enclosure |
| Secondary path (both sides) | 2 runs × 15m | Tunnel-like walkway |
| Campus edge (between pine trees) | 4 runs × 10m | Additional edge barrier |
| AI Lab terrace border | 2 runs × 8m | Modern geometric enclosure |
| Founder Institute lawn edge | 1 oval run × 20m | Lawn boundary |

**Total:** ~120 meters of hedge

**Function:**  
- **Natural barrier:** hedges block the player without needing an invisible wall. The player sees a dense green wall and instinctively does not try to walk through it.
- **Path definition:** hedges separate paths from gardens, making routes clear.
- **Privacy:** the Zen Garden hedges create a secluded, contemplative space.
- **Geometry:** sharp rectangular hedges contrast with organic trees, creating visual variety.

**Production Spec:**
```typescript
// src/world/landscape/Hedges.tsx
// Hedge segment: boxGeometry, width 1.0, height 1.2-1.5, depth 0.4
// Color: `#1a472a` (dark green), roughness 0.9
// Use <Instances> for all hedge segments (same geometry, varied position/rotation)
// 3 height variations: 1.2, 1.3, 1.5 (for visual variety)
// Sharp edges: no rounding
// Shadow: castShadow = true, receiveShadow = true
// Collider: CuboidCollider matching hedge bounds (player cannot walk through)
```

---

### 8.2 Hedge Gaps (Openings)

**Description:**  
Hedges are not continuous. Strategic gaps create openings that signal "enter here."

| Gap Location | Purpose |
|-------------|---------|
| Grand Avenue → Courtyard | Main entrance to courtyard |
| Path to Hall of Origins | Garden entrance |
| Path to AI Lab | Terrace entrance |
| Path to Innovation Center | Garden entrance |
| Secondary path midpoint | Discoverable shortcut |
| Zen Garden (single gap) | Entrance to contemplation space |

**Gap Design:**  
- Gap width: 3 meters (wide enough for player + NPC).
- Gap has a small stone arch or two decorative pillars framing it (like a mini gateway).
- The gap is the only break in an otherwise continuous hedge line.

**Production Spec:**
```typescript
// Gap pillars: small stone boxes, 0.3 × 0.3 × 1.5, color `#A9A9A9`
// One pillar on each side of the gap
// Optional: small arch connecting pillars (thin cylinder or box)
// 6 gaps total, each with 2 pillars
```

---

### 8.3 Hedge Collision

**Critical:** Every hedge segment must have a `CuboidCollider` so the player cannot walk through it. The hedge is a visual + physical barrier.

```typescript
// Each hedge segment:
<RigidBody type="fixed" colliders={false}>
  <mesh>
    <boxGeometry args={[1.0, 1.2, 0.4]} />
    <meshStandardMaterial color="#1a472a" roughness={0.9} />
  </mesh>
  <CuboidCollider args={[0.5, 0.6, 0.2]} />
</RigidBody>
```

---

## 9. Decorative Walls

### 9.1 The Campus Perimeter Wall (Low Stone Wall)

**Description:**  
A low stone wall (0.8m high) runs along the southern edge of the campus, behind the Main Entrance gate. The wall is made of irregular stone blocks, weathered and grey. It creates a clear boundary without blocking the view.

**Placement:**  
- Runs from `x = -20` to `x = +20` at `z = +48` (just behind the gate)
- Height: 0.8m
- Thickness: 0.3m

**Function:**  
- Boundary: the player sees the wall and knows "this is the edge of the campus."
- View: low enough to see over; the player sees the world beyond (sky, distant hills).
- Natural: irregular stone looks organic, not institutional.

**Production Spec:**
```typescript
// src/world/landscape/PerimeterWall.tsx
// Wall segment: box, 1.0 × 0.8 × 0.3, color `#8B8B8B`, roughness 0.9
// 40 segments, irregularly placed (slight gaps, slight height variation 0.7-0.9)
// Use <Instances> with varied position and scale
// No collider needed (hedges and trees beyond provide the real barrier)
// Or: add CuboidCollider if the wall is the primary barrier here
```

---

### 9.2 The Founder Institute Balustrade

**Description:**  
An elegant stone balustrade running along the edge of the Founder Institute hill. It has decorative pillars every 2 meters and a flat stone railing between them. The balustrade is 1.0m high.

**Placement:**  
- Runs along the south and east edges of the Founder Institute platform
- Length: 16 meters (south) + 12 meters (east) = 28 meters total

**Function:**  
- Safety: prevents the player from falling off the hill.
- Elegance: the balustrade matches the premium feel of the Founder Institute.
- View: the player can lean against the balustrade and look out over the campus.

**Production Spec:**
```typescript
// src/world/landscape/FounderBalustrade.tsx
// Pillars: box, 0.3 × 0.3 × 1.0, color `#A9A9A9`, spaced every 2 meters
// Railing: thin box, 0.15 × 0.1, connecting pillars, color `#A9A9A9`
// Use <Instances> for pillars and railings separately
// Collider: CuboidCollider along the railing line
// Total: 14 pillars, 14 railings
```

---

### 9.3 The Campus Map Wall (Courtyard)

**Description:**  
A large stone wall with a carved campus map near the Central Courtyard. The map is a simplified top-down view of the campus, with building names and path lines. The wall is 3 meters wide and 2 meters high.

**Placement:**  
- `x = +8, z = +5` (courtyard edge, near the path to Innovation Center)

**Function:**  
- Wayfinding: the player can read the map and understand the campus layout.
- Immersion: a real university would have a campus map.
- Detail: the carved map is a beautiful visual element.

**Production Spec:**
```typescript
// src/world/landscape/CampusMapWall.tsx
// Wall: box, 3 × 2 × 0.2, color `#A9A9A9` (stone)
// Map plane: box, 2.5 × 1.5, color `#F5F5F5` (parchment), attached to wall face
// Map details: simplified lines (building outlines, paths) in `#333333`
// Building labels: Drei <Text> on the map plane, small, color `#333333`
// "You are here" dot: red dot at center, color `#B22234`
// Optional: small stone bench in front of the map (for reading)
```

---

### 9.4 The Innovation Center Whiteboard Wall

**Description:**  
A large outdoor whiteboard mounted on a metal frame in the Innovation Garden. It is covered in colorful marker scribbles, diagrams, and sticky notes (represented as small colored planes).

**Placement:**  
- `x = +28, z = -12` (Innovation Garden)
- Size: 2 × 1.5 meters

**Function:**  
- Atmosphere: reinforces the creative, brainstorming energy of the Innovation Center.
- Detail: the scribbles hint at the projects inside.
- Social: NPCs gather near the whiteboard (talk behavior).

**Production Spec:**
```typescript
// src/world/landscape/WhiteboardWall.tsx
// Frame: metal boxes, color `#C0C0C0`, 2 × 1.5
// Board: plane, color white, 1.9 × 1.4
// Scribbles: 20-30 thin colored lines (random paths), colors: `#FF6B35`, `#4ECDC4`, `#1A535C`, `#FFE66D`
// Sticky notes: 10 small colored planes (0.1 × 0.1), random colors, scattered on board
// Marker tray: thin box at bottom, color `#C0C0C0`, holding 3 marker cylinders
```

---

## 10. Natural Barriers (No Invisible Walls)

### 10.1 Barrier Strategy

The campus uses **layered natural barriers** instead of invisible walls. The player should never hit an invisible wall and feel confused. Instead, they should see a clear physical reason why they cannot go further.

| Zone | Barrier 1 | Barrier 2 | Barrier 3 | Result |
|------|-----------|-----------|-----------|--------|
| Campus south edge | Low stone wall | Dense oak trees | — | Player sees wall + trees; knows it's the edge |
| Campus east edge | Dense pine trees | Tall hedge | — | Impenetrable green wall |
| Campus west edge | Dense pine trees | Tall hedge | — | Impenetrable green wall |
| Campus north edge | Dense pine trees | — | — | Hilltop + trees; feels like the end |
| Between paths | Hedges | Garden beds | Flower clusters | Player stays on path; gardens are "not for walking" |
| Behind buildings | Hedges | Trees | — | Back alleys are narrow and enclosed |
| AI Lab terrace | Hedge border | Concrete edge | — | Terrace is clearly defined |

### 10.2 The "Soft Edge" Technique

At the campus perimeter, the player sees a sequence of barriers that gradually become impassable:

1. **Path ends** (no more stone to follow)
2. **Hedge begins** (visual barrier, collider)
3. **Behind hedge: dense pine trees** (visual barrier, no collider needed)
4. **Beyond trees: fog** (world fades to fog color; player cannot see past)

The player never hits a hard invisible wall. They simply run out of reasons to continue forward.

### 10.3 The "Gap Clue" Technique

When the player sees a gap in a hedge, they know it is an opening:

- **Small gap (1m):** "This is a visual detail, not a path."
- **Medium gap (2m):** "This might be a path, but it's narrow."
- **Large gap (3m) with stone pillars:** "This is clearly an entrance. Enter here."

All functional gaps have **pillars or an arch** to signal "this is an entrance." Decorative gaps have no frame and are narrower.

---

## 11. Production Checklist

### 11.1 File Structure

```
src/world/landscape/
├── index.ts                      # Barrel exports
├── GrandAvenue.tsx               # Main entrance path
├── RadialPaths.tsx               # 5 paths from courtyard
├── SecondaryPath.tsx             # Shortcut behind Hall of Origins
├── FounderStaircase.tsx          # Hilltop staircase
├── PathCurbs.tsx                # Edge stones for all paths
├── CourtyardPlaza.tsx            # Concentric ring around fountain
├── WelcomeGarden.tsx            # Gate → courtyard gardens
├── ScholarsGarden.tsx           # Hall of Origins garden
├── InnovationGarden.tsx         # Innovation Center garden
├── ZenGarden.tsx                # Achievement Center garden
├── AITerrace.tsx                # AI Lab terrace
├── ExecutiveLawn.tsx            # Founder Institute lawn
├── OakTrees.tsx                 # Large canopy trees
├── MapleTrees.tsx               # Accent trees
├── PineTrees.tsx                # Edge barrier trees
├── Benches.tsx                  # All park benches
├── KeyboardBench.tsx            # Easter egg bench
├── FountainEnhancement.tsx      # Jets + underwater light
├── ZenBasin.tsx                 # Japanese water basin
├── AIWaterFeature.tsx           # Still water channel
├── StreetLamps.tsx              # 33 path lights
├── EntranceLights.tsx           # 5 building spotlights
├── StaircaseLights.tsx          # 8 Founder stair lights
├── AI_LED_Strips.tsx            # Blue terrace strips
├── FountainLight.tsx            # Underwater glow
├── Hedges.tsx                   # All hedge segments
├── PerimeterWall.tsx            # South edge wall
├── FounderBalustrade.tsx        # Hilltop railing
├── CampusMapWall.tsx            # Courtyard map
├── WhiteboardWall.tsx           # Innovation whiteboard
└── BarrierSystem.tsx            # Validation + collision audit
```

### 11.2 Performance Budget

| Element | Target | Optimization |
|---------|--------|------------|
| Path slabs | < 200 instances | `<Instances>` per path type |
| Trees | < 5 draw calls | `<Instances>` per tree type (oak, maple, pine) |
| Benches | 1 draw call | `<Instances>` for all benches |
| Street lamps | 1 draw call | `<Instances>` for all lamps |
| Hedges | 1 draw call | `<Instances>` for all hedge segments |
| Flowers | 2-3 draw calls | `<Instances>` per color |
| Total landscape draw calls | < 50 | All instances + few unique meshes |
| Total campus draw calls | < 150 | Landscape + buildings + player |

### 11.3 Material Palette

| Material | Color | Roughness | Notes |
|----------|-------|-----------|-------|
| Stone path | `#A9A9A9` | 0.8 | Weathered, worn |
| Stone curb | `#7A7A7A` | 0.9 | Darker than path |
| Stone plaza (inner) | `#C0C0C0` | 0.8 | Lighter ring |
| Stone plaza (outer) | `#A0A0A0` | 0.8 | Darker ring |
| Gravel | `#808080` | 0.9 | Secondary path |
| Grass (general) | `#4a6741` | 1.0 | Main ground |
| Grass (shaded) | `#3d5a35` | 1.0 | Under trees |
| Grass (worn) | `#5a4a3a` | 1.0 | Innovation Garden |
| Grass (executive) | `#2d4a22` | 1.0 | Founder lawn |
| Hedge | `#1a472a` | 0.9 | Dark boxwood |
| Oak trunk | `#5C4033` | 0.9 | Dark brown |
| Oak canopy | `#228B22` | 0.8 | Deep green |
| Oak canopy (autumn) | `#DAA520` | 0.8 | Golden variant |
| Maple trunk | `#8B7355` | 0.9 | Light brown |
| Maple canopy (red) | `#B22234` | 0.8 | Red variant |
| Pine trunk | `#3d2817` | 0.9 | Very dark brown |
| Pine foliage | `#1a472a` | 0.9 | Very dark green |
| Bench wood | `#8B7D6B` | 0.9 | Weathered grey-brown |
| Bench iron | `#1a1a1a` | 0.7 | Ornate black iron |
| Wall stone | `#8B8B8B` | 0.9 | Perimeter wall |
| Balustrade stone | `#A9A9A9` | 0.8 | Founder hill railing |
| Lantern glass (emissive) | `#ffdfba` | 0.0 | Warm glow, emissive intensity 0.8 |
| LED strip (emissive) | `#00FFFF` | 0.0 | Cyan glow, emissive intensity 0.5 |
| Water surface | `#4682B4` | 0.3 | Reflective, transparent |
| Flower (red) | `#B22234` | 0.8 | Autumn red |
| Flower (yellow) | `#FFD700` | 0.8 | Autumn yellow |
| Flower (white) | `#F5F5F5` | 0.8 | Autumn white |
| Flower (orange) | `#FF8C00` | 0.8 | Autumn orange |
| Concrete (AI terrace) | `#E0E0E0` | 0.3 | Smooth, modern |
| Gravel (Zen) | `#D3D3D3` | 0.9 | Raked gravel |
| Zen stone | `#808080` | 0.9 | Flat meditation stones |
| Lantern stone | `#696969` | 0.9 | Traditional lantern |
| Sculpture metal | `#C0C0C0` | 0.2 | AI Lab abstract art |
| Whiteboard | `#FFFFFF` | 0.9 | Innovation whiteboard |
| Whiteboard frame | `#C0C0C0` | 0.7 | Metal frame |
| Planter (various) | `#FF6B35`, `#4ECDC4`, `#FFE66D`, `#1A535C`, `#F7FFF7` | 0.8 | Bright colors |
| Keyboard key | `#C0C0C0` | 0.5 | Easter egg bench |

---

## 12. Concept Prompts (For AI Art / Reference)

Use these prompts to generate reference images, mood boards, or AI art for the campus landscape.

### 12.1 Overall Campus

```
A stylized 3D university campus in autumn, warm golden hour lighting, 
green lawns with fallen orange and red leaves, modern glass buildings 
mixed with traditional brick architecture, stone pathways, oak trees, 
a central fountain, students walking, peaceful and inspiring atmosphere, 
game environment concept art, low-poly aesthetic, clean and inviting
```

### 12.2 Grand Avenue

```
A wide stone avenue leading to a modern university campus gate, 
flanked by formal gardens with red and yellow autumn flowers, 
 oak trees creating a natural corridor, warm street lamps, 
stone curb edges, stylized 3D game environment, golden hour lighting, 
inviting and welcoming atmosphere
```

### 12.3 Central Courtyard

```
A university courtyard with a central fountain, concentric stone plaza, 
5 stone paths radiating like spokes, surrounded by modern and traditional 
buildings, oak trees, benches, students sitting and talking, 
autumn leaves, warm golden light, stylized 3D game environment, 
peaceful and social hub
```

### 12.4 Scholar's Garden (Hall of Origins)

```
A quiet scholarly garden with mature oak trees, a small reflective pond, 
stone benches, a traditional brick building in the background, 
autumn leaves on the ground, dappled sunlight through the canopy, 
peaceful and contemplative atmosphere, stylized 3D game environment
```

### 12.5 Innovation Garden

```
A vibrant creative garden outside a modern glass building, 
geometric planters with bright flowers, an outdoor whiteboard with colorful 
scribbles, prototype materials scattered around, bean bag chairs, 
startup energy, stylized 3D game environment, bright and energetic
```

### 12.6 Zen Garden (Achievement Center)

```
A minimalist Japanese-inspired garden with raked gravel patterns, 
three flat meditation stones, a single red maple tree, a stone lantern, 
white marble building in the background, peaceful and prestigious, 
stylized 3D game environment, quiet and contemplative
```

### 12.7 AI Lab Terrace

```
A modern minimalist terrace outside a futuristic glass building, 
polished concrete with geometric grass insets, blue LED strip lighting, 
an abstract metal sculpture, sparse and clinical, cool blue tones, 
stylized 3D game environment, high-tech and futuristic
```

### 12.8 Founder Institute Hilltop

```
A premium executive building on a slight hilltop, wide stone staircase 
with balustrades leading up, warm golden lights along the stairs, 
a perfectly manicured oval lawn, a stone bench overlooking the campus below, 
panoramic view, prestigious and inspiring, stylized 3D game environment, 
sunset lighting
```

### 12.9 Street Lamp Detail

```
A Victorian-style iron street lamp with a warm glowing lantern, 
stone pathway below, autumn leaves scattered, dappled shadows from oak trees, 
stylized 3D game asset, warm golden light, inviting atmosphere
```

### 12.10 Hedge with Stone Pillars

```
A formal boxwood hedge with a gap entrance, two stone pillars framing 
the opening, stone path leading through, autumn garden beyond, 
stylized 3D game environment, natural barrier, inviting entrance
```

---

*End of Landscape Master Plan. The landscape is the tutorial. Build it beautifully.*
