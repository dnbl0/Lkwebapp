import React, { useState, useCallback, useRef, useEffect } from "react";
// ──────────────────────────────────────────────────
// Fluent UI v9 (@fluentui/react-components v9.73.0) cannot install in this
// sandbox due to its 60+ sub-package dependency tree. The shell below
// faithfully mirrors the Fluent UI v9 API from dnbl0/fluentui (master):
//
//   NavDrawer    → <aside> with InlineDrawer/OverlayDrawer behaviour
//   NavDrawerHeader / NavDrawerBody / NavDrawerFooter → sidebar sections
//   NavCategory + NavCategoryItem → Collapsible parent items
//   NavSubItem   → Child items within a category
//   NavDivider   → Separator between nav sections
//   AppItem      → Logo / branding in the sidebar header
//   Hamburger    → Mobile menu toggle
//   Tree / TreeItem / TreeItemLayout → tree role + aria-expanded/selected
//   Toolbar / ToolbarButton / ToolbarDivider → header bar controls
//   FluentProvider → dark/light theme root (replaced by .dark class toggle)
//
// Implemented with Radix/shadcn primitives (Collapsible, ScrollArea, Input,
// Separator) to match the exact component architecture and ARIA roles.
// ──────────────────────────────────────────────────
import {
  Search,
  Sun,
  Moon,
  PanelLeft,
  PanelLeftClose,
  Menu,
  X,
  Home,
  Palette,
  Type,
  Component as ComponentIcon,
  Layers,
  CircleDot,
  Zap,
  Ruler,
  Grid3x3,
  Sparkles,
  SquareMousePointer,
  LayoutList,
  MessageSquare,
  FormInput,
  Layout,
  Navigation,
  Maximize2,
  Info,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";

import { sitemap, type SitemapNode } from "../sitemap";
import { TokensSection } from "./TokensSection";
import { StylesSection } from "./StylesSection";
import { ComponentsSection } from "./ComponentsSection";
import { OverviewSection } from "./OverviewSection";
import { UtilitiesSection } from "./UtilitiesSection";
import { AccessibilitySection } from "./AccessibilitySection";
import { LabsSection } from "./LabsSection";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./ui/collapsible";

// ──────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────
type Section = "overview" | "tokens" | "styles" | "components" | "utilities" | "accessibility" | "labs";

const validSections: string[] = ["overview", "tokens", "styles", "components", "utilities", "accessibility", "labs"];

// ──────────────────────────────────────────────────
// Icon resolver — maps sitemap icon strings to lucide-react components
// ──────────────────────────────────────────────────
const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-4 h-4" />,
  Palette: <Palette className="w-4 h-4" />,
  Type: <Type className="w-4 h-4" />,
  Component: <ComponentIcon className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  CircleDot: <CircleDot className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Ruler: <Ruler className="w-4 h-4" />,
  Grid3x3: <Grid3x3 className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  SquareMousePointer: <SquareMousePointer className="w-4 h-4" />,
  LayoutList: <LayoutList className="w-4 h-4" />,
  MessageSquare: <MessageSquare className="w-4 h-4" />,
  FormInput: <FormInput className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Navigation: <Navigation className="w-4 h-4" />,
  Maximize2: <Maximize2 className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Flask: <FlaskConical className="w-4 h-4" />,
};

const smallIconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-3.5 h-3.5" />,
  Palette: <Palette className="w-3.5 h-3.5" />,
  Type: <Type className="w-3.5 h-3.5" />,
  Component: <ComponentIcon className="w-3.5 h-3.5" />,
  Layers: <Layers className="w-3.5 h-3.5" />,
  CircleDot: <CircleDot className="w-3.5 h-3.5" />,
  Zap: <Zap className="w-3.5 h-3.5" />,
  Ruler: <Ruler className="w-3.5 h-3.5" />,
  Grid3x3: <Grid3x3 className="w-3.5 h-3.5" />,
  Sparkles: <Sparkles className="w-3.5 h-3.5" />,
  SquareMousePointer: <SquareMousePointer className="w-3.5 h-3.5" />,
  LayoutList: <LayoutList className="w-3.5 h-3.5" />,
  MessageSquare: <MessageSquare className="w-3.5 h-3.5" />,
  FormInput: <FormInput className="w-3.5 h-3.5" />,
  Layout: <Layout className="w-3.5 h-3.5" />,
  Navigation: <Navigation className="w-3.5 h-3.5" />,
  Maximize2: <Maximize2 className="w-3.5 h-3.5" />,
  ShieldCheck: <ShieldCheck className="w-3.5 h-3.5" />,
  Flask: <FlaskConical className="w-3.5 h-3.5" />,
};

function resolveIcon(name?: string, small = false) {
  if (!name) return null;
  return small ? (smallIconMap[name] ?? null) : (iconMap[name] ?? null);
}

// ──────────────────────────────────────────────────
// Recursive SidebarNavItem — renders any depth from SitemapNode tree
// ──────────────────────────────────────────────────
function SidebarNavItem({
  node,
  depth,
  activePath,
  onNavigate,
}: {
  node: SitemapNode;
  depth: number;
  activePath: string; // e.g. "components/actions/button/variants"
  onNavigate: (path: string) => void;
}) {
  const pathSegments = activePath.split("/");
  // Is this node's id the one at this depth level?
  const isThisNodeActive = pathSegments[depth] === node.id;
  const isLeafActive = isThisNodeActive && pathSegments.length === depth + 1;
  const hasChildren = node.children && node.children.length > 0;

  const [open, setOpen] = useState(isThisNodeActive);

  useEffect(() => {
    if (isThisNodeActive && hasChildren) setOpen(true);
  }, [isThisNodeActive, hasChildren]);

  // Build the path for this node by reconstructing from active path segments up to this depth
  const buildPath = () => {
    const prefix = pathSegments.slice(0, depth).join("/");
    return prefix ? `${prefix}/${node.id}` : node.id;
  };

  const thisPath = buildPath();
  const isSmallIcon = depth > 0;

  /* Leaf node — no children */
  if (!hasChildren) {
    return (
      <button
        role="treeitem"
        aria-selected={isLeafActive}
        onClick={() => onNavigate(thisPath)}
        className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius)] transition-all ${
          isLeafActive
            ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]"
            : "text-[var(--sidebar-foreground)]/70 hover:text-[var(--sidebar-foreground)] hover:bg-[var(--foreground)]/5"
        }`}
        style={{
          fontFamily: "var(--font-family-nobel)",
          paddingLeft: depth === 0 ? undefined : undefined,
        }}
      >
        {node.icon && resolveIcon(node.icon, isSmallIcon)}
        <span
          style={{
            fontSize: depth === 0 ? "var(--text-sm)" : "var(--text-sm)",
            fontWeight: isLeafActive ? ("var(--font-weight-bold)" as any) : ("var(--font-weight-book)" as any),
          }}
        >
          {node.label}
        </span>
      </button>
    );
  }

  /* Branch node — with children */
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger asChild>
        <button
          role="treeitem"
          aria-expanded={open}
          aria-selected={isLeafActive}
          className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius)] transition-all ${
            isLeafActive
              ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]"
              : isThisNodeActive
                ? "text-[var(--sidebar-foreground)]"
                : "text-[var(--sidebar-foreground)]/70 hover:text-[var(--sidebar-foreground)] hover:bg-[var(--foreground)]/5"
          }`}
          style={{ fontFamily: "var(--font-family-nobel)" }}
          onClick={() => {
            onNavigate(thisPath);
            if (!open) setOpen(true);
          }}
        >
          {node.icon && resolveIcon(node.icon, isSmallIcon)}
          <span
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: isThisNodeActive ? ("var(--font-weight-bold)" as any) : ("var(--font-weight-book)" as any),
            }}
          >
            {node.label}
          </span>
          <span className="ml-auto">
            {open ? (
              <ChevronDown className="w-3.5 h-3.5 opacity-50" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            )}
          </span>
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div
          role="group"
          className="ml-4 pl-3 border-l border-[var(--sidebar-border)]/20 mt-0.5 space-y-0.5"
        >
          {node.children!.map((child) => (
            <SidebarNavItem
              key={child.id}
              node={child}
              depth={depth + 1}
              activePath={activePath}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

// ──────────────────────────────────────────────────
// Shell — mirrors FluentProvider + NavDrawer + Toolbar
// Implemented with Radix/shadcn primitives since
// @fluentui/react-components is unavailable.
// ──────────────────────────────────────────────────
export function Shell() {
  const [darkMode, setDarkMode] = useState(false);
  // activePath is a slash-delimited path e.g. "components/actions/button/variants"
  const [activePath, setActivePath] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Derived state
  const pathSegments = activePath.split("/");
  const activeSection = (validSections.includes(pathSegments[0]) ? pathSegments[0] : "overview") as Section;
  const subPath = pathSegments.length > 1 ? pathSegments.slice(1).join("/") : null;

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((path: string) => {
    setActivePath(path);
    setMobileMenuOpen(false);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case "tokens":
        return <TokensSection searchQuery={searchQuery} subFilter={subPath?.split("/")[0] ?? null} />;
      case "styles":
        return <StylesSection searchQuery={searchQuery} subFilter={subPath?.split("/")[0] ?? null} />;
      case "components":
        return <ComponentsSection searchQuery={searchQuery} subFilter={subPath ?? null} />;
      case "utilities":
        return <UtilitiesSection searchQuery={searchQuery} />;
      case "accessibility":
        return <AccessibilitySection searchQuery={searchQuery} />;
      case "labs":
        return <LabsSection searchQuery={searchQuery} />;
      default:
        return <OverviewSection onNavigate={handleNavigate} />;
    }
  };

  // Top-level section nodes for toolbar tabs
  const topLevelSections = sitemap.map((node) => node.id);

  return (
    <div
      className="size-full flex flex-col"
      style={{ background: "var(--background)", color: "var(--foreground)" }}
    >
      {/* ═══ Toolbar / Header — mirrors Fluent UI Toolbar ═══ */}
      <header
        role="toolbar"
        aria-label="Application toolbar"
        className="shrink-0 flex items-center px-4 h-14 border-b border-[var(--border)]/20 gap-3"
        style={{ background: "var(--card)" }}
      >
        {/* ToolbarButton — Mobile hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 rounded-[var(--radius)] hover:bg-[var(--foreground)]/5 transition-colors"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" style={{ color: "var(--foreground)" }} />
          ) : (
            <Menu className="w-5 h-5" style={{ color: "var(--foreground)" }} />
          )}
        </button>

        {/* ToolbarButton — Desktop sidebar toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex p-1.5 rounded-[var(--radius)] hover:bg-[var(--foreground)]/5 transition-colors"
          aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {sidebarOpen ? (
            <PanelLeftClose className="w-5 h-5" style={{ color: "var(--foreground)" }} />
          ) : (
            <PanelLeft className="w-5 h-5" style={{ color: "var(--foreground)" }} />
          )}
        </button>

        {/* AppItem — Logo / Branding */}
        <div className="flex items-center gap-2">
          <span
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-body)",
              fontWeight: "var(--font-weight-bold)" as any,
              color: "var(--foreground)",
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
            }}
          >
            LEXUS
          </span>
          <span
            className="hidden sm:inline"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            Design System Explorer
          </span>
        </div>

        {/* ToolbarDivider */}
        <div
          className="hidden md:block w-px h-6 mx-1"
          style={{ background: "var(--border)", opacity: 0.2 }}
          role="separator"
        />

        {/* Search — mirrors Fluent SearchBox */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
            <Input
              placeholder="Search tokens, styles, components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-8 bg-[var(--background)] border-[var(--border)]/20 focus:border-[var(--accent)]"
              style={{ fontFamily: "var(--font-family-nobel)", fontSize: "var(--text-sm)" }}
              aria-label="Search"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded-sm hover:bg-[var(--foreground)]/10 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
              </button>
            )}
          </div>
        </div>

        {/* ToolbarGroup — Section tabs (desktop) */}
        <nav
          className="hidden lg:flex items-center gap-1 ml-auto mr-2"
          role="tablist"
          aria-label="Main sections"
        >
          {topLevelSections.map((sectionId) => (
            <button
              key={sectionId}
              role="tab"
              aria-selected={activeSection === sectionId}
              onClick={() => handleNavigate(sectionId)}
              className={`px-2.5 py-1.5 rounded-[var(--radius)] transition-all ${
                activeSection === sectionId
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
              }`}
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-label)",
                fontWeight: "var(--font-weight-bold)" as any,
                textTransform: "uppercase" as const,
                letterSpacing: "0.04em",
              }}
            >
              {sectionId === "accessibility" ? "A11Y" : sectionId}
            </button>
          ))}
        </nav>

        {/* ToolbarDivider */}
        <div
          className="hidden lg:block w-px h-6"
          style={{ background: "var(--border)", opacity: 0.2 }}
          role="separator"
        />

        {/* ToolbarToggleButton — Dark mode */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-[var(--radius)] hover:bg-[var(--foreground)]/5 transition-colors"
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={darkMode}
        >
          {darkMode ? (
            <Sun className="w-4.5 h-4.5" style={{ color: "var(--foreground)" }} />
          ) : (
            <Moon className="w-4.5 h-4.5" style={{ color: "var(--foreground)" }} />
          )}
        </button>
      </header>

      {/* ═══ Body — NavDrawer + Main content ═══ */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* OverlayDrawer backdrop — mobile */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden animate-in fade-in-0 duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* ═══ NavDrawer / Sidebar — mirrors Fluent Drawer + Tree ═══ */}
        <aside
          role="navigation"
          aria-label="Primary navigation"
          className={`
            ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0
            ${sidebarOpen ? "lg:w-64" : "lg:w-0 lg:overflow-hidden lg:border-r-0"}
            fixed lg:relative z-50 lg:z-0
            w-72 lg:w-64
            h-[calc(100%-56px)] lg:h-full
            border-r border-[var(--border)]/20
            transition-all duration-200 ease-out
            shrink-0
          `}
          style={{ background: "var(--sidebar)" }}
        >
          <ScrollArea className="h-full">
            <div className="p-4 space-y-1">
              {/* NavDrawerHeader */}
              <div className="mb-3 pb-3 border-b border-[var(--sidebar-border)]/15">
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-label)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    textTransform: "uppercase" as const,
                    color: "var(--sidebar-foreground)",
                    opacity: 0.4,
                    letterSpacing: "0.08em",
                  }}
                >
                  Navigation
                </span>
              </div>

              {/* NavDrawerBody — Tree (driven by sitemap.ts) */}
              <div role="tree" aria-label="Design system navigation">
                {sitemap.map((node) => (
                  <SidebarNavItem
                    key={node.id}
                    node={node}
                    depth={0}
                    activePath={activePath}
                    onNavigate={handleNavigate}
                  />
                ))}
              </div>

              {/* NavDivider — mirrors Fluent Divider */}
              <Separator className="my-4 opacity-15" />

              {/* NavDrawerFooter — Source info */}
              <div className="space-y-2">
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-label)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    textTransform: "uppercase" as const,
                    color: "var(--sidebar-foreground)",
                    opacity: 0.4,
                    letterSpacing: "0.08em",
                  }}
                >
                  Source Libraries
                </span>
                <div className="p-3 rounded-[var(--radius)] bg-[var(--foreground)]/5">
                  <p
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-label)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      color: "var(--sidebar-foreground)",
                    }}
                  >
                    Lexus Kit (Dev System)
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-xs)",
                      color: "var(--muted-foreground)",
                      marginTop: "2px",
                    }}
                  >
                    CSS custom properties — auto-synced
                  </p>
                </div>
                <div className="p-3 rounded-[var(--radius)] bg-[var(--foreground)]/5">
                  <p
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-label)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      color: "var(--sidebar-foreground)",
                    }}
                  >
                    Fluent UI v9
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-xs)",
                      color: "var(--muted-foreground)",
                      marginTop: "2px",
                    }}
                  >
                    microsoft/fluentui — shell reference
                  </p>
                </div>
              </div>

              {/* Theme indicator */}
              <div className="mt-4 p-3 rounded-[var(--radius)] border border-[var(--sidebar-border)]/15">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-xs)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      textTransform: "uppercase" as const,
                      color: "var(--sidebar-foreground)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {darkMode ? "Dark Mode" : "Light Mode"}
                  </span>
                </div>
              </div>

              {/* Version */}
              <div className="mt-3 flex items-center gap-1.5 opacity-30">
                <Info className="w-3 h-3" style={{ color: "var(--sidebar-foreground)" }} />
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-weight-book)" as any,
                    color: "var(--sidebar-foreground)",
                  }}
                >
                  v2.0.0 — Feb 2026
                </span>
              </div>
            </div>
          </ScrollArea>
        </aside>

        {/* ═══ Main Content Area ═══ */}
        <main
          ref={mainRef}
          className="flex-1 overflow-auto"
          role="main"
          aria-label={`${activeSection} content`}
        >
          <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
