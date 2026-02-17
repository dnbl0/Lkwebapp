# Information Architecture — Lexus Design System Explorer

> **Version:** 2.0.0 | **Last updated:** 2026-02-16
> **Source of truth:** `/src/app/sitemap.ts` (canonical navigation tree)

---

## 1. Application Overview

The **Lexus Design System Explorer** is a single-page React application that showcases the **Lexus Kit (Dev System)** design tokens, styles, and components. It provides a unified reference for designers and developers to browse, preview, and copy design system artefacts.

### Key Principles

- **CSS-first:** All visual properties (colours, typography, spacing, radius, elevation, motion) are driven by CSS custom properties defined in `/src/styles/theme.css` and `/src/styles/fonts.css`. Updating the CSS automatically updates the entire explorer.
- **Single source of truth:** The navigation tree is codified in `/src/app/sitemap.ts` so sidebar, toolbar, search, and this document all derive from the same data.
- **Fluent UI v9 patterns:** The shell mirrors Fluent UI v9 component architecture — `NavDrawer` with `NavCategory`/`NavSubItem` for the sidebar, `Toolbar` with `ToolbarButton`/`ToolbarDivider`/`ToolbarGroup` for the header — implemented with Radix/shadcn primitives.
- **Deep navigation:** The sitemap supports multi-level nesting (e.g. Components > Actions > Button > Variants/States/Usage) with path-based state management.

---

## 2. Global Shell

```
+──────────────────────────────────────────────────────────────+
|  TOOLBAR (Header)                                            |
|  [Hamburger/Collapse] [Logo] | [Search] [Tabs×7] | [Theme]  |
+──────┬───────────────────────────────────────────────────────+
|      |                                                       |
|  NAV |  MAIN CONTENT AREA                                    |
| DRAW |  (scrollable, max-w-6xl centered)                     |
|  ER  |                                                       |
|      |  Rendered section component:                          |
|      |  - OverviewSection                                    |
|      |  - TokensSection                                      |
|      |  - StylesSection                                      |
|      |  - ComponentsSection (+ ComponentDetailView)           |
|      |  - UtilitiesSection                                   |
|      |  - AccessibilitySection                               |
|      |  - LabsSection                                        |
|      |                                                       |
+──────+───────────────────────────────────────────────────────+
```

### Shell Components

| Component         | Role                                                       | File                         |
| ----------------- | ---------------------------------------------------------- | ---------------------------- |
| **Shell**         | Root layout — toolbar, sidebar, main content               | `Shell.tsx`                  |
| **Toolbar**       | Header bar — hamburger, logo, search, section tabs, theme  | Inline in `Shell.tsx`        |
| **NavDrawer**     | Collapsible sidebar with recursive tree navigation         | Inline in `Shell.tsx`        |
| **SidebarNavItem**| Recursive nav item — handles any depth from sitemap tree   | Inline in `Shell.tsx`        |
| **Toaster**       | Toast notifications (copy-to-clipboard feedback)           | `App.tsx` (via sonner)       |

### Global Controls

| Control             | Behaviour                                                              |
| ------------------- | ---------------------------------------------------------------------- |
| **Search**          | Filters tokens/styles/components/utilities by name, CSS variable, etc. |
| **Section Tabs**    | 7 tabs: Overview, Tokens, Styles, Components, Utilities, A11Y, Labs    |
| **Sub-nav Items**   | Deep navigation via path-based state (e.g. `components/actions/button`)|
| **Dark/Light Mode** | Toggles `.dark` class on `<html>`, swapping CSS custom properties      |
| **Sidebar Toggle**  | Desktop: collapses sidebar width. Mobile: overlay drawer               |

---

## 3. Navigation Tree (v2.0)

```
Overview
  (no sub-sections — dashboard landing)

Tokens
  +-- Colours
  +-- Sidebar Colours
  +-- Typography
  +-- Spacing
  +-- Radius
  +-- Elevation
  +-- Motion

Styles
  +-- Semantic Colour Styles
  +-- Text Styles
  +-- Effect Styles
  +-- Grid Styles

Components
  +-- Actions
  |     +-- Button
  |     |     +-- Variants
  |     |     +-- States
  |     |     +-- Usage Examples
  |     +-- Toggle
  |           +-- Variants
  |           +-- States
  |           +-- Usage Examples
  +-- Data Display
  |     +-- Badge
  |     +-- Avatar
  +-- Feedback
  |     +-- Progress
  |     +-- Alert
  +-- Forms
  |     +-- Input
  |     +-- Checkbox
  |     +-- Switch
  |     +-- Slider
  |     +-- Select
  |     +-- Radio Group
  +-- Layout
  |     +-- Card
  |     +-- Separator
  +-- Navigation
  |     +-- Tabs
  +-- Overlays
        +-- Tooltip

Utilities
  (helper classes, mixins, system utilities — 12 items across 6 categories)

Accessibility
  +-- Colour Contrast (live WCAG 2.1 audit)
  +-- ARIA Roles (12 component guides)
  +-- Keyboard (9 interaction patterns)

Labs
  (10 experimental items: components, tokens, patterns — 3 status levels)
```

---

## 4. Section Details

### 4.1 Overview (`OverviewSection.tsx`)

The landing dashboard providing at-a-glance stats and previews.

| Block                   | Content                                                      |
| ----------------------- | ------------------------------------------------------------ |
| **Hero**                | "Lexus Design System" title + description                    |
| **Stats Cards** (x3)   | Token count, Style count, Component count — clickable to nav |
| **Colour Palette**      | 10-swatch preview of primary palette colours                 |
| **Typography Scale**    | H1–Label rendered at actual sizes using Nobel font           |
| **Component Categories**| Grid of category cards with counts                           |

### 4.2 Tokens (`TokensSection.tsx`)

70+ design tokens organised into 7 collapsible groups. Each token row shows:

| Column          | Content                                            |
| --------------- | -------------------------------------------------- |
| **Name**        | Human-readable label                               |
| **CSS Variable**| `var(--token-name)` with copy button               |
| **Value**       | Raw value (e.g. `rgba(35, 38, 50, 1)`)            |
| **Preview**     | Live preview — colour swatch, type specimen, etc.  |

**Token Groups:**

| Group            | Count | Preview Type |
| ---------------- | ----- | ------------ |
| Colour           | 25    | Colour swatch + live computed value |
| Sidebar Colours  | 8     | Colour swatch + live computed value |
| Typography       | 14    | Font specimen at variable size/weight |
| Spacing          | 13    | Horizontal bar at token width |
| Radius           | 4     | Rounded box with token border-radius |
| Elevation        | 1     | Card with token box-shadow |
| Motion           | 6     | Animated circle with play button |

### 4.3 Styles (`StylesSection.tsx`)

Composite style definitions that combine multiple tokens. Organised into 4 sections:

| Section                    | Entries | Preview                                        |
| -------------------------- | ------- | ---------------------------------------------- |
| **Semantic Colour Styles** | 11      | Colour swatches for each CSS variable          |
| **Text Styles**            | 10      | Live type specimen at defined size/weight      |
| **Effect Styles**          | 1       | Card with applied box-shadow                   |
| **Grid Styles**            | 2       | Visual column grid (12-col / 4-col)            |

### 4.4 Components (`ComponentsSection.tsx`)

15 interactive UI components with a playground. Supports two view modes:

**List view** — Shows all components (optionally filtered by category) as expandable cards.

**Detail view** — Navigated via sidebar (e.g. Components > Actions > Button). Shows:

| Tab              | Content                                              |
| ---------------- | ---------------------------------------------------- |
| **Variants**     | Live playground with property editor + variant list  |
| **States**       | Grid of state cards (Default, Hover, Active, etc.)   |
| **Usage Examples**| Do/Don't guidelines, code snippet, live preview     |

### 4.5 Utilities (`UtilitiesSection.tsx`)

12 helper classes and CSS mixins built on design system tokens:

| Category       | Items |
| -------------- | ----- |
| Accessibility  | 1     |
| Effects        | 2     |
| Interaction    | 1     |
| Layout         | 3     |
| Motion         | 2     |
| Typography     | 3     |

Each utility shows: name, description, category badge, copyable CSS snippet.

### 4.6 Accessibility (`AccessibilitySection.tsx`)

WCAG 2.1 compliance reference with three tabbed views:

| Tab                   | Content                                                |
| --------------------- | ------------------------------------------------------ |
| **Colour Contrast**   | Live contrast ratio audit of 9 token pairs, WCAG AA/AAA badges |
| **ARIA Roles**        | 12 component guides with role, attributes, keyboard patterns |
| **Keyboard**          | 9 keyboard interaction patterns with visual key indicators |

### 4.7 Labs (`LabsSection.tsx`)

Experimental components, tokens, and patterns under active exploration:

| Status     | Count | Meaning                        |
| ---------- | ----- | ------------------------------ |
| Exploring  | 4     | Early investigation phase      |
| Prototype  | 3     | Working prototype, not styled  |
| In Review  | 3     | Ready for design system review |

---

## 5. Data Architecture

### 5.1 Sitemap (`sitemap.ts`) — v2.0

The sitemap is the canonical navigation tree. Each node has:
- `id` — unique slug for URL and state management
- `label` — display name
- `description` — search/docs
- `icon` — lucide-react icon name (resolved at render time)
- `children` — nested sub-items (unlimited depth)
- `tags` — optional search/filter tags
- `collapsible` — sidebar collapsible flag

Utility functions:
- `flattenSitemap()` — flattens tree for search indexing
- `countSitemapNodes()` — total node count for analytics

### 5.2 Design Tokens (`design-tokens.ts`)

```
TokenGroup[]           — 7 groups with DesignToken[] arrays
StyleEntry[]           — 4 style arrays (colour, text, effect, grid)
ComponentEntry[]       — 15 component definitions with properties/variants/states
getComponentsByCategory() — utility to group components
getLiveTokenValue()    — reads computed CSS variable value at runtime
```

### 5.3 CSS Custom Properties (`theme.css`)

```
:root {
  /* Colours (25 tokens) */
  /* Sidebar Colours (8 tokens) */
  /* Typography (14 tokens) */
  /* Radius (4 tokens) */
  /* Elevation (1 token) */
  /* Motion (6 tokens) */
  /* Spacing (13 tokens) */
}

.dark {
  /* Dark mode overrides for all colour tokens */
}
```

### 5.4 Font Faces (`fonts.css`)

```
Nobel-Book    (400) — woff2 from lexus.com.au
Nobel-Regular (500) — woff2 from lexus.com.au
Nobel-Bold    (700) — woff2 from lexus.com.au
```

---

## 6. Navigation State

The Shell uses path-based navigation state:

```
activePath: string    // e.g. "components/actions/button/variants"
```

This is split into:
- `activeSection` — first segment (overview, tokens, styles, components, utilities, accessibility, labs)
- `subPath` — remaining segments passed to section components

The sidebar tree recursively renders from `sitemap.ts`, with each `SidebarNavItem` determining its active/expanded state from the current path depth.

---

## 7. File Structure

```
/src
  /app
    App.tsx                          — Root component (Shell + Toaster)
    sitemap.ts                       — Canonical navigation tree (v2.0)
    information-architecture.md      — This document
    /components
      Shell.tsx                      — Application shell (toolbar + recursive nav + layout)
      OverviewSection.tsx            — Overview dashboard
      TokensSection.tsx              — Token explorer with previews
      StylesSection.tsx              — Style definitions with live previews
      ComponentsSection.tsx          — Component playground + detail views
      UtilitiesSection.tsx           — Helper classes and CSS mixins
      AccessibilitySection.tsx       — WCAG compliance reference
      LabsSection.tsx                — Experimental items
      design-tokens.ts               — Token/style/component data
      /ui                            — shadcn/ui primitives (Radix-based)
      /figma
        ImageWithFallback.tsx         — Protected system component
  /styles
    index.css                        — Import orchestrator
    fonts.css                        — @font-face declarations (Nobel)
    tailwind.css                     — Tailwind v4 config
    theme.css                        — CSS custom properties + base typography
```

---

## 8. Design System Compliance

All generated UI adheres to the Lexus Kit design system through these rules:

| Aspect      | Implementation                                                           |
| ----------- | ------------------------------------------------------------------------ |
| **Colours** | All colours reference `var(--*)` from `theme.css`. No hardcoded values.  |
| **Typography** | All text uses `font-family: var(--font-family-nobel)` (Nobel font faces from `fonts.css`). Sizes use `var(--text-h1)` through `var(--text-xs)`. Weights use `var(--font-weight-book)` and `var(--font-weight-bold)`. Monospace only for code-display contexts. |
| **Spacing** | Margins, padding, and gaps use Tailwind utilities backed by `--spacing-*` tokens. |
| **Radius**  | All rounded corners use `var(--radius)`, `var(--radius-card)`, or `var(--radius-modal)`. |
| **Elevation** | Box shadows use `var(--elevation-sm)`.                                 |
| **Borders** | Border colours reference `var(--border)` or `var(--sidebar-border)`.     |
| **Motion**  | Transitions use `var(--duration-*)` and `var(--easing-*)` tokens.        |
| **Dark Mode** | Swapping `.dark` on `<html>` automatically overrides all colour tokens. |

> Updating `/src/styles/theme.css` or `/src/styles/fonts.css` will propagate changes across the entire application without modifying any component code.
