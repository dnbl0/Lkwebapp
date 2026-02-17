// Design tokens extracted from the Lexus / Lexus Kit (Dev System) CSS variables
// These map directly to the CSS custom properties in /src/styles/theme.css
// Any update to theme.css will automatically reflect in the explorer

export interface DesignToken {
  name: string;
  cssVar: string;
  value: string;
  darkValue?: string;
  category: string;
  preview?: "color" | "typography" | "spacing" | "radius" | "elevation" | "motion";
}

export interface TokenGroup {
  name: string;
  description: string;
  tokens: DesignToken[];
}

export const colorTokens: TokenGroup = {
  name: "Colour",
  description: "Core colour palette from the Lexus design system",
  tokens: [
    { name: "Background", cssVar: "--background", value: "rgba(241, 240, 236, 1)", darkValue: "rgba(35, 38, 50, 1)", category: "colour", preview: "color" },
    { name: "Foreground", cssVar: "--foreground", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Card", cssVar: "--card", value: "rgba(246, 245, 243, 1)", darkValue: "rgba(45, 48, 60, 1)", category: "colour", preview: "color" },
    { name: "Card Foreground", cssVar: "--card-foreground", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Popover", cssVar: "--popover", value: "rgba(246, 245, 243, 1)", darkValue: "rgba(45, 48, 60, 1)", category: "colour", preview: "color" },
    { name: "Popover Foreground", cssVar: "--popover-foreground", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Primary", cssVar: "--primary", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Primary Foreground", cssVar: "--primary-foreground", value: "rgba(232, 230, 224, 1)", darkValue: "rgba(35, 38, 50, 1)", category: "colour", preview: "color" },
    { name: "Secondary", cssVar: "--secondary", value: "rgba(250, 250, 249, 1)", darkValue: "rgba(55, 58, 70, 1)", category: "colour", preview: "color" },
    { name: "Secondary Foreground", cssVar: "--secondary-foreground", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Muted", cssVar: "--muted", value: "rgba(0, 0, 0, 0)", darkValue: "rgba(55, 58, 70, 1)", category: "colour", preview: "color" },
    { name: "Muted Foreground", cssVar: "--muted-foreground", value: "rgba(35, 38, 50, 0.5)", darkValue: "rgba(241, 240, 236, 0.5)", category: "colour", preview: "color" },
    { name: "Accent", cssVar: "--accent", value: "rgba(204, 76, 25, 1)", darkValue: "rgba(204, 76, 25, 1)", category: "colour", preview: "color" },
    { name: "Accent Foreground", cssVar: "--accent-foreground", value: "rgba(232, 230, 224, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Destructive", cssVar: "--destructive", value: "rgba(163, 41, 67, 1)", darkValue: "rgba(163, 41, 67, 1)", category: "colour", preview: "color" },
    { name: "Destructive Foreground", cssVar: "--destructive-foreground", value: "rgba(255, 255, 255, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Border", cssVar: "--border", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(75, 78, 90, 1)", category: "colour", preview: "color" },
    { name: "Input", cssVar: "--input", value: "rgba(0, 0, 0, 0)", darkValue: "rgba(0, 0, 0, 0)", category: "colour", preview: "color" },
    { name: "Input Background", cssVar: "--input-background", value: "rgba(0, 0, 0, 0)", darkValue: "rgba(0, 0, 0, 0)", category: "colour", preview: "color" },
    { name: "Ring", cssVar: "--ring", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Chart 1", cssVar: "--chart-1", value: "rgba(25, 141, 230, 1)", category: "colour", preview: "color" },
    { name: "Chart 2", cssVar: "--chart-2", value: "rgba(51, 163, 41, 1)", category: "colour", preview: "color" },
    { name: "Chart 3", cssVar: "--chart-3", value: "rgba(255, 184, 51, 1)", category: "colour", preview: "color" },
    { name: "Chart 4", cssVar: "--chart-4", value: "rgba(163, 41, 67, 1)", category: "colour", preview: "color" },
    { name: "Chart 5", cssVar: "--chart-5", value: "rgba(204, 76, 25, 1)", category: "colour", preview: "color" },
  ],
};

export const sidebarColorTokens: TokenGroup = {
  name: "Sidebar Colours",
  description: "Colour tokens specific to sidebar and navigation elements",
  tokens: [
    { name: "Sidebar", cssVar: "--sidebar", value: "rgba(241, 240, 236, 1)", darkValue: "rgba(35, 38, 50, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Foreground", cssVar: "--sidebar-foreground", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Primary", cssVar: "--sidebar-primary", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Primary Foreground", cssVar: "--sidebar-primary-foreground", value: "rgba(232, 230, 224, 1)", darkValue: "rgba(35, 38, 50, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Accent", cssVar: "--sidebar-accent", value: "rgba(204, 76, 25, 1)", darkValue: "rgba(204, 76, 25, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Accent Foreground", cssVar: "--sidebar-accent-foreground", value: "rgba(232, 230, 224, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Border", cssVar: "--sidebar-border", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(75, 78, 90, 1)", category: "colour", preview: "color" },
    { name: "Sidebar Ring", cssVar: "--sidebar-ring", value: "rgba(35, 38, 50, 1)", darkValue: "rgba(241, 240, 236, 1)", category: "colour", preview: "color" },
  ],
};

export const typographyTokens: TokenGroup = {
  name: "Typography",
  description: "Font sizes, weights, and family from the Lexus type scale",
  tokens: [
    { name: "Font Family", cssVar: "--font-family-nobel", value: "'Nobel', sans-serif", category: "typography", preview: "typography" },
    { name: "Base Font Size", cssVar: "--font-size", value: "16px", category: "typography", preview: "typography" },
    { name: "H1", cssVar: "--text-h1", value: "49px", category: "typography", preview: "typography" },
    { name: "H2", cssVar: "--text-h2", value: "42px", category: "typography", preview: "typography" },
    { name: "H3", cssVar: "--text-h3", value: "36px", category: "typography", preview: "typography" },
    { name: "H4", cssVar: "--text-h4", value: "31px", category: "typography", preview: "typography" },
    { name: "H5", cssVar: "--text-h5", value: "26px", category: "typography", preview: "typography" },
    { name: "Subtitle", cssVar: "--text-subtitle", value: "22px", category: "typography", preview: "typography" },
    { name: "Body", cssVar: "--text-body", value: "19px", category: "typography", preview: "typography" },
    { name: "Small", cssVar: "--text-sm", value: "14px", category: "typography", preview: "typography" },
    { name: "Label", cssVar: "--text-label", value: "12px", category: "typography", preview: "typography" },
    { name: "Extra Small", cssVar: "--text-xs", value: "11px", category: "typography", preview: "typography" },
    { name: "Weight Book", cssVar: "--font-weight-book", value: "400", category: "typography", preview: "typography" },
    { name: "Weight Bold", cssVar: "--font-weight-bold", value: "700", category: "typography", preview: "typography" },
  ],
};

export const spacingTokens: TokenGroup = {
  name: "Spacing",
  description: "Spacing scale used for padding, margins, and gaps",
  tokens: [
    { name: "Space 0", cssVar: "--spacing-0", value: "0px", category: "spacing", preview: "spacing" },
    { name: "Space 1", cssVar: "--spacing-1", value: "4px", category: "spacing", preview: "spacing" },
    { name: "Space 2", cssVar: "--spacing-2", value: "8px", category: "spacing", preview: "spacing" },
    { name: "Space 3", cssVar: "--spacing-3", value: "12px", category: "spacing", preview: "spacing" },
    { name: "Space 4", cssVar: "--spacing-4", value: "16px", category: "spacing", preview: "spacing" },
    { name: "Space 5", cssVar: "--spacing-5", value: "20px", category: "spacing", preview: "spacing" },
    { name: "Space 6", cssVar: "--spacing-6", value: "24px", category: "spacing", preview: "spacing" },
    { name: "Space 8", cssVar: "--spacing-8", value: "32px", category: "spacing", preview: "spacing" },
    { name: "Space 10", cssVar: "--spacing-10", value: "40px", category: "spacing", preview: "spacing" },
    { name: "Space 12", cssVar: "--spacing-12", value: "48px", category: "spacing", preview: "spacing" },
    { name: "Space 16", cssVar: "--spacing-16", value: "64px", category: "spacing", preview: "spacing" },
    { name: "Space 20", cssVar: "--spacing-20", value: "80px", category: "spacing", preview: "spacing" },
    { name: "Space 24", cssVar: "--spacing-24", value: "96px", category: "spacing", preview: "spacing" },
  ],
};

export const radiusTokens: TokenGroup = {
  name: "Radius",
  description: "Border radius values for rounded corners",
  tokens: [
    { name: "Radius (Default)", cssVar: "--radius", value: "3px", category: "radius", preview: "radius" },
    { name: "Radius Small", cssVar: "--radius-sm", value: "calc(3px - 1px)", category: "radius", preview: "radius" },
    { name: "Radius Card", cssVar: "--radius-card", value: "5px", category: "radius", preview: "radius" },
    { name: "Radius Modal", cssVar: "--radius-modal", value: "8px", category: "radius", preview: "radius" },
  ],
};

export const elevationTokens: TokenGroup = {
  name: "Elevation",
  description: "Box shadow values for depth and layering",
  tokens: [
    { name: "Elevation SM", cssVar: "--elevation-sm", value: "0 1px 2px 0 rgba(0, 0, 0, 0.05)", category: "elevation", preview: "elevation" },
  ],
};

export const motionTokens: TokenGroup = {
  name: "Motion",
  description: "Animation and transition tokens",
  tokens: [
    { name: "Duration Fast", cssVar: "--duration-fast", value: "150ms", category: "motion", preview: "motion" },
    { name: "Duration Normal", cssVar: "--duration-normal", value: "250ms", category: "motion", preview: "motion" },
    { name: "Duration Slow", cssVar: "--duration-slow", value: "400ms", category: "motion", preview: "motion" },
    { name: "Easing Default", cssVar: "--easing-default", value: "cubic-bezier(0.4, 0, 0.2, 1)", category: "motion", preview: "motion" },
    { name: "Easing In", cssVar: "--easing-in", value: "cubic-bezier(0.4, 0, 1, 1)", category: "motion", preview: "motion" },
    { name: "Easing Out", cssVar: "--easing-out", value: "cubic-bezier(0, 0, 0.2, 1)", category: "motion", preview: "motion" },
  ],
};

export const allTokenGroups: TokenGroup[] = [
  colorTokens,
  sidebarColorTokens,
  typographyTokens,
  spacingTokens,
  radiusTokens,
  elevationTokens,
  motionTokens,
];

// Styles section data
export interface StyleEntry {
  name: string;
  type: "colour" | "text" | "effect" | "grid";
  cssVars: string[];
  description: string;
}

export const colourStyles: StyleEntry[] = [
  { name: "Surface / Background", type: "colour", cssVars: ["--background"], description: "Main application background" },
  { name: "Surface / Card", type: "colour", cssVars: ["--card"], description: "Elevated card surface" },
  { name: "Surface / Popover", type: "colour", cssVars: ["--popover"], description: "Floating overlay surface" },
  { name: "Interactive / Primary", type: "colour", cssVars: ["--primary", "--primary-foreground"], description: "Primary interactive elements" },
  { name: "Interactive / Secondary", type: "colour", cssVars: ["--secondary", "--secondary-foreground"], description: "Secondary interactive elements" },
  { name: "Interactive / Accent", type: "colour", cssVars: ["--accent", "--accent-foreground"], description: "Accent highlights and CTAs" },
  { name: "Interactive / Destructive", type: "colour", cssVars: ["--destructive", "--destructive-foreground"], description: "Destructive and error states" },
  { name: "Content / Foreground", type: "colour", cssVars: ["--foreground"], description: "Primary text and content" },
  { name: "Content / Muted", type: "colour", cssVars: ["--muted-foreground"], description: "Subdued text and secondary content" },
  { name: "Border / Default", type: "colour", cssVars: ["--border"], description: "Default border colour" },
  { name: "Data Viz / Chart Palette", type: "colour", cssVars: ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5"], description: "Chart and data visualization colours" },
];

export const textStyles: StyleEntry[] = [
  { name: "Heading / H1", type: "text", cssVars: ["--text-h1", "--font-weight-book"], description: "49px / Book / Uppercase" },
  { name: "Heading / H2", type: "text", cssVars: ["--text-h2", "--font-weight-book"], description: "42px / Book / Uppercase" },
  { name: "Heading / H3", type: "text", cssVars: ["--text-h3", "--font-weight-book"], description: "36px / Book / Uppercase" },
  { name: "Heading / H4", type: "text", cssVars: ["--text-h4", "--font-weight-book"], description: "31px / Book / Uppercase" },
  { name: "Heading / H5", type: "text", cssVars: ["--text-h5", "--font-weight-book"], description: "26px / Book / Uppercase" },
  { name: "Body / Subtitle", type: "text", cssVars: ["--text-subtitle", "--font-weight-book"], description: "22px / Book" },
  { name: "Body / Default", type: "text", cssVars: ["--text-body", "--font-weight-book"], description: "19px / Book" },
  { name: "Body / Small", type: "text", cssVars: ["--text-sm", "--font-weight-book"], description: "14px / Book" },
  { name: "Utility / Label", type: "text", cssVars: ["--text-label", "--font-weight-bold"], description: "12px / Bold / Uppercase" },
  { name: "Utility / Extra Small", type: "text", cssVars: ["--text-xs", "--font-weight-book"], description: "11px / Book" },
];

export const effectStyles: StyleEntry[] = [
  { name: "Shadow / Small", type: "effect", cssVars: ["--elevation-sm"], description: "Subtle shadow for cards and raised surfaces" },
];

export const gridStyles: StyleEntry[] = [
  { name: "Layout / 12 Column", type: "grid", cssVars: [], description: "12-column responsive grid with 24px gutters" },
  { name: "Layout / 4 Column", type: "grid", cssVars: [], description: "4-column mobile grid with 16px gutters" },
];

// Component registry - auto-discovered from the UI components available in the project
export interface ComponentEntry {
  name: string;
  description: string;
  category: string;
  variants: string[];
  properties: { name: string; type: string; options?: string[]; default?: string }[];
  states: string[];
  status: "ready" | "in-progress" | "deprecated";
}

export const componentRegistry: ComponentEntry[] = [
  {
    name: "Button",
    description: "Primary interactive element for triggering actions",
    category: "Actions",
    variants: ["Default", "Destructive", "Outline", "Secondary", "Ghost", "Link"],
    properties: [
      { name: "variant", type: "select", options: ["default", "destructive", "outline", "secondary", "ghost", "link"], default: "default" },
      { name: "size", type: "select", options: ["default", "sm", "lg", "icon"], default: "default" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Hover", "Active", "Disabled"],
    status: "ready",
  },
  {
    name: "Badge",
    description: "Small label for status indicators and categorisation",
    category: "Data Display",
    variants: ["Default", "Secondary", "Destructive", "Outline"],
    properties: [
      { name: "variant", type: "select", options: ["default", "secondary", "destructive", "outline"], default: "default" },
    ],
    states: ["Default"],
    status: "ready",
  },
  {
    name: "Input",
    description: "Text input field for forms and data entry",
    category: "Forms",
    variants: ["Default"],
    properties: [
      { name: "placeholder", type: "text", default: "Enter text..." },
      { name: "disabled", type: "boolean", default: "false" },
      { name: "type", type: "select", options: ["text", "email", "password", "number", "search"], default: "text" },
    ],
    states: ["Default", "Focus", "Disabled", "Error"],
    status: "ready",
  },
  {
    name: "Checkbox",
    description: "Toggle selection control for boolean values",
    category: "Forms",
    variants: ["Default"],
    properties: [
      { name: "checked", type: "boolean", default: "false" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Checked", "Disabled"],
    status: "ready",
  },
  {
    name: "Switch",
    description: "Toggle control for on/off states",
    category: "Forms",
    variants: ["Default"],
    properties: [
      { name: "checked", type: "boolean", default: "false" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Checked", "Disabled"],
    status: "ready",
  },
  {
    name: "Tabs",
    description: "Tabbed content navigation",
    category: "Navigation",
    variants: ["Default"],
    properties: [
      { name: "defaultValue", type: "text", default: "tab1" },
    ],
    states: ["Default", "Active"],
    status: "ready",
  },
  {
    name: "Progress",
    description: "Visual indicator for task completion",
    category: "Feedback",
    variants: ["Default"],
    properties: [
      { name: "value", type: "number", default: "60" },
    ],
    states: ["Default"],
    status: "ready",
  },
  {
    name: "Slider",
    description: "Range input for selecting numeric values",
    category: "Forms",
    variants: ["Default"],
    properties: [
      { name: "defaultValue", type: "number", default: "50" },
      { name: "min", type: "number", default: "0" },
      { name: "max", type: "number", default: "100" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Disabled"],
    status: "ready",
  },
  {
    name: "Separator",
    description: "Visual divider between content sections",
    category: "Layout",
    variants: ["Horizontal", "Vertical"],
    properties: [
      { name: "orientation", type: "select", options: ["horizontal", "vertical"], default: "horizontal" },
    ],
    states: ["Default"],
    status: "ready",
  },
  {
    name: "Tooltip",
    description: "Contextual help displayed on hover",
    category: "Overlays",
    variants: ["Default"],
    properties: [
      { name: "content", type: "text", default: "Tooltip content" },
    ],
    states: ["Default", "Open"],
    status: "ready",
  },
  {
    name: "Card",
    description: "Container for grouped content with optional header and footer",
    category: "Layout",
    variants: ["Default"],
    properties: [
      { name: "title", type: "text", default: "Card Title" },
      { name: "description", type: "text", default: "Card description text" },
    ],
    states: ["Default"],
    status: "ready",
  },
  {
    name: "Avatar",
    description: "User or entity representation as image or initials",
    category: "Data Display",
    variants: ["Default", "Fallback"],
    properties: [
      { name: "src", type: "text", default: "" },
      { name: "fallback", type: "text", default: "LX" },
    ],
    states: ["Default", "Fallback"],
    status: "ready",
  },
  {
    name: "Alert",
    description: "Contextual feedback message for user actions",
    category: "Feedback",
    variants: ["Default", "Destructive"],
    properties: [
      { name: "variant", type: "select", options: ["default", "destructive"], default: "default" },
    ],
    states: ["Default"],
    status: "ready",
  },
  {
    name: "Select",
    description: "Dropdown selection control",
    category: "Forms",
    variants: ["Default"],
    properties: [
      { name: "placeholder", type: "text", default: "Select an option" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Open", "Disabled"],
    status: "ready",
  },
  {
    name: "Radio Group",
    description: "Single selection from a group of options",
    category: "Forms",
    variants: ["Default"],
    properties: [
      { name: "defaultValue", type: "text", default: "option1" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Selected", "Disabled"],
    status: "ready",
  },
  {
    name: "Toggle",
    description: "Two-state button that can be toggled on or off",
    category: "Actions",
    variants: ["Default", "Outline"],
    properties: [
      { name: "variant", type: "select", options: ["default", "outline"], default: "default" },
      { name: "pressed", type: "boolean", default: "false" },
      { name: "disabled", type: "boolean", default: "false" },
    ],
    states: ["Default", "Pressed", "Disabled"],
    status: "ready",
  },
];

export function getComponentsByCategory(): Record<string, ComponentEntry[]> {
  const categories: Record<string, ComponentEntry[]> = {};
  componentRegistry.forEach((comp) => {
    if (!categories[comp.category]) {
      categories[comp.category] = [];
    }
    categories[comp.category].push(comp);
  });
  return categories;
}

export function getLiveTokenValue(cssVar: string): string {
  if (typeof window !== "undefined") {
    const style = getComputedStyle(document.documentElement);
    return style.getPropertyValue(cssVar).trim();
  }
  return "";
}