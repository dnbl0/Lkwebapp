import React, { useState } from "react";
import { FlaskConical, Sparkles, AlertTriangle, Lightbulb, ChevronRight } from "lucide-react";

// ──────────────────────────────────────────────────
// Experimental component / token data
// ──────────────────────────────────────────────────

interface LabItem {
  name: string;
  type: "component" | "token" | "pattern";
  description: string;
  status: "exploring" | "prototype" | "review";
  notes: string;
}

const labItems: LabItem[] = [
  {
    name: "Breadcrumb",
    type: "component",
    description: "Hierarchical navigation path indicator for multi-level page structures",
    status: "prototype",
    notes: "Radix Breadcrumb primitive available. Needs styling pass with Nobel typography and separator icon selection.",
  },
  {
    name: "Dialog / Modal",
    type: "component",
    description: "Overlay dialogue for confirmations, forms, and focused tasks",
    status: "prototype",
    notes: "Radix Dialog wired up. Awaiting border-radius-modal token integration and animation with --duration-normal.",
  },
  {
    name: "Dropdown Menu",
    type: "component",
    description: "Contextual action menu triggered by a button press",
    status: "exploring",
    notes: "Radix DropdownMenu available. Evaluating whether to use shared popover surface or unique styling.",
  },
  {
    name: "Sheet (Side Panel)",
    type: "component",
    description: "Slide-in panel from edge of viewport for secondary content and forms",
    status: "exploring",
    notes: "Using Vaul drawer primitive. Needs dark-mode overlay treatment and motion token integration.",
  },
  {
    name: "Command Palette",
    type: "component",
    description: "Keyboard-first search and command interface (Cmd+K pattern)",
    status: "exploring",
    notes: "cmdk package installed. Exploring full-text search across sitemap nodes and token data.",
  },
  {
    name: "Skeleton Loader",
    type: "component",
    description: "Placeholder pulse animation for content loading states",
    status: "prototype",
    notes: "Basic pulse animation working. Need to tokenise the background shimmer colour and animation timing.",
  },
  {
    name: "Elevation / MD",
    type: "token",
    description: "Medium elevation shadow token for floating elements like dropdowns and popovers",
    status: "review",
    notes: "Proposed value: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
  },
  {
    name: "Elevation / LG",
    type: "token",
    description: "Large elevation shadow for modals, drawers, and command palettes",
    status: "review",
    notes: "Proposed value: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
  },
  {
    name: "Dark Mode Gradient Surface",
    type: "pattern",
    description: "Subtle gradient surface pattern for dark mode cards to add depth without shadows",
    status: "exploring",
    notes: "Exploring linear-gradient(to bottom, var(--card), color-mix(in srgb, var(--card) 90%, var(--background))) as an alternative to elevation in dark mode.",
  },
  {
    name: "Focus Visible Ring Style",
    type: "pattern",
    description: "Standardised :focus-visible ring style using offset and ring colour tokens",
    status: "review",
    notes: "Pattern: outline: 2px solid var(--ring); outline-offset: 2px; Needs to be documented as utility class.",
  },
];

const statusConfig = {
  exploring: {
    label: "Exploring",
    color: "var(--chart-3)",
    bg: "color-mix(in srgb, var(--chart-3) 12%, transparent)",
  },
  prototype: {
    label: "Prototype",
    color: "var(--chart-1)",
    bg: "color-mix(in srgb, var(--chart-1) 12%, transparent)",
  },
  review: {
    label: "In Review",
    color: "var(--chart-2)",
    bg: "color-mix(in srgb, var(--chart-2) 12%, transparent)",
  },
};

const typeConfig = {
  component: { label: "Component", icon: "C" },
  token: { label: "Token", icon: "T" },
  pattern: { label: "Pattern", icon: "P" },
};

// ──────────────────────────────────────────────────
// Labs Section — main export
// ──────────────────────────────────────────────────

export function LabsSection({ searchQuery }: { searchQuery: string }) {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const types = ["all", "component", "token", "pattern"];

  const filtered = labItems.filter((item) => {
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.notes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const countByStatus = {
    exploring: labItems.filter((i) => i.status === "exploring").length,
    prototype: labItems.filter((i) => i.status === "prototype").length,
    review: labItems.filter((i) => i.status === "review").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-h4)",
            fontWeight: "var(--font-weight-book)" as any,
            textTransform: "uppercase" as const,
            color: "var(--foreground)",
          }}
        >
          Labs
        </h2>
        <p
          className="mt-1"
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-body)",
            fontWeight: "var(--font-weight-book)" as any,
            color: "var(--muted-foreground)",
          }}
        >
          Experimental components, tokens, and patterns under active exploration.
          Items here may change significantly or be removed before graduation to the main system.
        </p>
      </div>

      {/* Warning banner */}
      <div
        className="flex items-start gap-3 p-4 rounded-[var(--radius-card)] border"
        style={{
          backgroundColor: "color-mix(in srgb, var(--chart-3) 8%, transparent)",
          borderColor: "color-mix(in srgb, var(--chart-3) 30%, transparent)",
        }}
      >
        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--chart-3)" }} />
        <div>
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-bold)" as any,
              color: "var(--chart-3)",
            }}
          >
            Experimental
          </p>
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--foreground)",
              marginTop: "2px",
            }}
          >
            These items are not yet part of the production design system. APIs, naming, and visual
            design may change without notice.
          </p>
        </div>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-3 gap-3">
        {(["exploring", "prototype", "review"] as const).map((status) => {
          const config = statusConfig[status];
          return (
            <div
              key={status}
              className="p-4 rounded-[var(--radius-card)] border border-[var(--border)]/20"
              style={{ backgroundColor: "var(--card)" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: config.color }} />
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-label)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    textTransform: "uppercase" as const,
                    color: "var(--muted-foreground)",
                  }}
                >
                  {config.label}
                </span>
              </div>
              <span
                className="block mt-2"
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-h4)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  color: config.color,
                }}
              >
                {countByStatus[status]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Type filter */}
      <div className="flex flex-wrap items-center gap-2">
        <FlaskConical className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className="px-3 py-1.5 rounded-[var(--radius)] border transition-all"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-bold)" as any,
              textTransform: "uppercase" as const,
              backgroundColor:
                typeFilter === t ? "var(--primary)" : "var(--card)",
              color:
                typeFilter === t ? "var(--primary-foreground)" : "var(--foreground)",
              borderColor:
                typeFilter === t
                  ? "var(--primary)"
                  : "color-mix(in srgb, var(--border) 30%, transparent)",
            }}
          >
            {t === "all" ? "All" : typeConfig[t as keyof typeof typeConfig].label + "s"}
          </button>
        ))}
      </div>

      {/* Lab items */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const sConfig = statusConfig[item.status];
          const tConfig = typeConfig[item.type];
          const isExpanded = expandedItem === item.name;

          return (
            <div
              key={item.name}
              className="rounded-[var(--radius-card)] border border-[var(--border)]/20 overflow-hidden"
              style={{ backgroundColor: "var(--card)" }}
            >
              <button
                onClick={() => setExpandedItem(isExpanded ? null : item.name)}
                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-[var(--foreground)]/[0.02] transition-colors text-left"
              >
                {/* Type icon */}
                <div
                  className="w-8 h-8 rounded-[var(--radius)] flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      color: "var(--accent)",
                    }}
                  >
                    {tConfig.icon}
                  </span>
                </div>

                {/* Name */}
                <span
                  className="flex-1"
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-body)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    color: "var(--foreground)",
                  }}
                >
                  {item.name}
                </span>

                {/* Status badge */}
                <span
                  className="px-2 py-0.5 rounded-full"
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    textTransform: "uppercase" as const,
                    backgroundColor: sConfig.bg,
                    color: sConfig.color,
                  }}
                >
                  {sConfig.label}
                </span>

                {/* Type badge */}
                <span
                  className="hidden sm:inline px-2 py-0.5 rounded-full"
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    textTransform: "uppercase" as const,
                    background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  {tConfig.label}
                </span>

                <ChevronRight
                  className="w-4 h-4 shrink-0 transition-transform"
                  style={{
                    color: "var(--muted-foreground)",
                    transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
                  }}
                />
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 pt-0 space-y-3 border-t border-[var(--border)]/10">
                  <p
                    className="pt-4"
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-book)" as any,
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {item.description}
                  </p>
                  <div
                    className="flex items-start gap-3 p-3 rounded-[var(--radius)]"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--foreground) 3%, transparent)",
                    }}
                  >
                    <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                    <p
                      style={{
                        fontFamily: "var(--font-family-nobel)",
                        fontSize: "var(--text-sm)",
                        fontWeight: "var(--font-weight-book)" as any,
                        color: "var(--foreground)",
                      }}
                    >
                      {item.notes}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-body)",
              color: "var(--muted-foreground)",
            }}
          >
            No lab items match your search or filter.
          </p>
        </div>
      )}
    </div>
  );
}