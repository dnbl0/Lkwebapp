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
} from "lucide-react";

import { TokensSection } from "./TokensSection";
import { StylesSection } from "./StylesSection";
import { ComponentsSection } from "./ComponentsSection";
import { OverviewSection } from "./OverviewSection";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./ui/collapsible";

// ──────────────────────────────────────────────────
// Types — mirrors Fluent UI v9 Nav / NavCategory / NavSubItem
// ──────────────────────────────────────────────────
type Section = "overview" | "tokens" | "styles" | "components";

interface NavSubItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface NavItemDef {
  id: Section;
  label: string;
  icon: React.ReactNode;
  children?: NavSubItem[];
}

// ──────────────────────────────────────────────────
// Navigation Data (mirrors Fluent UI NavCategory → NavSubItem)
// ──────────────────────────────────────────────────
const navItems: NavItemDef[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <Home className="w-4 h-4" />,
  },
  {
    id: "tokens",
    label: "Tokens",
    icon: <Palette className="w-4 h-4" />,
    children: [
      { id: "colour", label: "Colour", icon: <Palette className="w-3.5 h-3.5" /> },
      { id: "sidebar-colours", label: "Sidebar Colours", icon: <Palette className="w-3.5 h-3.5" /> },
      { id: "typography", label: "Typography", icon: <Type className="w-3.5 h-3.5" /> },
      { id: "spacing", label: "Spacing", icon: <Ruler className="w-3.5 h-3.5" /> },
      { id: "radius", label: "Radius", icon: <CircleDot className="w-3.5 h-3.5" /> },
      { id: "elevation", label: "Elevation", icon: <Layers className="w-3.5 h-3.5" /> },
      { id: "motion", label: "Motion", icon: <Zap className="w-3.5 h-3.5" /> },
    ],
  },
  {
    id: "styles",
    label: "Styles",
    icon: <Type className="w-4 h-4" />,
    children: [
      { id: "colour-styles", label: "Colour Styles", icon: <Palette className="w-3.5 h-3.5" /> },
      { id: "text-styles", label: "Text Styles", icon: <Type className="w-3.5 h-3.5" /> },
      { id: "effect-styles", label: "Effect Styles", icon: <Sparkles className="w-3.5 h-3.5" /> },
      { id: "grid-styles", label: "Grid Styles", icon: <Grid3x3 className="w-3.5 h-3.5" /> },
    ],
  },
  {
    id: "components",
    label: "Components",
    icon: <ComponentIcon className="w-4 h-4" />,
    children: [
      { id: "actions", label: "Actions", icon: <SquareMousePointer className="w-3.5 h-3.5" /> },
      { id: "data-display", label: "Data Display", icon: <LayoutList className="w-3.5 h-3.5" /> },
      { id: "feedback", label: "Feedback", icon: <MessageSquare className="w-3.5 h-3.5" /> },
      { id: "forms", label: "Forms", icon: <FormInput className="w-3.5 h-3.5" /> },
      { id: "layout", label: "Layout", icon: <Layout className="w-3.5 h-3.5" /> },
      { id: "navigation", label: "Navigation", icon: <Navigation className="w-3.5 h-3.5" /> },
      { id: "overlays", label: "Overlays", icon: <Maximize2 className="w-3.5 h-3.5" /> },
    ],
  },
];

// ─────────────────��────────────────────────────────
// SidebarNavItem — mirrors Fluent UI TreeItem / NavCategory
// ──────────────────────────────────────────────────
function SidebarNavItem({
  item,
  activeSection,
  activeSubSection,
  onSelect,
  onSelectSub,
}: {
  item: NavItemDef;
  activeSection: Section;
  activeSubSection: string | null;
  onSelect: (id: Section) => void;
  onSelectSub: (section: Section, subId: string) => void;
}) {
  const isActive = activeSection === item.id;
  const [open, setOpen] = useState(isActive);

  useEffect(() => {
    if (isActive && item.children) setOpen(true);
  }, [isActive, item.children]);

  /* Leaf node — no children (mirrors Fluent TreeItem itemType="leaf") */
  if (!item.children) {
    return (
      <button
        role="treeitem"
        aria-selected={isActive}
        onClick={() => onSelect(item.id)}
        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius)] transition-all ${
          isActive
            ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]"
            : "text-[var(--sidebar-foreground)] hover:bg-[var(--foreground)]/5"
        }`}
        style={{ fontFamily: "var(--font-family-nobel)" }}
      >
        {item.icon}
        <span
          style={{
            fontSize: "var(--text-sm)",
            fontWeight: isActive ? ("var(--font-weight-bold)" as any) : ("var(--font-weight-book)" as any),
          }}
        >
          {item.label}
        </span>
      </button>
    );
  }

  /* Branch node — with children (mirrors Fluent TreeItem with expandIcon/collapseIcon) */
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger asChild>
        <button
          role="treeitem"
          aria-expanded={open}
          aria-selected={isActive}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius)] transition-all ${
            isActive && !activeSubSection
              ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]"
              : isActive
                ? "text-[var(--sidebar-foreground)]"
                : "text-[var(--sidebar-foreground)] hover:bg-[var(--foreground)]/5"
          }`}
          style={{ fontFamily: "var(--font-family-nobel)" }}
          onClick={() => {
            onSelect(item.id);
            if (!open) setOpen(true);
          }}
        >
          {item.icon}
          <span
            style={{
              fontSize: "var(--text-sm)",
              fontWeight: isActive ? ("var(--font-weight-bold)" as any) : ("var(--font-weight-book)" as any),
            }}
          >
            {item.label}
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
          className="ml-4 pl-3 border-l border-[var(--sidebar-border)]/20 mt-1 space-y-0.5"
        >
          {item.children.map((child) => {
            const isSubActive = isActive && activeSubSection === child.id;
            return (
              <button
                key={child.id}
                role="treeitem"
                aria-selected={isSubActive}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSub(item.id, child.id);
                }}
                className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius)] transition-all ${
                  isSubActive
                    ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)]"
                    : "text-[var(--sidebar-foreground)]/70 hover:text-[var(--sidebar-foreground)] hover:bg-[var(--foreground)]/5"
                }`}
                style={{ fontFamily: "var(--font-family-nobel)" }}
              >
                {child.icon}
                <span
                  style={{
                    fontSize: "var(--text-sm)",
                    fontWeight: isSubActive ? ("var(--font-weight-bold)" as any) : ("var(--font-weight-book)" as any),
                  }}
                >
                  {child.label}
                </span>
              </button>
            );
          })}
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
  const [activeSection, setActiveSection] = useState<Section>("overview");
  const [activeSubSection, setActiveSubSection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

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

  const handleNavigate = useCallback((section: string) => {
    setActiveSection(section as Section);
    setActiveSubSection(null);
    setMobileMenuOpen(false);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSubNavigate = useCallback((section: Section, subId: string) => {
    setActiveSection(section);
    setActiveSubSection(subId);
    setMobileMenuOpen(false);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case "tokens":
        return <TokensSection searchQuery={searchQuery} subFilter={activeSubSection} />;
      case "styles":
        return <StylesSection searchQuery={searchQuery} subFilter={activeSubSection} />;
      case "components":
        return <ComponentsSection searchQuery={searchQuery} subFilter={activeSubSection} />;
      default:
        return <OverviewSection onNavigate={handleNavigate} />;
    }
  };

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
          className="hidden md:flex items-center gap-1 ml-auto mr-2"
          role="tablist"
          aria-label="Main sections"
        >
          {(["overview", "tokens", "styles", "components"] as Section[]).map((section) => (
            <button
              key={section}
              role="tab"
              aria-selected={activeSection === section}
              onClick={() => handleNavigate(section)}
              className={`px-3 py-1.5 rounded-[var(--radius)] transition-all ${
                activeSection === section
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
              {section}
            </button>
          ))}
        </nav>

        {/* ToolbarDivider */}
        <div
          className="hidden md:block w-px h-6"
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

              {/* NavDrawerBody — Tree (mirrors Fluent Tree → TreeItem) */}
              <div role="tree" aria-label="Design system navigation">
                {navItems.map((item) => (
                  <SidebarNavItem
                    key={item.id}
                    item={item}
                    activeSection={activeSection}
                    activeSubSection={activeSubSection}
                    onSelect={handleNavigate}
                    onSelectSub={handleSubNavigate}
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
                  v1.0.0 — Feb 2026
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