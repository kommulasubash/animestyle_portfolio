# Design System — Subash University Portfolio

## Overview

A unified **Dark Glassmorphism** UI language for the interactive 3D portfolio campus experience. Built on Next.js + Tailwind + Framer Motion.

---

## Design Tokens

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--color-bg-base` | `#07090F` | Primary canvas, loading screen |
| `--color-bg-elevated` | `#0D1117` | Cards, panel backgrounds |
| `--color-bg-overlay` | `#151B23` | Modals, dropdowns |
| `--color-bg-surface` | `#1C2330` | Interactive surfaces |

**Glassmorphism surfaces:**
- `rgba(255,255,255,0.04)` — Light glass
- `rgba(255,255,255,0.06)` — Medium glass
- `rgba(255,255,255,0.09)` — Heavy glass
- `rgba(255,255,255,0.08)` — Border (default)
- `rgba(255,255,255,0.16)` — Border (hover)

**Text:**
- `#FFFFFF` — Primary
- `rgba(255,255,255,0.72)` — Secondary
- `rgba(255,255,255,0.42)` — Muted
- `rgba(255,255,255,0.24)` — Ghost

**Accent — Electric Cyan:**
- Primary: `#00D4FF`
- Glow: `rgba(0,212,255,0.35)`
- Glow Heavy: `rgba(0,212,255,0.55)`

**Secondary Accent — Warm Amber:**
- Primary: `#FFB300`

**Status:**
- Success: `#22C55E`
- Warning: `#F59E0B`
- Error: `#EF4444`
- Info: `#3B82F6`

---

### Typography

| Role | Font | Weights |
|---|---|---|
| Display | Playfair Display | 400–700 |
| Body | Inter | 400–700 |
| Mono | JetBrains Mono | 400–500 |

**Scale (rem):**
```
xs: 0.6875 (11px)  sm: 0.8125 (13px)  base: 0.9375 (15px)
lg: 1.0625 (17px)  xl: 1.25 (20px)    2xl: 1.5 (24px)
3xl: 1.875 (30px)  4xl: 2.25 (36px)   5xl: 3 (48px)
```

---

### Spacing

Standard 4px-based scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px

---

### Radius

| Token | Value | Usage |
|---|---|---|
| `sm` | 6px | Chips, tags |
| `md` | 10px | Buttons, inputs |
| `lg` | 14px | Cards |
| `xl` | 20px | Panels |
| `2xl` | 28px | Modals |
| `full` | 9999px | Pills, circles |

---

### Shadows

```css
--shadow-panel: 0 0 40px rgba(0,212,255,0.06), 0 24px 48px rgba(0,0,0,0.5);
--shadow-glow:  0 0 24px rgba(0,212,255,0.4);
--shadow-lg:    0 16px 48px rgba(0,0,0,0.6);
```

---

### Animation

**Durations:** 120ms (fast), 200ms (normal), 350ms (slow)

**Easings:**
```css
--ease-out:     cubic-bezier(0, 0, 0.2, 1)
--ease-in-out:  cubic-bezier(0.4, 0, 0.2, 1)
--ease-entrance: cubic-bezier(0.16, 1, 0.3, 1)
```

---

## Components

### BasePanel
Glassmorphism panel with accent line, header, content, and footer. Uses Framer Motion spring animation.

**Props:** `title`, `subtitle`, `accentColor`, `icon`, `showClose`, `width`, `position`, `badge`, `footer`

**Positions:** `bottom-right` (default), `bottom-left`, `right`, `center`

**Example:**
```tsx
<BasePanel
  title="Technical Skills"
  icon={<SkillsIcon />}
  accentColor="#00D4FF"
  badge="Featured"
>
  {children}
</BasePanel>
```

### Button
5 variants: `primary` (cyan), `secondary` (white), `ghost` (transparent), `danger` (red), `warm` (amber)

4 sizes: `xs`, `sm`, `md` (default), `lg`

```tsx
<Button variant="primary" size="md" icon={<Icon />} loading={false}>
  Get Started
</Button>

<IconButton label="Close" icon={<X />} onClick={handleClose} />
```

### NavigationBar
Top HUD navigation with active indicator animation, badges, and icons.

```tsx
<NavigationBar
  items={[
    { id: 'about', label: 'About', icon: <UserIcon /> },
    { id: 'projects', label: 'Projects', badge: 3 },
  ]}
  activeId="about"
  onChange={(id) => setActive(id)}
/>
```

### BottomNavigation
Mobile-first bottom tab bar with dot indicator.

### ContextualNav
Floating contextual buttons for in-game building interactions.

### PauseMenu
In-game pause overlay with backdrop blur, staggered menu items, keyboard shortcut hints.

```tsx
<PauseMenu
  isOpen={isPaused}
  onClose={() => setIsPaused(false)}
  items={[
    { id: 'resume', label: 'Resume', variant: 'accent', onClick: () => {} },
    { id: 'quit', label: 'Exit Campus', variant: 'danger', onClick: () => {} },
  ]}
/>
```

### LoadingScreen
Brand entrance with animated logo, progress bar with glow tip, cycling status messages.

```tsx
<LoadingScreen
  brandName="SUBASH UNIVERSITY"
  subtitle="Interactive Campus Experience"
  minDuration={2000}
/>
```

### InteractionPrompt
Contextual action toast for interactive objects. Shows category icon, key hint, and optional distance bar.

```tsx
<InteractionPrompt
  keyHint="E"
  showDistance={true}
/>
```

### Crosshair
In-game targeting reticle. Expands and glows when hovering interactive elements.

```tsx
<Crosshair isActive={hasTarget} scale={1} />
```

### Tag / Chip
Small inline labels for technologies, categories, badges.

```tsx
<Tag color="#00D4FF">React</Tag>
<Tag color="#A78BFA" size="md">Frontend</Tag>
```

### PanelSection
Reusable content section within panels with title, icon, and divider.

### StatCardRow
Grid of stat cards with icons, values, and labels.

---

## Animation System

**Import from design system:**
```tsx
import {
  panelVariants,      // Panel enter/exit with spring
  backdropVariants,   // Fade backdrop
  promptVariants,     // Bottom toast slide
  staggerContainer,   // Container for children
  staggerPresets,     // { tight, normal, loose, delay }
  TRANSITIONS,        // { snappy, standard, smooth, entrance, soft, bouncy, elegant }
  getReducedMotion,   // Boolean for prefers-reduced-motion
} from '@/ui/design-system/animation-system'
```

**Usage:**
```tsx
<motion.div
  variants={panelVariants}
  initial="hidden"
  animate="visible"
  exit="exit"
>
  {children}
</motion.div>

<motion.div
  variants={staggerContainer(staggerPresets.normal.staggerChildren, staggerPresets.normal.delayChildren)}
>
  {items.map(item => (
    <motion.div key={item} variants={childVariants}>{item}</motion.div>
  ))}
</motion.div>
```

---

## Utility Classes

```css
/* Glass surfaces */
.glass        { bg + blur + border }
.glass-light  { lighter variant }
.glass-panel  { full panel treatment */

/* Accent */
.accent-glow        { cyan glow shadow }
.accent-glow-heavy  { stronger glow }
.text-accent        { cyan text color }
.text-accent-glow   { cyan + text-shadow */

/* Scrollbar */
.custom-scrollbar   { styled thin scrollbar }

/* Gradient text */
.gradient-text      { cyan gradient fill */

/* Keyboard hint */
kbd                 { mono font, inset shadow, rounded }

/* Safe area */
.safe-area-pb       { mobile safe area padding-bottom }
.safe-area-pt       { mobile safe area padding-top }
```

---

## Migration Guide

### Old → New Color Mapping

| Old | New |
|---|---|
| `#0a0f1a` | `#07090F` |
| `#151c2c` | `#0D1117` |
| `#00d4ff` | `#00D4FF` |
| `rgba(15,23,42,0.85)` | `rgba(13,17,23,0.94)` |
| `border-white/20` | `border-white/[0.10]` |
| `text-emerald-400` | `#34D399` |
| `text-indigo-400` | `#00D4FF` |
| `text-amber-400` | `#FBBF24` |

### Old → New Animation

| Old | New |
|---|---|
| `gsap.fromTo(panel, {x:60}, ...)` | Framer Motion `panelVariants` |
| `gsap.to(backdrop, {opacity:1})` | Framer Motion `backdropVariants` |
| CSS `animate-ping` | Framer Motion `animate` |
| `duration-300` | `duration-200` (faster) |