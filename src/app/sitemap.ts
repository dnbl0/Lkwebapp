// ──────────────────────────────────────────────────────────────
// Sitemap — Lexus Design System Explorer (v2.0)
// ──────────────────────────────────────────────────────────────

export interface SitemapNode {
  id: string;                    // Unique slug for navigation & URL
  label: string;                 // Human-readable label
  description?: string;          // Optional description for search/docs
  icon?: string;                 // lucide-react icon name
  children?: SitemapNode[];      // Nested sub-items
  tags?: string[];               // Optional tags for search/filter
  collapsible?: boolean;         // Sidebar collapsible flag
}

// ──────────────────────────────────────────────────
// Root sitemap
// ──────────────────────────────────────────────────

export const sitemap: SitemapNode[] = [
  {
    id: "overview",
    label: "Overview",
    description: "Dashboard with stats, palette preview, typography scale, and component summary",
    icon: "Home",
    tags: ["dashboard", "summary", "landing"],
  },
  {
    id: "tokens",
    label: "Tokens",
    description: "Design tokens — colours, typography, spacing, radius, elevation, motion",
    icon: "Palette",
    collapsible: true,
    children: [
      {
        id: "colour",
        label: "Colours",
        description: "Core colour palette — background, foreground, primary, secondary, accent, destructive, chart colours",
        icon: "Palette",
        tags: ["color", "palette", "tokens"],
      },
      {
        id: "sidebar-colours",
        label: "Sidebar Colours",
        description: "Colours scoped to sidebar and navigation elements",
        icon: "Palette",
        tags: ["color", "sidebar", "tokens"],
      },
      {
        id: "typography",
        label: "Typography",
        description: "Font family, size scale (H1–Label), and weight tokens (Book 400, Bold 700)",
        icon: "Type",
        tags: ["typography", "fonts", "tokens"],
      },
      {
        id: "spacing",
        label: "Spacing",
        description: "Spacing scale from 0–96px used for padding, margins, and gaps",
        icon: "Ruler",
        tags: ["spacing", "layout", "tokens"],
      },
      {
        id: "radius",
        label: "Radius",
        description: "Border-radius values — default, card, modal",
        icon: "CircleDot",
        tags: ["radius", "corners", "tokens"],
      },
      {
        id: "elevation",
        label: "Elevation",
        description: "Box-shadow tokens for depth and layering",
        icon: "Layers",
        tags: ["shadow", "depth", "tokens"],
      },
      {
        id: "motion",
        label: "Motion",
        description: "Duration and easing tokens for animations and transitions",
        icon: "Zap",
        tags: ["motion", "animation", "tokens"],
      },
    ],
  },
  {
    id: "styles",
    label: "Styles",
    description: "Composite style definitions combining tokens",
    icon: "Type",
    collapsible: true,
    children: [
      {
        id: "colour-styles",
        label: "Semantic Colour Styles",
        description: "Surfaces, interactive, content, border, data visualisation",
        icon: "Palette",
        tags: ["styles", "color", "semantic"],
      },
      {
        id: "text-styles",
        label: "Text Styles",
        description: "Heading, body, subtitle, label — live type specimens",
        icon: "Type",
        tags: ["styles", "typography"],
      },
      {
        id: "effect-styles",
        label: "Effect Styles",
        description: "Shadow and blur effect styles for elevation",
        icon: "Sparkles",
        tags: ["styles", "effects", "shadow"],
      },
      {
        id: "grid-styles",
        label: "Grid Styles",
        description: "12-column desktop and 4-column mobile layout grids",
        icon: "Grid3x3",
        tags: ["grid", "layout", "styles"],
      },
    ],
  },
  {
    id: "components",
    label: "Components",
    description: "15 interactive UI components with playgrounds",
    icon: "Component",
    collapsible: true,
    children: [
      {
        id: "actions",
        label: "Actions",
        icon: "SquareMousePointer",
        collapsible: true,
        children: [
          { id: "button", label: "Button", tags: ["actions", "button"], children: [
            { id: "variants", label: "Variants" },
            { id: "states", label: "States" },
            { id: "usage", label: "Usage Examples" },
          ]},
          { id: "toggle", label: "Toggle", tags: ["actions", "toggle"], children: [
            { id: "variants", label: "Variants" },
            { id: "states", label: "States" },
            { id: "usage", label: "Usage Examples" },
          ]},
        ],
      },
      {
        id: "data-display",
        label: "Data Display",
        icon: "LayoutList",
        collapsible: true,
        children: [
          { id: "badge", label: "Badge", tags: ["data", "badge"] },
          { id: "avatar", label: "Avatar", tags: ["data", "avatar"] },
        ],
      },
      {
        id: "feedback",
        label: "Feedback",
        icon: "MessageSquare",
        collapsible: true,
        children: [
          { id: "progress", label: "Progress", tags: ["feedback", "progress"] },
          { id: "alert", label: "Alert", tags: ["feedback", "alert"] },
        ],
      },
      {
        id: "forms",
        label: "Forms",
        icon: "FormInput",
        collapsible: true,
        children: [
          { id: "input", label: "Input", tags: ["forms", "input"] },
          { id: "checkbox", label: "Checkbox", tags: ["forms", "checkbox"] },
          { id: "switch", label: "Switch", tags: ["forms", "switch"] },
          { id: "slider", label: "Slider", tags: ["forms", "slider"] },
          { id: "select", label: "Select", tags: ["forms", "select"] },
          { id: "radio-group", label: "Radio Group", tags: ["forms", "radio"] },
        ],
      },
      {
        id: "layout",
        label: "Layout",
        icon: "Layout",
        collapsible: true,
        children: [
          { id: "card", label: "Card", tags: ["layout", "card"] },
          { id: "separator", label: "Separator", tags: ["layout", "separator"] },
        ],
      },
      {
        id: "navigation",
        label: "Navigation",
        icon: "Navigation",
        children: [
          { id: "tabs", label: "Tabs", tags: ["navigation", "tabs"] },
        ],
      },
      {
        id: "overlays",
        label: "Overlays",
        icon: "Maximize2",
        children: [
          { id: "tooltip", label: "Tooltip", tags: ["overlay", "tooltip"] },
        ],
      },
    ],
  },
  {
    id: "utilities",
    label: "Utilities",
    description: "Helper classes, mixins, and system utilities",
    icon: "Zap",
    tags: ["helpers", "utilities"],
  },
  {
    id: "accessibility",
    label: "Accessibility",
    description: "ARIA roles, colour contrast, and keyboard interactions",
    icon: "ShieldCheck",
    tags: ["accessibility", "a11y"],
  },
  {
    id: "labs",
    label: "Labs",
    description: "Experimental components and tokens",
    icon: "Flask",
    tags: ["experimental", "labs", "preview"],
  },
];

// ──────────────────────────────────────────────────
// Flatten sitemap for search indexing
// ──────────────────────────────────────────────────

export function flattenSitemap(
  nodes: SitemapNode[],
  parentPath = ""
): Array<SitemapNode & { path: string }> {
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
// Count nodes for analytics / overview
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
