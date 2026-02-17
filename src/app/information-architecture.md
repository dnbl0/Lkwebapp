# Information Architecture — Lexus Design System Explorer

> **Version:** 1.0.0 | **Last updated:** 2026-02-16
> **Source of truth:** `/src/app/sitemap.ts` (canonical navigation tree)

---

## 1. Application Overview

The **Lexus Design System Explorer** is a single-page React application that showcases the **Lexus Kit (Dev System)** design tokens, styles, and components. It provides a unified reference for designers and developers to browse, preview, and copy design system artefacts.

### Key Principles

- **CSS-first:** All visual properties (colours, typography, spacing, radius, elevation, motion) are driven by CSS custom properties defined in `/src/styles/theme.css` and `/src/styles/fonts.css`. Updating the CSS automatically updates the entire explorer.
- **Single source of truth:** The navigation tree is codified in `/src/app/sitemap.ts` so sidebar, toolbar, search, and this document all derive from the same data.
- **Fluent UI v9 patterns:** The shell mirrors Fluent UI v9 component architecture — `NavDrawer` with `NavCategory`/`NavSubItem` for the sidebar, `Toolbar` with `ToolbarButton`/`ToolbarDivider`/`ToolbarGroup` for the header — implemented with Radix/shadcn primitives.

---

## 2. Global Shell

```
+──────────────────────────────────────────────────────────────+
|  TOOLBAR (Header)                                            |
|  [Hamburger/Collapse] [Logo] | [Search] [Tabs] | [Theme]    |
+──────┬───────────────────────────────────────────────────────+
|      |                                                       |
|  NAV |  MAIN CONTENT AREA                                    |
| DRAW |  (scrollable, max-w-6xl centered)                     |
|  ER  |                                                       |
|      |  Rendered section component:                          |
|      |  - OverviewSection                                    |
|      |  - TokensSection                                      |
|      |  - StylesSection                                      |
|      |  - ComponentsSection                                  |
|      |                                                       |
+──────+───────────────────────────────────────────────────────+
```

### Shell Components

| Component         | Role                                                       | File                         |
| ----------------- | ---------------------------------------------------------- | ---------------------------- |
| **Shell**         | Root layout — toolbar, sidebar, main content               | `Shell.tsx`                  |
| **Toolbar**       | Header bar — hamburger, logo, search, section tabs, theme  | Inline in `Shell.tsx`        |
| **NavDrawer**     | Collapsible sidebar with tree navigation                   | Inline in `Shell.tsx`        |
| **SidebarNavItem**| Individual nav item with collapsible sub-items             | Inline in `Shell.tsx`        |
| **Toaster**       | Toast notifications (copy-to-clipboard feedback)           | `App.tsx` (via sonner)       |

### Global Controls

| Control             | Behaviour                                                              |
| ------------------- | ---------------------------------------------------------------------- |
| **Search**          | Filters tokens/styles/components by name, CSS variable, or value       |
| **Section Tabs**    | Overview, Tokens, Styles, Components — switches the active section     |
| **Sub-nav Items**   | Clicking e.g. "Colour" under Tokens filters that section to Colour only|
| **Dark/Light Mode** | Toggles `.dark` class on `<html>`, swapping CSS custom properties      |
| **Sidebar Toggle**  | Desktop: collapses sidebar width. Mobile: overlay drawer               |

---

## 3. Navigation Tree

```
Overview
  (no sub-sections — dashboard landing)

Tokens
  +-- Colour
  +-- Sidebar Colours
  +-- Typography
  +-- Spacing
  +-- Radius
  +-- Elevation
  +-- Motion

Styles
  +-- Colour Styles
  +-- Text Styles
  +-- Effect Styles
  +-- Grid Styles

Components
  +-- Actions          (Button, Toggle)
  +-- Data Display     (Badge, Avatar)
  +-- Feedback         (Progress, Alert)
  +-- Forms            (Input, Checkbox, Switch, Slider, Select, Radio Group)
  +-- Layout           (Separator, Card)
  +-- Navigation       (Tabs)
  +-- Overlays         (Tooltip)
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
| Typography       | 12    | Font specimen at variable size/weight |
| Spacing          | 13    | Horizontal bar at token width |
| Radius           | 4     | Rounded box with token border-radius |
| Elevation        | 1     | Card with token box-shadow |
| Motion           | 6     | Animated circle with play button |

### 4.3 Styles (`StylesSection.tsx`)

Composite style definitions that combine multiple tokens. Organised into 4 sections:

| Section          | Entries | Preview                                        |
| ---------------- | ------- | ---------------------------------------------- |
| **Colour Styles**| 11      | Colour swatches for each CSS variable          |
| **Text Styles**  | 8       | Live type specimen at defined size/weight      |
| **Effect Styles**| 1       | Card with applied box-shadow                   |
| **Grid Styles**  | 2       | Visual column grid (12-col / 4-col)            |

Each style card shows: name, description, live preview, and copyable CSS variables.

### 4.4 Components (`ComponentsSection.tsx`)

15 interactive UI components with a playground. Each component card expands to reveal:

| Playground Panel     | Content                                              |
| -------------------- | ---------------------------------------------------- |
| **Description**      | Component purpose and usage                          |
| **Variants**         | Tag list of all variants                             |
| **States**           | Tag list of interactive states                       |
| **Live Preview**     | Rendered component with current property values      |
| **Property Editor**  | Controls for variant, size, disabled, text, etc.     |

**Component Registry:**

| Component    | Category     | Variants                                                    | Status |
| ------------ | ------------ | ----------------------------------------------------------- | ------ |
| Button       | Actions      | Default, Destructive, Outline, Secondary, Ghost, Link       | Ready  |
| Toggle       | Actions      | Default, Outline                                            | Ready  |
| Badge        | Data Display | Default, Secondary, Destructive, Outline                    | Ready  |
| Avatar       | Data Display | Default, Fallback                                           | Ready  |
| Progress     | Feedback     | Default                                                     | Ready  |
| Alert        | Feedback     | Default, Destructive                                        | Ready  |
| Input        | Forms        | Default                                                     | Ready  |
| Checkbox     | Forms        | Default                                                     | Ready  |
| Switch       | Forms        | Default                                                     | Ready  |
| Slider       | Forms        | Default                                                     | Ready  |
| Select       | Forms        | Default                                                     | Ready  |
| Radio Group  | Forms        | Default                                                     | Ready  |
| Separator    | Layout       | Horizontal, Vertical                                        | Ready  |
| Card         | Layout       | Default                                                     | Ready  |
| Tabs         | Navigation   | Default                                                     | Ready  |
| Tooltip      | Overlays     | Default                                                     | Ready  |

---

## 5. Data Architecture

### 5.1 Design Tokens (`design-tokens.ts`)

All token data is defined in `/src/app/components/design-tokens.ts`. This file exports:

```
TokenGroup[]           — 7 groups with DesignToken[] arrays
StyleEntry[]           — 4 style arrays (colour, text, effect, grid)
ComponentEntry[]       — 15 component definitions with properties/variants/states
getComponentsByCategory() — utility to group components
getLiveTokenValue()    — reads computed CSS variable value at runtime
```

### 5.2 CSS Custom Properties (`theme.css`)

The design system is defined entirely through CSS custom properties:

```
:root {
  /* Colours (25 tokens) */
  --background, --foreground, --card, --primary, --secondary,
  --accent, --destructive, --border, --input, --ring,
  --chart-1 through --chart-5, --muted, --popover,
  + foreground variants for each

  /* Sidebar Colours (8 tokens) */
  --sidebar, --sidebar-foreground, --sidebar-primary,
  --sidebar-accent, --sidebar-border, --sidebar-ring,
  + foreground variants

  /* Typography (12 tokens) */
  --font-family-nobel, --font-size,
  --text-h1 through --text-h5, --text-subtitle, --text-body, --text-label,
  --font-weight-book, --font-weight-bold

  /* Spacing (defined via Tailwind defaults, referenced as --spacing-N) */

  /* Radius (4 tokens) */
  --radius, --radius-card, --radius-modal

  /* Elevation (1 token) */
  --elevation-sm
}

.dark {
  /* Dark mode overrides for all colour tokens */
}
```

### 5.3 Font Faces (`fonts.css`)

```
Nobel-Book    (400) — woff2 from lexus.com.au
Nobel-Regular (500) — woff2 from lexus.com.au
Nobel-Bold    (700) — woff2 from lexus.com.au
```

---

## 6. Interaction Patterns

### 6.1 Navigation Flow

```
User clicks sidebar item
  -> setActiveSection(section)
  -> setActiveSubSection(null)
  -> Main content renders corresponding section component
  -> Scroll resets to top

User clicks sidebar sub-item
  -> setActiveSection(parentSection)
  -> setActiveSubSection(subId)
  -> Section component filters to matching group/category
  -> Scroll resets to top
```

### 6.2 Search Flow

```
User types in search bar
  -> searchQuery state updates
  -> Active section component filters its items by name/cssVar/value/description
  -> No-results state shown if empty
```

### 6.3 Copy-to-Clipboard

```
User clicks copy button next to CSS variable
  -> navigator.clipboard.writeText(text)
  -> Sonner toast: "Copied to clipboard"
  -> Button icon flips to check mark for 2 seconds
```

### 6.4 Dark Mode

```
User clicks theme toggle button
  -> document.documentElement.classList.toggle("dark")
  -> All var(--*) values swap to .dark overrides
  -> Entire UI updates instantly — no re-render needed for CSS
```

---

## 7. File Structure

```
/src
  /app
    App.tsx                          — Root component (Shell + Toaster)
    sitemap.ts                       — Canonical navigation tree
    information-architecture.md      — This document
    /components
      Shell.tsx                      — Application shell (toolbar + nav + layout)
      OverviewSection.tsx            — Overview dashboard
      TokensSection.tsx              — Token explorer with previews
      StylesSection.tsx              — Style definitions with live previews
      ComponentsSection.tsx          — Component playground
      design-tokens.ts               — Token/style/component data
      /ui                            — shadcn/ui primitives (Radix-based)
        accordion.tsx, badge.tsx, button.tsx, card.tsx, checkbox.tsx,
        collapsible.tsx, input.tsx, label.tsx, progress.tsx, scroll-area.tsx,
        select.tsx, separator.tsx, slider.tsx, switch.tsx, tabs.tsx,
        toggle.tsx, tooltip.tsx, ...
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
| **Typography** | All text uses `font-family: var(--font-family-nobel)` (Nobel font faces from `fonts.css`). Sizes use `var(--text-h1)` through `var(--text-label)`. Weights use `var(--font-weight-book)` and `var(--font-weight-bold)`. |
| **Spacing** | Margins, padding, and gaps use Tailwind utilities backed by the spacing scale. |
| **Radius**  | All rounded corners use `var(--radius)`, `var(--radius-card)`, or `var(--radius-modal)`. |
| **Elevation** | Box shadows use `var(--elevation-sm)`.                                 |
| **Borders** | Border colours reference `var(--border)` or `var(--sidebar-border)`.     |
| **Dark Mode** | Swapping `.dark` on `<html>` automatically overrides all colour tokens. |

> Updating `/src/styles/theme.css` or `/src/styles/fonts.css` will propagate changes across the entire application without modifying any component code.
