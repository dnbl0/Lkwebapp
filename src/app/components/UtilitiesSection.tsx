import React from "react";
import { Clipboard, Check, Zap } from "lucide-react";
import { toast } from "sonner";
import { useState, useCallback } from "react";

// ──────────────────────────────────────────────────
// Copy button
// ──────────────────────────────────────────────────

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-[var(--radius)] border border-transparent hover:border-[var(--border)]/30 hover:bg-[var(--foreground)]/5 transition-all"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
      ) : (
        <Clipboard className="w-3.5 h-3.5" style={{ color: "var(--muted-foreground)" }} />
      )}
    </button>
  );
}

// ──────────────────────────────────────────────────
// Utility data
// ──────────────────────────────────────────────────

interface UtilityItem {
  name: string;
  description: string;
  cssSnippet: string;
  category: string;
}

const utilities: UtilityItem[] = [
  {
    name: "Visually Hidden",
    description: "Hide content visually while keeping it accessible to screen readers",
    cssSnippet: `.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}`,
    category: "Accessibility",
  },
  {
    name: "Focus Ring",
    description: "Standard focus ring using the design system ring colour token",
    cssSnippet: `.focus-ring {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
  border-radius: var(--radius);
}`,
    category: "Interaction",
  },
  {
    name: "Truncate Text",
    description: "Truncate overflowing text with an ellipsis",
    cssSnippet: `.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}`,
    category: "Typography",
  },
  {
    name: "Line Clamp (2 lines)",
    description: "Limit text to a specific number of visible lines",
    cssSnippet: `.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}`,
    category: "Typography",
  },
  {
    name: "Smooth Scroll",
    description: "Enable smooth scrolling on a container or the entire document",
    cssSnippet: `.smooth-scroll {
  scroll-behavior: smooth;
}`,
    category: "Layout",
  },
  {
    name: "Glass Effect",
    description: "Frosted glass backdrop using the design system surface colours",
    cssSnippet: `.glass {
  background: color-mix(in srgb, var(--card) 80%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid color-mix(in srgb, var(--border) 15%, transparent);
}`,
    category: "Effects",
  },
  {
    name: "Card Elevation",
    description: "Apply the standard card elevation shadow from the token system",
    cssSnippet: `.elevated {
  box-shadow: var(--elevation-sm);
  border-radius: var(--radius-card);
}`,
    category: "Effects",
  },
  {
    name: "Nobel Uppercase Label",
    description: "Standard uppercase label styling using Nobel Bold at the label size token",
    cssSnippet: `.label-uppercase {
  font-family: var(--font-family-nobel);
  font-size: var(--text-label);
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}`,
    category: "Typography",
  },
  {
    name: "Transition Default",
    description: "Standard transition using the design system duration and easing tokens",
    cssSnippet: `.transition-default {
  transition-property: color, background-color, border-color, opacity, box-shadow, transform;
  transition-duration: var(--duration-normal);
  transition-timing-function: var(--easing-default);
}`,
    category: "Motion",
  },
  {
    name: "Transition Fast",
    description: "Fast micro-interaction transition for hover states and toggles",
    cssSnippet: `.transition-fast {
  transition-property: color, background-color, border-color, opacity;
  transition-duration: var(--duration-fast);
  transition-timing-function: var(--easing-out);
}`,
    category: "Motion",
  },
  {
    name: "Container Max Width",
    description: "Centered container with max-width constraint for content areas",
    cssSnippet: `.container-content {
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-6);
  padding-right: var(--spacing-6);
}`,
    category: "Layout",
  },
  {
    name: "Aspect Ratio 16:9",
    description: "Maintain a 16:9 aspect ratio for media containers",
    cssSnippet: `.aspect-16-9 {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius-card);
}`,
    category: "Layout",
  },
];

const categories = Array.from(new Set(utilities.map((u) => u.category))).sort();

// ──────────────────────────────────────────────────
// Utilities Section — main export
// ──────────────────────────────────────────────────

export function UtilitiesSection({ searchQuery }: { searchQuery: string }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = utilities.filter((u) => {
    const matchesSearch =
      !searchQuery ||
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.cssSnippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || u.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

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
          Utilities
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
          {utilities.length} helper classes and mixins built on design system tokens.
          Copy any snippet directly into your stylesheets.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap items-center gap-2">
        <Zap className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
        {["all", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-3 py-1.5 rounded-[var(--radius)] border transition-all"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-bold)" as any,
              textTransform: "uppercase" as const,
              backgroundColor:
                activeCategory === cat ? "var(--primary)" : "var(--card)",
              color:
                activeCategory === cat ? "var(--primary-foreground)" : "var(--foreground)",
              borderColor:
                activeCategory === cat
                  ? "var(--primary)"
                  : "color-mix(in srgb, var(--border) 30%, transparent)",
            }}
          >
            {cat === "all" ? "All" : cat}
          </button>
        ))}
      </div>

      {/* Utility cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((util) => (
          <div
            key={util.name}
            className="rounded-[var(--radius-card)] border border-[var(--border)]/20 overflow-hidden"
            style={{ backgroundColor: "var(--card)" }}
          >
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-body)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      color: "var(--foreground)",
                    }}
                  >
                    {util.name}
                  </h4>
                  <span
                    className="inline-block mt-1 px-2 py-0.5 rounded-full"
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-xs)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      textTransform: "uppercase" as const,
                      background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                      color: "var(--accent)",
                    }}
                  >
                    {util.category}
                  </span>
                </div>
                <CopyButton text={util.cssSnippet} />
              </div>
              <p
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-sm)",
                  fontWeight: "var(--font-weight-book)" as any,
                  color: "var(--muted-foreground)",
                }}
              >
                {util.description}
              </p>
              <pre
                className="p-4 rounded-[var(--radius)] overflow-x-auto"
                style={{
                  fontFamily: "monospace",
                  fontSize: "var(--text-label)",
                  backgroundColor: "color-mix(in srgb, var(--foreground) 5%, transparent)",
                  color: "var(--foreground)",
                  lineHeight: 1.6,
                }}
              >
                {util.cssSnippet}
              </pre>
            </div>
          </div>
        ))}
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
            No utilities match your search or filter.
          </p>
        </div>
      )}
    </div>
  );
}
