import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { Command as CommandPrimitive } from "cmdk";
import {
  Search,
  X,
  Palette,
  Type,
  Layers,
  Zap,
  Ruler,
  CircleDot,
  Grid3x3,
  Sparkles,
  Home,
  Component as ComponentIcon,
  SquareMousePointer,
  LayoutList,
  MessageSquare,
  FormInput,
  Layout as LayoutIcon,
  Navigation,
  Maximize2,
  ShieldCheck,
  FlaskConical,
  ArrowRight,
  CornerDownLeft,
  Hash,
  FileText,
} from "lucide-react";

import { sitemap, flattenSitemap } from "../sitemap";
import {
  allTokenGroups,
  colourStyles,
  textStyles,
  effectStyles,
  gridStyles,
  componentRegistry,
} from "./design-tokens";

// ──────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────

interface SearchResult {
  id: string;
  label: string;
  description: string;
  group: "Pages" | "Tokens" | "Styles" | "Components";
  path: string;
  iconName?: string;
  cssVar?: string;
  keywords: string; // cmdk searches this
}

// ──────────────────────────────────────────────────
// Icon resolver — maps icon strings to JSX
// ──────────────────────────────────────────────────

const iconLookup: Record<string, React.ReactNode> = {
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
  Layout: <LayoutIcon className="w-4 h-4" />,
  Navigation: <Navigation className="w-4 h-4" />,
  Maximize2: <Maximize2 className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Flask: <FlaskConical className="w-4 h-4" />,
};

function resolveIcon(name?: string): React.ReactNode {
  if (!name) return null;
  return iconLookup[name] ?? null;
}

// ──────────────────────────────────────────────────
// Group icon helpers
// ──────────────────────────────────────────────────

const groupIcons: Record<string, React.ReactNode> = {
  Pages: <ArrowRight className="w-3.5 h-3.5" />,
  Tokens: <Hash className="w-3.5 h-3.5" />,
  Styles: <FileText className="w-3.5 h-3.5" />,
  Components: <ComponentIcon className="w-3.5 h-3.5" />,
};

// ──────────────────────────────────────────────────
// Token group → sidebar slug mapping
// ──────────────────────────────────────────────────

const tokenGroupSlugMap: Record<string, string> = {
  Colour: "colour",
  "Sidebar Colours": "sidebar-colours",
  Typography: "typography",
  Spacing: "spacing",
  Radius: "radius",
  Elevation: "elevation",
  Motion: "motion",
};

const styleTypeSlugMap: Record<string, string> = {
  colour: "colour-styles",
  text: "text-styles",
  effect: "effect-styles",
  grid: "grid-styles",
};

// ──────────────────────────────────────────────────
// Build the full search index (memoised)
// ──────────────────────────────────────────────────

function buildSearchIndex(): SearchResult[] {
  const results: SearchResult[] = [];

  // ── Pages from sitemap (max depth 3) ──
  const flatNodes = flattenSitemap(sitemap);
  flatNodes.forEach((node) => {
    const depth = node.path.split("/").length;
    if (depth > 3) return; // Skip variants/states/usage leaf tabs

    results.push({
      id: `page:${node.path}`,
      label: node.label,
      description: node.description || node.path.replace(/\//g, " › "),
      group: "Pages",
      path: node.path,
      iconName: node.icon,
      keywords: [
        node.label,
        node.description || "",
        node.path,
        ...(node.tags || []),
      ]
        .join(" ")
        .toLowerCase(),
    });
  });

  // ── Tokens ──
  allTokenGroups.forEach((group) => {
    const slug = tokenGroupSlugMap[group.name] || group.name.toLowerCase();
    group.tokens.forEach((token) => {
      results.push({
        id: `token:${token.cssVar}`,
        label: token.name,
        description: `var(${token.cssVar})  ·  ${token.value}`,
        group: "Tokens",
        path: `tokens/${slug}`,
        cssVar: token.cssVar,
        keywords: [
          token.name,
          token.cssVar,
          token.value,
          group.name,
          token.category,
        ]
          .join(" ")
          .toLowerCase(),
      });
    });
  });

  // ── Styles ──
  const allStyles = [
    ...colourStyles,
    ...textStyles,
    ...effectStyles,
    ...gridStyles,
  ];
  allStyles.forEach((style) => {
    results.push({
      id: `style:${style.name}`,
      label: style.name,
      description: style.description,
      group: "Styles",
      path: `styles/${styleTypeSlugMap[style.type] || style.type}`,
      keywords: [
        style.name,
        style.description,
        style.type,
        ...style.cssVars,
      ]
        .join(" ")
        .toLowerCase(),
    });
  });

  // ── Components ──
  componentRegistry.forEach((comp) => {
    const catSlug = comp.category.toLowerCase().replace(/\s+/g, "-");
    const compSlug = comp.name.toLowerCase().replace(/\s+/g, "-");
    results.push({
      id: `comp:${comp.name}`,
      label: comp.name,
      description: `${comp.category}  ·  ${comp.description}`,
      group: "Components",
      path: `components/${catSlug}/${compSlug}`,
      keywords: [
        comp.name,
        comp.category,
        comp.description,
        ...comp.variants,
        ...comp.properties.map((p) => p.name),
      ]
        .join(" ")
        .toLowerCase(),
    });
  });

  return results;
}

// ──────────────────────────────────────────────────
// Quick-access links shown when search field is empty
// ──────────────────────────────────────────────────

const quickLinks = [
  { label: "Overview", path: "overview", icon: "Home" },
  { label: "Colours", path: "tokens/colour", icon: "Palette" },
  { label: "Typography", path: "tokens/typography", icon: "Type" },
  { label: "Components", path: "components", icon: "Component" },
  { label: "Spacing", path: "tokens/spacing", icon: "Ruler" },
  { label: "Accessibility", path: "accessibility", icon: "ShieldCheck" },
];

// ──────────────────────────────────────────────────
// Styled group heading component
// ──────────────────────────────────────────────────

function GroupHeading({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div
      className="flex items-center gap-1.5"
      style={{
        fontFamily: "var(--font-family-nobel)",
        fontSize: "var(--text-label)",
        fontWeight: "var(--font-weight-bold)" as any,
        textTransform: "uppercase" as const,
        letterSpacing: "0.04em",
        color: "var(--muted-foreground)",
      }}
    >
      {icon && (
        <span className="opacity-60" style={{ color: "var(--muted-foreground)" }}>
          {icon}
        </span>
      )}
      {children}
    </div>
  );
}

// ──────────────────────────────────────────────────
// Max results per group in the dropdown
// ──────────────────────────────────────────────────

const MAX_PER_GROUP = 6;

// ──────────────────────────────────────────────────
// GlobalSearch — main export
// ──────────────────────────────────────────────────

export function GlobalSearch({
  searchQuery,
  onSearchChange,
  onNavigate,
}: {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNavigate: (path: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [recentPaths, setRecentPaths] = useState<string[]>([]);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  // ── Cmd+K / Ctrl+K global shortcut ──
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        e.stopPropagation();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // ── Click-outside-to-close ──
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // ── Handlers ──
  const handleInputChange = useCallback(
    (value: string) => {
      onSearchChange(value);
      if (!open) setOpen(true);
    },
    [onSearchChange, open]
  );

  const handleSelect = useCallback(
    (path: string) => {
      // Track recent navigation
      setRecentPaths((prev) => {
        const filtered = prev.filter((p) => p !== path);
        return [path, ...filtered].slice(0, 5);
      });
      onNavigate(path);
      setOpen(false);
      onSearchChange("");
      inputRef.current?.blur();
    },
    [onNavigate, onSearchChange]
  );

  const handleClear = useCallback(() => {
    onSearchChange("");
    setOpen(false);
    inputRef.current?.blur();
  }, [onSearchChange]);

  // ── Resolve recent items for display ──
  const recentItems = useMemo(() => {
    return recentPaths
      .map((path) => searchIndex.find((r) => r.path === path))
      .filter(Boolean) as SearchResult[];
  }, [recentPaths, searchIndex]);

  // ── Group items for rendering (cmdk handles filtering via shouldFilter) ──
  const groupedItems = useMemo(() => {
    const groups: Record<string, SearchResult[]> = {
      Pages: [],
      Tokens: [],
      Styles: [],
      Components: [],
    };
    searchIndex.forEach((item) => {
      groups[item.group].push(item);
    });
    return groups;
  }, [searchIndex]);

  const hasQuery = searchQuery.trim().length > 0;

  return (
    <div ref={containerRef} className="flex-1 max-w-md relative">
      <CommandPrimitive
        shouldFilter={true}
        filter={(value, search) => {
          // Custom filter: match against the keywords string
          if (!search) return 1;
          const target = value.toLowerCase();
          const terms = search.toLowerCase().split(/\s+/);
          const allMatch = terms.every((term) => target.includes(term));
          return allMatch ? 1 : 0;
        }}
        loop
      >
        {/* ── Search Input ── */}
        <div className="relative">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
            style={{ color: "var(--muted-foreground)" }}
          />
          <CommandPrimitive.Input
            ref={inputRef}
            value={searchQuery}
            onValueChange={handleInputChange}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setOpen(false);
                inputRef.current?.blur();
              }
            }}
            placeholder="Search tokens, styles, components..."
            className="w-full pl-9 h-8 rounded-[var(--radius)] border border-[var(--border)]/20 focus:border-[var(--accent)] focus:outline-none transition-colors"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              color: "var(--foreground)",
              backgroundColor: "var(--background)",
              paddingRight: searchQuery ? "2rem" : "3.5rem",
            }}
            aria-label="Search design system — press Cmd+K"
          />

          {/* Keyboard hint — shown when empty */}
          {!searchQuery && (
            <div
              className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5 pointer-events-none"
              aria-hidden="true"
            >
              <kbd
                className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-[var(--radius)] border"
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  backgroundColor:
                    "color-mix(in srgb, var(--foreground) 5%, transparent)",
                  borderColor:
                    "color-mix(in srgb, var(--border) 20%, transparent)",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.2,
                }}
              >
                ⌘K
              </kbd>
            </div>
          )}

          {/* Clear button */}
          {searchQuery && (
            <button
              onClick={handleClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 rounded-sm hover:bg-[var(--foreground)]/10 transition-colors"
              aria-label="Clear search"
            >
              <X
                className="w-3.5 h-3.5"
                style={{ color: "var(--muted-foreground)" }}
              />
            </button>
          )}
        </div>

        {/* ── Dropdown Results Panel ── */}
        {open && (
          <div
            className="absolute top-full left-0 right-0 z-50 mt-1.5 rounded-[var(--radius-card)] border overflow-hidden"
            style={{
              backgroundColor: "var(--popover)",
              borderColor: "color-mix(in srgb, var(--border) 25%, transparent)",
              boxShadow:
                "0 10px 25px -5px rgba(0,0,0,0.15), 0 4px 6px -4px rgba(0,0,0,0.1)",
            }}
          >
            <CommandPrimitive.List
              className="max-h-[min(400px,60vh)] overflow-y-auto overflow-x-hidden scroll-py-1"
              style={{ scrollbarWidth: "thin" }}
            >
              {/* ── Empty state ── */}
              <CommandPrimitive.Empty className="py-8 px-4 text-center">
                <p
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-sm)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  No results for &ldquo;{searchQuery}&rdquo;
                </p>
                <p
                  className="mt-1"
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    color: "var(--muted-foreground)",
                    opacity: 0.7,
                  }}
                >
                  Try a different search term or browse the sidebar
                </p>
              </CommandPrimitive.Empty>

              {/* ── Quick Links (shown when search is empty) ── */}
              {!hasQuery && (
                <>
                  {/* Recent searches */}
                  {recentItems.length > 0 && (
                    <CommandPrimitive.Group
                      heading={<GroupHeading>Recent</GroupHeading>}
                      className="p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                    >
                      {recentItems.map((item) => (
                        <CommandPrimitive.Item
                          key={`recent:${item.id}`}
                          value={item.keywords}
                          onSelect={() => handleSelect(item.path)}
                          className="flex items-center gap-3 px-3 py-2 mx-1 rounded-[var(--radius)] cursor-pointer data-[selected=true]:bg-[var(--accent)] data-[selected=true]:text-[var(--accent-foreground)] transition-colors"
                        >
                          <span
                            className="w-5 h-5 shrink-0 flex items-center justify-center rounded-[var(--radius)] opacity-60"
                            style={{
                              color: "var(--muted-foreground)",
                            }}
                          >
                            {resolveIcon(item.iconName) ||
                              groupIcons[item.group]}
                          </span>
                          <span
                            className="flex-1 truncate"
                            style={{
                              fontFamily: "var(--font-family-nobel)",
                              fontSize: "var(--text-sm)",
                            }}
                          >
                            {item.label}
                          </span>
                          <span
                            className="text-[var(--muted-foreground)] opacity-60"
                            style={{
                              fontFamily: "var(--font-family-nobel)",
                              fontSize: "var(--text-xs)",
                            }}
                          >
                            {item.group}
                          </span>
                        </CommandPrimitive.Item>
                      ))}
                    </CommandPrimitive.Group>
                  )}

                  {/* Quick links */}
                  <CommandPrimitive.Group
                    heading={<GroupHeading>Quick Links</GroupHeading>}
                    className="p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {quickLinks.map((link) => (
                      <CommandPrimitive.Item
                        key={`quick:${link.path}`}
                        value={`${link.label} ${link.path} quick`}
                        onSelect={() => handleSelect(link.path)}
                        className="flex items-center gap-3 px-3 py-2 mx-1 rounded-[var(--radius)] cursor-pointer data-[selected=true]:bg-[var(--accent)] data-[selected=true]:text-[var(--accent-foreground)] transition-colors"
                      >
                        <span
                          className="w-5 h-5 shrink-0 flex items-center justify-center opacity-60"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {resolveIcon(link.icon)}
                        </span>
                        <span
                          className="flex-1"
                          style={{
                            fontFamily: "var(--font-family-nobel)",
                            fontSize: "var(--text-sm)",
                          }}
                        >
                          {link.label}
                        </span>
                        <CornerDownLeft
                          className="w-3 h-3 opacity-30"
                          style={{ color: "var(--muted-foreground)" }}
                        />
                      </CommandPrimitive.Item>
                    ))}
                  </CommandPrimitive.Group>

                  {/* Keyboard hints */}
                  <div
                    className="flex items-center gap-4 px-3 py-2 border-t"
                    style={{
                      borderColor:
                        "color-mix(in srgb, var(--border) 15%, transparent)",
                    }}
                  >
                    {[
                      { keys: "↑↓", desc: "Navigate" },
                      { keys: "↵", desc: "Open" },
                      { keys: "Esc", desc: "Close" },
                    ].map((hint) => (
                      <div
                        key={hint.keys}
                        className="flex items-center gap-1.5"
                      >
                        <kbd
                          className="px-1.5 py-0.5 rounded-[var(--radius)] border"
                          style={{
                            fontFamily: "var(--font-family-nobel)",
                            fontSize: "10px",
                            fontWeight: "var(--font-weight-bold)" as any,
                            backgroundColor:
                              "color-mix(in srgb, var(--foreground) 5%, transparent)",
                            borderColor:
                              "color-mix(in srgb, var(--border) 15%, transparent)",
                            color: "var(--muted-foreground)",
                            lineHeight: 1.2,
                          }}
                        >
                          {hint.keys}
                        </kbd>
                        <span
                          style={{
                            fontFamily: "var(--font-family-nobel)",
                            fontSize: "10px",
                            color: "var(--muted-foreground)",
                            opacity: 0.7,
                          }}
                        >
                          {hint.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* ── Search Results (shown when query is non-empty) ── */}
              {hasQuery && (
                <>
                  {(["Pages", "Tokens", "Styles", "Components"] as const).map(
                    (groupName) => {
                      const items = groupedItems[groupName];
                      if (!items || items.length === 0) return null;
                      return (
                        <CommandPrimitive.Group
                          key={groupName}
                          heading={<GroupHeading icon={groupIcons[groupName]}>{groupName}</GroupHeading>}
                          className="p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                        >
                          {items.slice(0, MAX_PER_GROUP).map((item) => (
                            <CommandPrimitive.Item
                              key={item.id}
                              value={item.keywords}
                              onSelect={() => handleSelect(item.path)}
                              className="flex items-center gap-3 px-3 py-2 mx-1 rounded-[var(--radius)] cursor-pointer data-[selected=true]:bg-[var(--accent)] data-[selected=true]:text-[var(--accent-foreground)] group/item transition-colors"
                            >
                              {/* Icon */}
                              <span
                                className="w-5 h-5 shrink-0 flex items-center justify-center rounded-[var(--radius)] opacity-60 group-data-[selected=true]/item:opacity-100"
                                style={{
                                  color: "var(--muted-foreground)",
                                }}
                              >
                                {item.iconName
                                  ? resolveIcon(item.iconName)
                                  : groupIcons[item.group]}
                              </span>

                              {/* Label + description */}
                              <div className="flex-1 min-w-0">
                                <span
                                  className="block truncate"
                                  style={{
                                    fontFamily: "var(--font-family-nobel)",
                                    fontSize: "var(--text-sm)",
                                    fontWeight:
                                      "var(--font-weight-book)" as any,
                                  }}
                                >
                                  {item.label}
                                </span>
                                <span
                                  className="block truncate opacity-60 group-data-[selected=true]/item:opacity-80"
                                  style={{
                                    fontFamily:
                                      item.cssVar
                                        ? "monospace"
                                        : "var(--font-family-nobel)",
                                    fontSize: item.cssVar ? "11px" : "var(--text-xs)",
                                    color: "var(--muted-foreground)",
                                  }}
                                >
                                  {item.description}
                                </span>
                              </div>

                              {/* Token swatch (colour tokens only) */}
                              {item.cssVar &&
                                item.group === "Tokens" &&
                                item.keywords.includes("colour") && (
                                  <div
                                    className="w-4 h-4 rounded-[2px] shrink-0 border"
                                    style={{
                                      backgroundColor: `var(${item.cssVar})`,
                                      borderColor:
                                        "color-mix(in srgb, var(--border) 20%, transparent)",
                                    }}
                                  />
                                )}

                              {/* Enter key hint */}
                              <CornerDownLeft
                                className="w-3 h-3 opacity-0 group-data-[selected=true]/item:opacity-50 shrink-0 transition-opacity"
                                style={{ color: "var(--accent-foreground)" }}
                              />
                            </CommandPrimitive.Item>
                          ))}
                        </CommandPrimitive.Group>
                      );
                    }
                  )}

                  {/* Keyboard hints footer */}
                  <div
                    className="flex items-center gap-4 px-3 py-2 border-t"
                    style={{
                      borderColor:
                        "color-mix(in srgb, var(--border) 15%, transparent)",
                    }}
                  >
                    {[
                      { keys: "↑↓", desc: "Navigate" },
                      { keys: "↵", desc: "Open" },
                      { keys: "Esc", desc: "Close" },
                    ].map((hint) => (
                      <div
                        key={hint.keys}
                        className="flex items-center gap-1.5"
                      >
                        <kbd
                          className="px-1.5 py-0.5 rounded-[var(--radius)] border"
                          style={{
                            fontFamily: "var(--font-family-nobel)",
                            fontSize: "10px",
                            fontWeight: "var(--font-weight-bold)" as any,
                            backgroundColor:
                              "color-mix(in srgb, var(--foreground) 5%, transparent)",
                            borderColor:
                              "color-mix(in srgb, var(--border) 15%, transparent)",
                            color: "var(--muted-foreground)",
                            lineHeight: 1.2,
                          }}
                        >
                          {hint.keys}
                        </kbd>
                        <span
                          style={{
                            fontFamily: "var(--font-family-nobel)",
                            fontSize: "10px",
                            color: "var(--muted-foreground)",
                            opacity: 0.7,
                          }}
                        >
                          {hint.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CommandPrimitive.List>
          </div>
        )}
      </CommandPrimitive>
    </div>
  );
}