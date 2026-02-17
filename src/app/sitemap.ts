// ──────────────────────────────────────────────────────────────────────────────
// Sitemap — Lexus Design System Explorer
// ──────────────────────────────────────────────────────────────────────────────
// Canonical navigation structure for the application. Every navigable view,
// section, and sub-section is defined here so that the sidebar tree, toolbar
// tabs, breadcrumbs, and any future search index can derive from a single
// source of truth.
//
// This file is intentionally decoupled from React so it can be imported by
// utilities (search indexing, analytics, tests) without pulling in the
// component tree.
// ──────────────────────────────────────────────────────────────────────────────

export interface SitemapNode {
  /** Unique slug used for navigation state and URL fragments */
  id: string;
  /** Human-readable label (rendered in Nobel font) */
  label: string;
  /** Optional short description surfaced in search and IA docs */
  description?: string;
  /** lucide-react icon name (resolved at render time) */
  icon?: string;
  /** Nested children — maps to NavSubItem in the sidebar */
  children?: SitemapNode[];
}

// ──────────────────────────────────────────────────
// Root sitemap
// ──────────────────────────────────────────────────

export const sitemap: SitemapNode[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Dashboard with stats, palette preview, typography scale, and component category summary",
    icon: "Home",
  },
  {
    id: "tokens",
    label: "Tokens",
    description: "70+ design tokens across 7 categories, each with live CSS variable preview and copy-to-clipboard",
    icon: "Palette",
    children: [
      {
        id: "colour",
        label: "Colour",
        description: "Core colour palette — background, foreground, primary, secondary, accent, destructive, chart colours",
        icon: "Palette",
      },
      {
        id: "sidebar-colours",
        label: "Sidebar Colours",
        description: "Colour tokens scoped to sidebar and navigation elements",
        icon: "Palette",
      },
      {
        id: "typography",
        label: "Typography",
        description: "Font family, size scale (H1–Label), and weight tokens (Book 400, Bold 700)",
        icon: "Type",
      },
      {
        id: "spacing",
        label: "Spacing",
        description: "Spacing scale from 0–96px used for padding, margins, and gaps",
        icon: "Ruler",
      },
      {
        id: "radius",
        label: "Radius",
        description: "Border-radius values — default (3px), card (5px), modal (8px)",
        icon: "CircleDot",
      },
      {
        id: "elevation",
        label: "Elevation",
        description: "Box-shadow tokens for depth and layering",
        icon: "Layers",
      },
      {
        id: "motion",
        label: "Motion",
        description: "Duration and easing tokens for animations and transitions",
        icon: "Zap",
      },
    ],
  },
  {
    id: "styles",
    label: "Styles",
    description: "Composite style definitions with live previews — colour, text, effect, and grid styles",
    icon: "Type",
    children: [
      {
        id: "colour-styles",
        label: "Colour Styles",
        description: "Semantic colour styles — surfaces, interactive, content, border, data visualisation",
        icon: "Palette",
      },
      {
        id: "text-styles",
        label: "Text Styles",
        description: "Heading (H1–H5), body, subtitle, and label text styles with size/weight/transform",
        icon: "Type",
      },
      {
        id: "effect-styles",
        label: "Effect Styles",
        description: "Shadow and blur effect styles for elevation",
        icon: "Sparkles",
      },
      {
        id: "grid-styles",
        label: "Grid Styles",
        description: "Layout grids — 12-column (desktop) and 4-column (mobile)",
        icon: "Grid3x3",
      },
    ],
  },
  {
    id: "components",
    label: "Components",
    description: "15 interactive components with variant/state playground and live property editors",
    icon: "Component",
    children: [
      {
        id: "actions",
        label: "Actions",
        description: "Button, Toggle — primary interactive elements",
        icon: "SquareMousePointer",
      },
      {
        id: "data-display",
        label: "Data Display",
        description: "Badge, Avatar — visual indicators and entity representations",
        icon: "LayoutList",
      },
      {
        id: "feedback",
        label: "Feedback",
        description: "Progress, Alert — status and notification components",
        icon: "MessageSquare",
      },
      {
        id: "forms",
        label: "Forms",
        description: "Input, Checkbox, Switch, Slider, Select, Radio Group — form controls",
        icon: "FormInput",
      },
      {
        id: "layout",
        label: "Layout",
        description: "Separator, Card — structural and container components",
        icon: "Layout",
      },
      {
        id: "navigation",
        label: "Navigation",
        description: "Tabs — navigational components",
        icon: "Navigation",
      },
      {
        id: "overlays",
        label: "Overlays",
        description: "Tooltip — floating and overlay components",
        icon: "Maximize2",
      },
    ],
  },
];

// ──────────────────────────────────────────────────
// Utility — flatten the tree for search indexing
// ──────────────────────────────────────────────────

export function flattenSitemap(nodes: SitemapNode[], parentPath = ""): Array<SitemapNode & { path: string }> {
  const flat: Array<SitemapNode & { path: string }> = [];
  for (const node of nodes) {
    const path = parentPath ? `${parentPath}/${node.id}` : node.id;
    flat.push({ ...node, path });
    if (node.children) {
      flat.push(...flattenSitemap(node.children, path));
    }
  }
  return flat;
}

// ──────────────────────────────────────────────────
// Utility — total counts
// ──────────────────────────────────────────────────

export function countSitemapNodes(nodes: SitemapNode[]): number {
  let count = 0;
  for (const node of nodes) {
    count += 1;
    if (node.children) {
      count += countSitemapNodes(node.children);
    }
  }
  return count;
}
