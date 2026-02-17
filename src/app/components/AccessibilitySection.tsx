import React, { useState, useEffect } from "react";
import { ShieldCheck, Check, X, AlertTriangle, Eye, Keyboard, MessageSquare } from "lucide-react";

// ──────────────────────────────────────────────────
// Colour contrast checker
// ──────────────────────────────────────────────────

function parseRgba(str: string): { r: number; g: number; b: number; a: number } | null {
  const match = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+))?\s*\)/);
  if (!match) return null;
  return {
    r: parseFloat(match[1]),
    g: parseFloat(match[2]),
    b: parseFloat(match[3]),
    a: match[4] !== undefined ? parseFloat(match[4]) : 1,
  };
}

function relativeLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r / 255, g / 255, b / 255].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

interface ContrastPair {
  label: string;
  bgVar: string;
  fgVar: string;
}

const contrastPairs: ContrastPair[] = [
  { label: "Background / Foreground", bgVar: "--background", fgVar: "--foreground" },
  { label: "Card / Card Foreground", bgVar: "--card", fgVar: "--card-foreground" },
  { label: "Primary / Primary Foreground", bgVar: "--primary", fgVar: "--primary-foreground" },
  { label: "Secondary / Secondary Foreground", bgVar: "--secondary", fgVar: "--secondary-foreground" },
  { label: "Accent / Accent Foreground", bgVar: "--accent", fgVar: "--accent-foreground" },
  { label: "Destructive / Destructive Foreground", bgVar: "--destructive", fgVar: "--destructive-foreground" },
  { label: "Background / Muted Foreground", bgVar: "--background", fgVar: "--muted-foreground" },
  { label: "Sidebar / Sidebar Foreground", bgVar: "--sidebar", fgVar: "--sidebar-foreground" },
  { label: "Sidebar Accent / Sidebar Accent Foreground", bgVar: "--sidebar-accent", fgVar: "--sidebar-accent-foreground" },
];

function ContrastChecker() {
  const [results, setResults] = useState<
    Array<{ pair: ContrastPair; ratio: number; aaLarge: boolean; aaNormal: boolean; aaaLarge: boolean; aaaNormal: boolean }>
  >([]);

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const computed = contrastPairs.map((pair) => {
      const bgStr = style.getPropertyValue(pair.bgVar).trim();
      const fgStr = style.getPropertyValue(pair.fgVar).trim();
      const bg = parseRgba(bgStr);
      const fg = parseRgba(fgStr);

      if (!bg || !fg) {
        return { pair, ratio: 0, aaLarge: false, aaNormal: false, aaaLarge: false, aaaNormal: false };
      }

      const bgLum = relativeLuminance(bg.r, bg.g, bg.b);
      const fgLum = relativeLuminance(fg.r, fg.g, fg.b);
      const ratio = contrastRatio(bgLum, fgLum);

      return {
        pair,
        ratio,
        aaLarge: ratio >= 3,
        aaNormal: ratio >= 4.5,
        aaaLarge: ratio >= 4.5,
        aaaNormal: ratio >= 7,
      };
    });
    setResults(computed);
  }, []);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2">
        {results.map(({ pair, ratio, aaNormal, aaLarge, aaaNormal }) => (
          <div
            key={pair.label}
            className="flex flex-col sm:flex-row sm:items-center gap-3 px-5 py-4 rounded-[var(--radius-card)] border border-[var(--border)]/20"
            style={{ backgroundColor: "var(--card)" }}
          >
            {/* Colour swatch pair */}
            <div className="flex items-center gap-2 sm:w-16 shrink-0">
              <div
                className="w-6 h-6 rounded-[var(--radius)] border border-[var(--border)]/20"
                style={{ backgroundColor: `var(${pair.bgVar})` }}
              />
              <div
                className="w-6 h-6 rounded-[var(--radius)] border border-[var(--border)]/20"
                style={{ backgroundColor: `var(${pair.fgVar})` }}
              />
            </div>

            {/* Label */}
            <span
              className="flex-1"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-book)" as any,
                color: "var(--foreground)",
              }}
            >
              {pair.label}
            </span>

            {/* Ratio */}
            <span
              className="sm:w-20 shrink-0"
              style={{
                fontFamily: "monospace",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-bold)" as any,
                color: ratio >= 4.5 ? "var(--chart-2)" : ratio >= 3 ? "var(--chart-3)" : "var(--destructive)",
              }}
            >
              {ratio.toFixed(2)}:1
            </span>

            {/* WCAG badges */}
            <div className="flex items-center gap-2 sm:w-48 shrink-0">
              <span
                className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  backgroundColor: aaNormal
                    ? "color-mix(in srgb, var(--chart-2) 15%, transparent)"
                    : "color-mix(in srgb, var(--destructive) 15%, transparent)",
                  color: aaNormal ? "var(--chart-2)" : "var(--destructive)",
                }}
              >
                {aaNormal ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                AA
              </span>
              <span
                className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  backgroundColor: aaLarge
                    ? "color-mix(in srgb, var(--chart-2) 15%, transparent)"
                    : "color-mix(in srgb, var(--destructive) 15%, transparent)",
                  color: aaLarge ? "var(--chart-2)" : "var(--destructive)",
                }}
              >
                {aaLarge ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                AA Large
              </span>
              <span
                className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  backgroundColor: aaaNormal
                    ? "color-mix(in srgb, var(--chart-2) 15%, transparent)"
                    : "color-mix(in srgb, var(--destructive) 15%, transparent)",
                  color: aaaNormal ? "var(--chart-2)" : "var(--destructive)",
                }}
              >
                {aaaNormal ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                AAA
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────
// ARIA roles reference
// ──────────────────────────────────────────────────

interface AriaGuide {
  component: string;
  role: string;
  ariaAttributes: string[];
  keyboardInteraction: string;
}

const ariaGuides: AriaGuide[] = [
  {
    component: "Button",
    role: "button",
    ariaAttributes: ["aria-pressed (toggle)", "aria-disabled", "aria-label"],
    keyboardInteraction: "Enter or Space to activate",
  },
  {
    component: "Checkbox",
    role: "checkbox",
    ariaAttributes: ["aria-checked", "aria-disabled", "aria-labelledby"],
    keyboardInteraction: "Space to toggle checked state",
  },
  {
    component: "Switch",
    role: "switch",
    ariaAttributes: ["aria-checked", "aria-disabled", "aria-label"],
    keyboardInteraction: "Space to toggle on/off",
  },
  {
    component: "Tabs",
    role: "tablist / tab / tabpanel",
    ariaAttributes: ["aria-selected", "aria-controls", "aria-labelledby"],
    keyboardInteraction: "Arrow Left/Right to navigate tabs, Enter/Space to select",
  },
  {
    component: "Slider",
    role: "slider",
    ariaAttributes: ["aria-valuenow", "aria-valuemin", "aria-valuemax", "aria-label"],
    keyboardInteraction: "Arrow Left/Right to decrease/increase, Home/End for min/max",
  },
  {
    component: "Tooltip",
    role: "tooltip",
    ariaAttributes: ["aria-describedby", "role=\"tooltip\""],
    keyboardInteraction: "Focus trigger to show, Escape to dismiss",
  },
  {
    component: "Radio Group",
    role: "radiogroup / radio",
    ariaAttributes: ["aria-checked", "aria-disabled", "aria-labelledby"],
    keyboardInteraction: "Arrow Up/Down to navigate, Space to select",
  },
  {
    component: "Alert",
    role: "alert",
    ariaAttributes: ["role=\"alert\"", "aria-live=\"assertive\""],
    keyboardInteraction: "Automatically announced by screen readers",
  },
  {
    component: "Select",
    role: "listbox / option",
    ariaAttributes: ["aria-expanded", "aria-selected", "aria-activedescendant"],
    keyboardInteraction: "Arrow Up/Down to navigate, Enter to select, Escape to close",
  },
  {
    component: "Card",
    role: "article (optional)",
    ariaAttributes: ["aria-labelledby (for card title)"],
    keyboardInteraction: "Tab to focusable elements within card",
  },
  {
    component: "Progress",
    role: "progressbar",
    ariaAttributes: ["aria-valuenow", "aria-valuemin", "aria-valuemax", "aria-label"],
    keyboardInteraction: "Not interactive (read-only)",
  },
  {
    component: "Navigation Sidebar",
    role: "tree / treeitem",
    ariaAttributes: ["aria-expanded", "aria-selected", "role=\"tree\""],
    keyboardInteraction: "Arrow Up/Down to navigate, Arrow Right to expand, Arrow Left to collapse",
  },
];

// ──────────────────────────────────────────────────
// Keyboard shortcuts reference
// ──────────────────────────────────────────────────

const keyboardShortcuts = [
  { keys: ["Tab"], description: "Move focus to next interactive element" },
  { keys: ["Shift", "Tab"], description: "Move focus to previous interactive element" },
  { keys: ["Enter"], description: "Activate buttons, links, and menu items" },
  { keys: ["Space"], description: "Toggle checkboxes, switches; activate buttons" },
  { keys: ["Escape"], description: "Close modals, popovers, tooltips, and dropdowns" },
  { keys: ["\u2190", "\u2192"], description: "Navigate between tabs, radio buttons (horizontal)" },
  { keys: ["\u2191", "\u2193"], description: "Navigate tree items, menu items, radio buttons (vertical)" },
  { keys: ["Home"], description: "Jump to first item in a list or group" },
  { keys: ["End"], description: "Jump to last item in a list or group" },
];

// ──────────────────────────────────────────────────
// Accessibility Section — main export
// ──────────────────────────────────────────────────

export function AccessibilitySection({ searchQuery }: { searchQuery: string }) {
  const [activeTab, setActiveTab] = useState<"contrast" | "aria" | "keyboard">("contrast");

  const filteredAriaGuides = ariaGuides.filter(
    (g) =>
      !searchQuery ||
      g.component.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.ariaAttributes.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
      g.keyboardInteraction.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          Accessibility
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
          WCAG 2.1 compliance reference for the Lexus design system.
          Colour contrast audits, ARIA role mappings, and keyboard interaction patterns.
        </p>
      </div>

      {/* Tab filter */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "contrast" as const, label: "Colour Contrast", icon: <Eye className="w-4 h-4" /> },
          { id: "aria" as const, label: "ARIA Roles", icon: <MessageSquare className="w-4 h-4" /> },
          { id: "keyboard" as const, label: "Keyboard", icon: <Keyboard className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius)] border transition-all"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-bold)" as any,
              textTransform: "uppercase" as const,
              backgroundColor:
                activeTab === tab.id ? "var(--primary)" : "var(--card)",
              color:
                activeTab === tab.id ? "var(--primary-foreground)" : "var(--foreground)",
              borderColor:
                activeTab === tab.id
                  ? "var(--primary)"
                  : "color-mix(in srgb, var(--border) 30%, transparent)",
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Colour Contrast Audit */}
      {activeTab === "contrast" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" style={{ color: "var(--accent)" }} />
            <h3
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-h5)",
                fontWeight: "var(--font-weight-book)" as any,
                textTransform: "uppercase" as const,
                color: "var(--foreground)",
              }}
            >
              Colour Contrast Audit
            </h3>
          </div>
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            Live contrast ratios computed from the current theme CSS custom properties.
            WCAG 2.1 requires 4.5:1 for normal text (AA) and 3:1 for large text (AA Large).
          </p>

          {/* Legend */}
          <div className="flex flex-wrap gap-4">
            {[
              { label: "Passes AA (4.5:1+)", color: "var(--chart-2)" },
              { label: "Passes Large Only (3:1+)", color: "var(--chart-3)" },
              { label: "Fails (<3:1)", color: "var(--destructive)" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-weight-book)" as any,
                    color: "var(--muted-foreground)",
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <ContrastChecker />
        </div>
      )}

      {/* ARIA Roles */}
      {activeTab === "aria" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" style={{ color: "var(--accent)" }} />
            <h3
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-h5)",
                fontWeight: "var(--font-weight-book)" as any,
                textTransform: "uppercase" as const,
                color: "var(--foreground)",
              }}
            >
              ARIA Roles & Attributes
            </h3>
          </div>
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            Required ARIA roles and attributes for each component in the design system.
          </p>

          <div className="space-y-3">
            {filteredAriaGuides.map((guide) => (
              <div
                key={guide.component}
                className="rounded-[var(--radius-card)] border border-[var(--border)]/20 p-5"
                style={{ backgroundColor: "var(--card)" }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="sm:w-40 shrink-0">
                    <h4
                      style={{
                        fontFamily: "var(--font-family-nobel)",
                        fontSize: "var(--text-body)",
                        fontWeight: "var(--font-weight-bold)" as any,
                        color: "var(--foreground)",
                      }}
                    >
                      {guide.component}
                    </h4>
                    <code
                      className="inline-block mt-1 px-2 py-0.5 rounded-[var(--radius)]"
                      style={{
                        fontFamily: "monospace",
                        fontSize: "var(--text-xs)",
                        background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                        color: "var(--accent)",
                      }}
                    >
                      role="{guide.role}"
                    </code>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-family-nobel)",
                          fontSize: "var(--text-label)",
                          fontWeight: "var(--font-weight-bold)" as any,
                          textTransform: "uppercase" as const,
                          color: "var(--muted-foreground)",
                        }}
                      >
                        ARIA Attributes
                      </span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {guide.ariaAttributes.map((attr) => (
                          <code
                            key={attr}
                            className="px-2 py-0.5 rounded-[var(--radius)]"
                            style={{
                              fontFamily: "monospace",
                              fontSize: "var(--text-xs)",
                              background: "color-mix(in srgb, var(--foreground) 5%, transparent)",
                              color: "var(--foreground)",
                            }}
                          >
                            {attr}
                          </code>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-family-nobel)",
                          fontSize: "var(--text-label)",
                          fontWeight: "var(--font-weight-bold)" as any,
                          textTransform: "uppercase" as const,
                          color: "var(--muted-foreground)",
                        }}
                      >
                        Keyboard
                      </span>
                      <p
                        className="mt-0.5"
                        style={{
                          fontFamily: "var(--font-family-nobel)",
                          fontSize: "var(--text-sm)",
                          fontWeight: "var(--font-weight-book)" as any,
                          color: "var(--foreground)",
                        }}
                      >
                        {guide.keyboardInteraction}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredAriaGuides.length === 0 && (
            <div className="text-center py-16">
              <p
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-body)",
                  color: "var(--muted-foreground)",
                }}
              >
                No ARIA guides match your search.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Keyboard interactions */}
      {activeTab === "keyboard" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5" style={{ color: "var(--accent)" }} />
            <h3
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-h5)",
                fontWeight: "var(--font-weight-book)" as any,
                textTransform: "uppercase" as const,
                color: "var(--foreground)",
              }}
            >
              Keyboard Interaction Reference
            </h3>
          </div>
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            Standard keyboard interactions expected across all components in the design system.
          </p>

          <div
            className="rounded-[var(--radius-card)] border border-[var(--border)]/20 overflow-hidden"
            style={{ backgroundColor: "var(--card)" }}
          >
            {keyboardShortcuts.map((shortcut, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 px-5 py-3 border-b border-[var(--border)]/10 last:border-b-0"
              >
                <div className="flex items-center gap-1.5 sm:w-40 shrink-0">
                  {shortcut.keys.map((key, ki) => (
                    <React.Fragment key={ki}>
                      {ki > 0 && (
                        <span
                          style={{
                            fontFamily: "var(--font-family-nobel)",
                            fontSize: "var(--text-xs)",
                            color: "var(--muted-foreground)",
                          }}
                        >
                          +
                        </span>
                      )}
                      <kbd
                        className="px-2 py-1 rounded-[var(--radius)] border"
                        style={{
                          fontFamily: "var(--font-family-nobel)",
                          fontSize: "var(--text-label)",
                          fontWeight: "var(--font-weight-bold)" as any,
                          backgroundColor: "color-mix(in srgb, var(--foreground) 5%, transparent)",
                          borderColor: "color-mix(in srgb, var(--border) 20%, transparent)",
                          color: "var(--foreground)",
                        }}
                      >
                        {key}
                      </kbd>
                    </React.Fragment>
                  ))}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-book)" as any,
                    color: "var(--foreground)",
                  }}
                >
                  {shortcut.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
