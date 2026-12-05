# University Campus Signage System
## Premium Branding & Wayfinding Specification

---

| Field | Value |
|---|---|
| **Institution** | [Institution Name — to be customized] |
| **System Version** | 1.0 |
| **Date** | 2026-06-27 |
| **Classification** | Brand Standard — Interior & Exterior Signage |
| **Prepared for** | Production Implementation |

---

## Design Foundation

### Brand Personality

The signage system embodies **"scholarly gravitas meets contemporary clarity."** Every sign should feel like it belongs to an institution that has been here for centuries but is not constrained by them. The design language draws from three traditions:

1. **Classical Inscription** — The weight and permanence of carved stone lettering, translated into precision manufacturing.
2. **Modernist Typography** — The discipline of Swiss grid systems and functional clarity.
3. **Japanese Craft** — The principle that restraint is a form of excellence. Nothing extraneous. Every element earns its place.

### Color System

| Role | Name | Hex | Usage |
|---|---|---|---|
| **Primary** | Obsidian Navy | `#1A2332` | Primary text, structural frames, monument signs |
| **Secondary** | Parchment | `#F4EFE6` | Sign backgrounds, panel fills |
| **Accent** | University Gold | `#C9A84C` | Institution logo, active states, navigation highlights |
| **Accent Dark** | Aged Bronze | `#8B6914` | Embossed details, aged variants |
| **Subdued** | Warm Slate | `#6B7280` | Secondary labels, metadata |
| **Alert** | Heritage Red | `#9B2335` | Emergency exits, fire safety only |
| **Safety Green** | Forest | `#2D5016` | Accessibility, first aid, assembly points |
| **Surface** | Chalk White | `#FAFAF8` | Exterior sign faces, chalkboard variants |

### Typography

**Primary Typeface: Canela** (Display) + **Neue Haas Grotesk** (Body/UI)

| Application | Font | Weight | Size Range | Tracking |
|---|---|---|---|---|
| Monument / Entrance | Canela | 300 Light / 700 Bold | 120–400px | -0.02em |
| Building Names | Canela | 700 Bold | 48–96px | -0.01em |
| Department Signs | Neue Haas Grotesk | 500 Medium | 24–36px | 0.05em |
| Room Numbers | Neue Haas Grotesk | 700 Bold | 32–48px | 0.15em |
| Wayfinding Labels | Neue Haas Grotesk | 400 Regular | 14–18px | 0.08em |
| Body Text (Info Boards) | Neue Haas Grotesk | 400 Regular | 16–20px | 0.02em |
| Braille / Tactile | Unified English Braille | — | Per spec | — |

**Fallback Stack:**
```
Canela → Freight Display Pro → Georgia → serif
Neue Haas Grotesk → Inter → Helvetica Neue → system-ui → sans-serif
```

### Spatial System

All signage uses an **8px base grid**:
- Minimum margin from content to sign edge: **32px**
- Internal hierarchy spacing: **16px / 24px / 32px / 48px**
- Icon-to-text gap: **12px**
- Sign height-to-width ratio preference: **3:5** (monument), **4:3** (wall), **1:3** (directional arrows)

### Materials Palette

| Material | Usage | Finish |
|---|---|---|
| **Cast Bronze** | Monument signs, entrance lettering | Satin matte, patina accents |
| **Brushed Aluminum** | Wayfinding signs, room numbers | Type III anodized, satin |
| **Lacquered Steel** | Exterior wayfinding posts | Powder coat, RAL-matched |
| **Tempered Glass** | Directory panels, glass door signs | Frosted, UV-printed |
| **Vinyl Overlaminate** | Floor decals, window films | Anti-slip, matte |
| **Painted Aluminum** | Department signs | 2-pack polyurethane, matte |
| **Reconstituted Stone** | Memorial / heritage signs | Honed finish |

---

## 1. Main Entrance Signage

### A. Primary Monument Sign

**Location:** Main vehicular entrance, campus boundary. Visible at 80m distance minimum.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              [UNIVERSITY LOGO — 200px height]               │
│                                                             │
│        ══════════════════════════════════════════          │
│                                                             │
│              [ UNIVERSITY NAME ]                            │
│           [ Tagline / Latin Motto ]                         │
│                                                             │
│     [ Building silhouette mark / campus mark ]             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
 Height: 2400mm  |  Width: 3600mm  |  Material: Cast Bronze
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | 3600mm W × 2400mm H × 120mm D |
| **Materials** | Body: Cast bronze, satin finish. Inlay: University Gold fill, recessed 3mm. Background: Obsidian Navy, matte. |
| **Foundation** | Reinforced concrete plinth, 300mm reveal above grade |
| **Lighting** | Concealed LED backlight on logo and institution name. Warm white 3000K. Photocell-activated at dusk. |
| **Typography** | Institution name: Canela 700 Bold, 280px, centered. Motto: Canela 300 Light Italic, 80px, spaced. |
| **Logo** | Gold inlay, 200mm height, flush top. Consistent with brand guidelines. |
| **Installation** | Zero-sightline clearance on all sides. Anchored via stainless steel threaded rods into concrete foundation. |

### B. Pedestrian Gateway Sign

**Location:** Primary walking entrance from public transit / main road.

```
┌────────────────────────────────────────┐
│                                        │
│    [LOGO]      [UNIVERSITY NAME]       │
│                                        │
│    ─────────────────────────────────   │
│                                        │
│         Welcome to Campus              │
│      [Campus name in local script]     │
│                                        │
└────────────────────────────────────────┘
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | 2400mm W × 1200mm H × 60mm D |
| **Materials** | Obsidian Navy powder-coated aluminum panel. Text in University Gold vinyl with embossed border frame. |
| **Mounting** | Steel I-beam posts, 100mm × 100mm, anthracite powder coat. Set in concrete footings. |
| **Lighting** | Gooseneck LED fixtures, 4000K, positioned above and angled 45° onto sign face. |
| **Accessibility** | Braille translation of institution name below main text, Grade 2, mounted on lower rail. |

### C. Visitor Entry Pavilion

**Location:** First point of visitor contact after passing the pedestrian gateway.

**Components:**
- Welcome totem (double-sided, 1800mm × 600mm × 600mm)
- Campus hours board (changeable vinyl insert system)
- Security check-in prompt
- QR code for digital campus map

---

## 2. Department Signs

### Design Language

Department signs hang at eye level at the entrance of each departmental building. They are **architectural** — they belong to the building, not to a template.

### Standard Departmental Header Sign

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│   DEPARTMENT OF                                           [DEPT LOGO]│
│   ─────────────────────────────────────────────────────────          │
│   [Department Full Name in English]                                  │
│   [Department Full Name in Local Script — if applicable]             │
│                                                                      │
│   [Floor / Wing indicator]     [Building number]                     │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
 Height: 600mm  |  Width: 1200–2400mm (scaled to facade width)
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | Width: proportional to building entrance (800–2400mm). Height: 600mm standard. |
| **Background** | Parchment `#F4EFE6` — optional: brushed aluminum `#D4D4D4` for modern buildings |
| **Text Color** | Obsidian Navy `#1A2332` for department name. University Gold for "DEPARTMENT OF" prefix label. |
| **Border** | 3mm Obsidian Navy frame inset 16px from all edges |
| **Mounting** | Surface-mounted on architectural panel or suspended from canopy. Concealed hardware. |
| **Typography** | "DEPARTMENT OF": Neue Haas Grotesk 500 Medium, 14px, 0.15em tracking, all caps. Full name: Canela 700 Bold, 36–48px. Local script: 32px. |
| **Department Logo** | Optional. Positioned top-right, max 120px height. Must be pre-approved by Brand Office. |

### Variants

| Variant | Context | Modification |
|---|---|---|
| **Research Institute** | Research centers | "INSTITUTE FOR" prefix replaces "DEPARTMENT OF" |
| **School / College** | School-level units | "SCHOOL OF" label, larger format (1200mm H) |
| **Faculty Sign** | Multi-department buildings | Horizontal stacked layout with building code header |
| **Sub-department** | Within a department | Smaller scale, indented under parent department |
| **Temporary** | New programs, construction | Vinyl on acrylic, "TENTATIVE" badge in bottom corner |

---

## 3. Building Names

### Design Philosophy

Building names are the **landmarks of the campus**. They appear on freestanding monuments, on the building facade itself, and on all wayfinding. They must be instantly legible from both near (walking) and far (driving) distances.

### A. Freestanding Building Monument

**Location:** Adjacent to main building entrance, at pedestrian eye level.

```
    ┌──────────────────────────────────┐
    │                                  │
    │      BUILDING ABBREVIATION       │
    │           (3-char max)           │
    │                                  │
    │   ─────────────────────────────  │
    │                                  │
    │     [ Full Building Name ]       │
    │    [ Year Established / # ]      │
    │                                  │
    │                                  │
    └──────────────────────────────────┘
  Height: 1200mm  |  Width: 900mm  |  Cast Aluminum
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | 900mm W × 1200mm H × 80mm D |
| **Materials** | Body: Obsidian Navy cast aluminum, powder coat. Text: University Gold filled aluminum inlay. Base: granite plinth 100mm. |
| **Typography** | Abbreviation: Neue Haas Grotesk 700 Bold, 96px, spaced 0.2em. Full name: Canela 700 Bold, 48px. Year: Neue Haas Grotesk 400 Regular, 24px. |
| **Lighting** | None required — reflective materials used for nighttime legibility. Optional: recessed LED at base. |
| **Orientation** | Always perpendicular to the primary pedestrian path. Never parallel to building wall. |

### B. Building Facade Lettering

**Location:** Mounted on building exterior face, above main entrance.

```
         [BUILDING NAME — individual mounted letters]
         [Building subtitle / number — smaller]

         Material: Solid aluminum, weldedstud mount
         Finish: Obsidian Navy, satin
         Height: 300–600mm depending on facade scale
```

**Specifications:**

| Element | Detail |
|---|---|
| **Materials** | Individual cut aluminum letters. Stud mount with 20mm standoff. Obsidian Navy powder coat. |
| **Size** | Scaled to building facade. Min height 300mm (legible at 15m). Max 800mm (landmark buildings). |
| **Installation** | Template-marked, welded studs, silicone adhesion + mechanical fastener. |
| **Secondary Text** | Building number or year: Neue Haas Grotesk 400, 100–150mm, mounted 150mm below main letters. |

---

## 4. Campus Maps

### Design Philosophy

Campus maps serve **three audiences**: first-time visitors (orientation), regulars (reference), and those with accessibility needs (accessible route planning). A single map cannot serve all three — so we design **layered maps**.

### A. Primary Kiosk Map

**Location:** High-traffic intersections — main quad, transit hub, visitor center, student union.

```
┌─────────────────────────────────────────────────────────────┐
│  [CAMPUS MAP — 16:9 or 4:3 aspect ratio]                   │
│                                                             │
│  North indicator (compass rose)      Scale bar (100m/200m) │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  [YOU ARE HERE]  [P] Parking  [i] Info  [A] Accessibility │
│  [Legend icons — all symbols explained]                    │
│                                                             │
│  [QR Code → Digital interactive map]                       │
└─────────────────────────────────────────────────────────────┘
  Kiosk: 900mm W × 1200mm H (landscape)  |  Display: 32–43" screen
```

**Map Specifications:**

| Element | Detail |
|---|---|
| **Projection** | Oblique bird's-eye (isometric), north at top. Consistent orientation across all maps. |
| **Scale** | 1:500 for main campus core. 1:1000 for outer campus. Scale bar displayed in meters. |
| **Color Coding** | Buildings: Obsidian Navy. Paths: Parchment. Green spaces: `#7A9E7E`. Water: `#5B8FA8`. Accessible routes: Forest Green dashed overlay. |
| **Buildings** | Labeled with abbreviation (from building naming system). Filled with department color if applicable. |
| **"You Are Here"** | Gold circle with crosshair. 30mm diameter. Always visible regardless of zoom. |
| **Legend** | Bottom panel. Icons: minimum 24px. Clear pictogram style — no ambiguous symbols. |
| **QR Code** | Links to digital interactive map with accessible routing. 40mm × 40mm. Adjacent text: "Scan for accessible route planner." |

**Interactive Digital Kiosk Variant:**

| Feature | Specification |
|---|---|
| **Display** | 43" capacitive touchscreen, 1920×1080, 1000 nit outdoor brightness |
| **Orientation** | Landscape, angled 30° from vertical for accessibility |
| **Interface** | Tap-to-zoom, pinch-to-zoom, tap building for info popup |
| **Layers** | Toggle: Standard / Accessible / Night / Events |
| **Audio** | Optional: tap building → audio description plays via headphone jack |
| **Accessibility** | Screen reader mode (changes contrast, increases text size, enables audio) |

### B. Folded Pocket Map (Print)

| Element | Detail |
|---|---|
| **Format** | Z-fold, 99mm × 210mm closed, A3 (297×420mm) open |
| **Paper** | 170gsm silk, aqueous coating |
| **Print** | 4-color process + 1 Pantone Gold for branding |
| **Content** | Full campus map (front), index of buildings + services (back), transit connections |
| **Distribution** | Visitor center, transit stops, welcome packs, departmental reception desks |

### C. Accessible Route Map (Supplement)

- Separate printed supplement + digital layer
- Highlights: ramp locations, elevator positions, auditory crossing signals, tactile paving routes
- Published in high-contrast PDF for screen reader compatibility

---

## 5. Information Boards

### Design Philosophy

Information boards are the **living documents** of the campus. Unlike static signs, they contain content that changes — schedules, notices, events, emergency procedures. Their design must accommodate changeability without looking like a cork board.

### A. Entrance Information Board

**Location:** Just inside main building entrances.

```
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│  BUILDING: [Name]              [Floor Selector: G | 1 | 2 | 3 | 4]  │
│                                                                      │
│  ─────────────────────────────────────────────────────────────────   │
│                                                                      │
│  [Directory / Floor Plan]           [Notices / Announcements]        │
│  300mm × 300mm diagram             400mm × 300mm changeable panel   │
│  Framed in aluminum                Magnetic or pinboard insert     │
│                                                                      │
│  ─────────────────────────────────────────────────────────────────   │
│                                                                      │
│  [Emergency Procedures — always present, locked panel]             │
│  Fire: [icon] Extinguisher: [icon] Assembly: [icon]  Ext: [number] │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | 1200mm W × 900mm H × 50mm D (wall-mounted). 900mm W × 1800mm H (freestanding kiosk). |
| **Frame** | Brushed aluminum, 20mm face frame, 0° visible shadow gap |
| **Panel Background** | Tempered glass, frosted white, or Parchment `#F4EFE6` |
| **Directory Panel** | UV-printed glass or aluminum. Updates require professional reprint. |
| **Changeable Panel** | Magnetic-receptive steel with vinyl overlays. Lockable with cam lock. |
| **Emergency Section** | Red-bordered inset panel. Always locked separately. Cannot be removed. Photoluminescent header strip. |
| **Floor Selector** | Engraved aluminum tabs, sliding mechanism. Prevents mislabeling. |

### B. Event Information Board

**Location:** Student union, main corridor notice boards.

| Element | Detail |
|---|---|
| **Format** | A1 poster slots (4–8 slots per board). Aluminum extrusions with snap-front. |
| **Background** | Felt-lined interior, Parchment. LED strip lighting above each slot. |
| **Management** | Managed by designated office. Posting policy enforced via slot labels. |
| **Accessibility** | Top slot no lower than 900mm from floor. Bottom slot no higher than 1800mm. |

### C. Digital Information Display (DID)

| Element | Detail |
|---|---|
| **Screen** | 55" commercial display, 18/7 operation rating, 500 nit |
| **Content** | Event calendar, wayfinding portal, emergency broadcast (overrides all content) |
| **Update** | Cloud-managed CMS. Automated schedule, manual override available |
| **Appearance** | University Gold header bar with institution logo. Dark background `#1A2332` for contrast |
| **Accessibility** | Auto-scroll disabled by default (users control pace). High-contrast mode available |

---

## 6. Room Numbers

### Design Philosophy

Room numbers are the **smallest unit of wayfinding** — and often the most neglected. In this system, every room number sign is designed with the same care as a monument sign, because getting lost in a hallway is a first-impression failure at the most intimate scale.

### A. Standard Room Number Sign

```
┌──────────────────────────────────────┐
│                                      │
│    [ROOM NUMBER]      [ROOM NAME]     │
│        142              Lab A         │
│                                      │
│    ──────────────────────────────    │
│                                      │
│    [Accessibility icon if applicable] │
│    [Floor indicator: G / 1 / 2]     │
│                                      │
└──────────────────────────────────────┘
  Width: 300mm  |  Height: 150mm  |  Surface-mounted
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | 300mm W × 150mm H × 12mm D (single room). 400–600mm W for multi-room panels. |
| **Background** | Obsidian Navy `#1A2332` — high contrast against Parchment walls |
| **Text** | Room number: Neue Haas Grotesk 700 Bold, 48px, University Gold `#C9A84C`. Room name: White `#FFFFFF`, 18px, 400 weight |
| **Border** | 1.5mm University Gold inset frame, 8px from all edges |
| **Mounting** | Adhesive + two mechanical screws (safety). Concealed fixings. |
| **Braille** | Grade 2 Braille below room number, mounted on aluminum plate, fixed to sign face |
| **Floor Indicator** | Engraved tab on left side — for visually impaired identification |

### B. Door Number Sign (Glass Door Variant)

| Element | Detail |
|---|---|
| **Material** | Vinyl application on glass. Semi-transparent frosted gold. |
| **Placement** | Centered on upper third of door, or bottom corner for frosted full-door treatment |
| **Size** | 80–120mm diameter for circular; 150mm W × 100mm H for rectangular |

### C. Suite / Multi-Room Panel

| Element | Detail |
|---|---|
| **Format** | Horizontal row of rooms: 1001  1002  1003  1004 |
| **Room numbers** | Individual recessed plates, each 100mm × 100mm |
| **Common area label** | Centered above: "1001–1004" in unified plate |
| **Directional arrows** | If rooms are not visible from corridor: arrow + room number on wall adjacent to turn |

### D. Room Number Placement Rules

| Scenario | Placement |
|---|---|
| Standard door | Upper right corner of door, 1500mm from floor (center of sign) |
| Double door | Each side of right-hand door, or centered above both |
| Glass door | Centered, upper third of glass panel |
| Room off corridor | On wall adjacent to door, facing approaching traffic |
| Multiple doors | Sign at each door, all matching orientation |
| Accessible room | Above door (not on door), with International Symbol of Access on sign |

---

## 7. Wayfinding System

### Design Philosophy

Wayfinding in the Hall Of Origins campus is **omni-directional and anticipatory**. You should never have to ask for directions because the signs are always telling you where you are, where you can go, and what's coming up.

### A. Wayfinding Sign Types

#### Type W1 — Primary Directional (Overhead)

**Location:** Major corridor intersections, building lobbies, pathway junctions.

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   ← [Destination]    [Destination ↑]    [Destination →]         │
│                                                                 │
│   [Distance in meters]  [Distance]   [Distance / Floor]        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
  Width: 600–1200mm  |  Height: 400mm  |  Hung at 2400mm clearance
```

#### Type W2 — Secondary Directional (Wall-mounted)

**Location:** Corridor walls, 2000mm from floor, on right-hand side.

```
┌────────────────────────────────────────────┐
│                                            │
│   [Destination →]              45m          │
│                                            │
│   [Secondary destination →]                │
│                                            │
└────────────────────────────────────────────┘
  Width: 400mm  |  Height: 200mm
```

#### Type W3 — Identity Marker

**Location:** Corridor above door at each hallway junction.

```
    BUILDING WING / CORRIDOR NAME
    ───────────────────────────
    W → West Wing
    E → East Wing
    [Lift] [Stairs]
```

#### Type W4 — Floor Directory (Lobby)

**Location:** Inside each building lobby, near lifts and main楼梯.

Full floor-by-floor directory with:
- Each floor's room assignments
- Emergency egress route for that floor
- Lift and stair positions
- Accessible toilet locations

### B. Wayfinding Color Coding

To assist with rapid orientation, departments and building zones are color-coded consistently across the campus:

| Zone | Color | Hex | Category |
|---|---|---|---|
| Main Quad | University Gold | `#C9A84C` | Central hub |
| Sciences | Forest Green | `#2D5016` | STEM |
| Arts & Humanities | Deep Burgundy | `#722F37` | Arts |
| Engineering | Steel Blue | `#2B4570` | Applied Sciences |
| Social Sciences | Warm Taupe | `#8B7355` | Social Sciences |
| Medical | Teal | `#1A6B6B` | Health Sciences |
| Sports & Recreation | Clay Orange | `#B85C38` | Athletics |
| Residential | Sage | `#6B7F6B` | Student Life |
| Admin & Services | Warm Gray | `#7A7A72` | Administration |

### C. Path Marking System

**On-ground directional markers** guide pedestrian flow in high-traffic areas (market squares, transit hubs, dining areas).

| Element | Detail |
|---|---|
| **Floor Decal** | 300mm diameter circle with directional arrow. Material: vinyl overlaminate with anti-slip treatment. |
| **Spacing** | Every 15m along primary paths. Every 5m in complex intersections. |
| **Color** | University Gold on Obsidian Navy in central areas. White on paving in outer campus. |
| **Tactile** | Raised bump on leading edge of decal for visually impaired detection |

### D. Wayfinding Hierarchy

| Level | Scope | Sign Density |
|---|---|---|
| **Campus-wide** | Between buildings | Primary monuments, maps at 200m intervals |
| **Building entry** | Entrance to building | Identity sign, floor directory, primary directional |
| **Within building** | Between floors/wings | Secondary directional, floor directory updates |
| **Room level** | Within corridor | Room numbers, suite identifiers |

---

## 8. Accessibility Signs

### Design Philosophy

Accessibility signs are **not an afterthought** — they are a core layer of the signage system. Every accessibility sign must be **legally compliant, visually dignified, and functionally precise**. We reject the trope of the tiny blue wheelchair icon hidden in a corner.

### A. Accessibility Symbol — Custom Treatment

The standard International Symbol of Access (ISA) is enhanced with:
- **Gold fill** on Obsidian Navy background — matches the institutional color system
- **Slightly stylized proportions** — maintains legal recognizability while feeling premium
- **Always paired with text** — never icon-only

### B. Accessible Entrance Sign

**Location:** At every building entrance, indicating accessible entry point.

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│   [ISA — Gold]                                           │
│                                                          │
│   Wheelchair Accessible Entrance                         │
│   [↗ Arrow with distance]    Level access, automatic    │
│                              door opening                 │
│                                                          │
│   [If alternate entrance]:                              │
│   Main entrance: [distance] —楼梯 access only           │
│   Accessible entrance: [→] [distance]                    │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

**Specifications:**

| Element | Detail |
|---|---|
| **Dimensions** | 400mm W × 300mm H |
| **Material** | Brushed aluminum, Obsidian Navy. ISA: Gold inlay. |
| **Mounting** | 1200mm from floor to center (wheelchair height) on door side |
| **Door** | Adjacent door labeled with ISA + "Automatic Door" if applicable |

### C. Accessibility Route Signs

**Location:** Along accessible paths, at every decision point.

- Green dashed line on map = accessible route
- Physical markers: Forest Green directional arrows on ground decals
- Wall signs: Forest Green background with white text and gold ISA
- Spacing: Every 10m in open areas, every junction in complex areas

### D. Accessible Facilities Sign

| Facility | Sign Color | Additional Detail |
|---|---|---|
| Accessible Toilet | Forest Green | ISA + "Accessible Toilet" + "Unisex" if single-occupancy |
| Accessible Parking | Blue (road) + Forest Green (sign) | ISA + bay number + permit requirement |
| Accessible Lift | Forest Green | ISA + "Accessible Lift" + floor accessibility notes |
| Hearing Loop | Purple `#6B3FA0` | "Hearing Loop Available" + ear icon |
| Quiet Space | Soft Blue `#4A6FA5` | "Quiet Space" + no-phone icon |
| Breastfeeding Room | Pink `#C4849A` | ISA + "Breastfeeding Welcome" |
| Accessible Seating | Forest Green | ISA on seat marker |
| First Aid | Red `#9B2335` | White cross, room number |

### E. Emergency Accessibility Information

All emergency procedure signs include:
- High-contrast text (white on red for fire, white on green for assembly)
- Large minimum font size: 24px
- Pictogram sequence (icon → action → destination)
- Braille on all permanently mounted signs
- Audio beacon integration point for hearing-impaired alerting

### F. Tactile Sign System (Braille & Raised Text)

| Application | Braille Standard | Raised Text |
|---|---|---|
| Room Numbers | Grade 2, 6.5mm dome | 1.5mm raised, uppercase |
| Department Signs | Grade 2, mounted below text | Integrated with sign face |
| Elevator Buttons | Grade 1 (letter-by-letter) | Flush mount, 1.5mm raised |
| Wayfinding | Grade 2 at end of directional arrow | On tactile map key |
| Emergency Signs | Grade 1 (safety-critical) | Fire exit route included |

**Tactile paving (TWSI — Tactile Walking Surface Indicators):**
- Warning strips: Blister pattern, yellow `#FFD100`, at top of all stairs and platform edges
- Directional strips: Flat-top ribbing, yellow `#FFD100`, along accessible routes

---

## Universal Specifications

### Sign Installation Heights

| Sign Type | Height to Center |
|---|---|
| Monument / Freestanding | Ground level, base visible |
| Overhead Wayfinding | 2400mm (8ft) clearance |
| Wall-mounted Information | 1500mm (accessible center) |
| Room Numbers | 1500mm (door signs), 1600mm (wall signs) |
| Department Headers | 2000–2200mm |
| Floor Directory | 1200–1800mm (within reach range) |
| Accessibility Signs | 1200mm (wheelchair level) |

### Illumination

| Zone | Lighting Approach |
|---|---|
| **Exterior monuments** | Concealed LED backlight, photocell-controlled, 3000K warm white |
| **Exterior wayfinding** | Gooseneck LED or integrated LED strip, 4000K |
| **Interior general** | No supplemental lighting unless ambient < 50 lux |
| **Interior information boards** | Integrated LED edge-lighting, 4000K, dimmable |
| **Emergency egress** | Photoluminescent strips (no electricity dependency) |

### Nighttime & Low-Light Behavior

- All exterior signs: reflective sheeting on text elements + active LED backlight
- Reflective: Engineer's grade reflective vinyl on all exterior wayfinding panels
- Emergency signs: Always illuminated, battery backup

### Sign Maintenance Protocol

| Issue | Response Time |
|---|---|
| Damaged exterior sign (safety) | 4 hours |
| Damaged exterior sign (cosmetic) | 5 business days |
| Interior sign replacement | 10 business days |
| Sign content update (digital) | 24 hours |
| Sign content update (printed/directory) | 5 business days |

---

## Color Reference — Quick Spec

```
Primary (Text/Structure):   #1A2332  — Obsidian Navy
Background (Sign Face):     #F4EFE6  — Parchment
Accent (Branding/Highlight): #C9A84C  — University Gold
Accent Dark (Depth):         #8B6914  — Aged Bronze
Secondary Text:             #6B7280  — Warm Slate
Safety/Emergency:           #9B2335  — Heritage Red
Accessibility:              #2D5016  — Forest Green
Hearing Loop:               #6B3FA0  — Purple
Quiet Space:                #4A6FA5  — Soft Blue
Breastfeeding:              #C4849A  — Pink
Athletics:                  #B85C38  — Clay Orange
Chalk/Alternative:          #FAFAF8  — Chalk White
```

---

## Appendix A: Sign Approval Workflow

```
Sign Request Submitted
        ↓
Brand Office Review (3 days)
        ↓
Accessibility Compliance Check (1 day)
        ↓
Facilities & Estates Approval (3 days)
        ↓
Manufacturing Brief Issued (1 day)
        ↓
Production (5–15 days depending on material)
        ↓
Installation + Sign-off (1–3 days)
        ↓
Handover to Campus Operations
```

---

*End of University Campus Signage System v1.0*
