import React, { useState } from "react";
import {
  colourStyles,
  textStyles,
  effectStyles,
  gridStyles,
  type StyleEntry,
} from "./design-tokens";
import { Clipboard, Check, Palette, Type, Sparkles, Grid3x3 } from "lucide-react";
import { toast } from "sonner";

// ──────────────────────────────────────────────────
// Sub-filter mapping: sidebar sub-item id → style section key
// ──────────────────────────────────────────────────

const subFilterMap: Record<string, string> = {
  "colour-styles": "colour",
  "text-styles": "text",
  "effect-styles": "effect",
  "grid-styles": "grid",
};

// ──────────────────────────────────────────────────
// Copy button
// ──────────────────────────────────────────────────

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-[var(--radius)] border border-transparent hover:border-[var(--border)]/30 hover:bg-[var(--foreground)]/5 transition-all"
      title="Copy CSS variables"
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
// Style previews
// ──────────────────────────────────────────────────

function ColourStylePreview({ style }: { style: StyleEntry }) {
  return (
    <div className="flex items-center gap-3">
      {style.cssVars.map((v) => (
        <div key={v} className="flex flex-col items-center gap-1">
          <div
            className="w-12 h-12 rounded-[var(--radius)] border border-[var(--border)]/20"
            style={{ backgroundColor: `var(${v})` }}
          />
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "var(--text-xs)",
              color: "var(--muted-foreground)",
            }}
          >
            {v.replace("--", "")}
          </span>
        </div>
      ))}
    </div>
  );
}

function TextStylePreview({ style }: { style: StyleEntry }) {
  const sizeVar = style.cssVars.find((v) => v.startsWith("--text-"));
  const weightVar = style.cssVars.find((v) => v.startsWith("--font-weight-"));
  const isLabel = style.name.includes("Label");
  const isHeading = style.name.includes("Heading");

  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-family-nobel)",
          fontSize: sizeVar ? `var(${sizeVar})` : "var(--text-body)",
          fontWeight: weightVar ? (`var(${weightVar})` as any) : ("var(--font-weight-book)" as any),
          textTransform: isLabel || isHeading ? ("uppercase" as const) : ("none" as const),
          lineHeight: 1.3,
          color: "var(--foreground)",
        }}
      >
        {isHeading ? "Heading Preview" : isLabel ? "LABEL TEXT" : "Body text preview for this style"}
      </p>
    </div>
  );
}

function EffectStylePreview({ style }: { style: StyleEntry }) {
  return (
    <div className="flex items-center gap-4">
      <div
        className="w-24 h-16 rounded-[var(--radius-card)] border border-[var(--border)]/10"
        style={{
          backgroundColor: "var(--card)",
          boxShadow: style.cssVars[0] ? `var(${style.cssVars[0]})` : "none",
        }}
      />
      <div
        className="w-24 h-16 rounded-[var(--radius-card)]"
        style={{
          backgroundColor: "var(--background)",
          boxShadow: style.cssVars[0] ? `var(${style.cssVars[0]})` : "none",
        }}
      />
    </div>
  );
}

function GridStylePreview({ style }: { style: StyleEntry }) {
  const cols = style.name.includes("12") ? 12 : 4;
  return (
    <div className="flex gap-1 w-full max-w-md">
      {Array.from({ length: cols }).map((_, i) => (
        <div
          key={i}
          className="flex-1 h-8 rounded-[1px]"
          style={{
            background: "color-mix(in srgb, var(--accent) 15%, transparent)",
            border: "1px solid color-mix(in srgb, var(--accent) 30%, transparent)",
          }}
        />
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────
// Style card
// ──────────────────────────────────────────────────

function StyleCard({ style }: { style: StyleEntry }) {
  const cssText = style.cssVars.map((v) => `var(${v})`).join("; ");

  return (
    <div
      className="rounded-[var(--radius-card)] border border-[var(--border)]/20 p-5 space-y-4"
      style={{ backgroundColor: "var(--card)" }}
    >
      <div className="flex items-start justify-between">
        <div>
          <h4
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--font-size)",
              fontWeight: "var(--font-weight-bold)" as any,
              color: "var(--foreground)",
            }}
          >
            {style.name}
          </h4>
          <p
            className="mt-0.5"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            {style.description}
          </p>
        </div>
        {cssText && <CopyButton text={cssText} />}
      </div>

      {/* Preview */}
      <div className="pt-2">
        {style.type === "colour" && <ColourStylePreview style={style} />}
        {style.type === "text" && <TextStylePreview style={style} />}
        {style.type === "effect" && <EffectStylePreview style={style} />}
        {style.type === "grid" && <GridStylePreview style={style} />}
      </div>

      {/* CSS Variables */}
      {style.cssVars.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border)]/10">
          {style.cssVars.map((v) => (
            <code
              key={v}
              className="px-2 py-0.5 rounded-[var(--radius)]"
              style={{
                fontFamily: "monospace",
                fontSize: "var(--text-xs)",
                background: "color-mix(in srgb, var(--foreground) 5%, transparent)",
                color: "var(--accent)",
              }}
            >
              {v}
            </code>
          ))}
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────
// Style section (a group of style cards)
// ──────────────────────────────────────────────────

function StyleSection({
  title,
  icon,
  styles,
  searchQuery,
}: {
  title: string;
  icon: React.ReactNode;
  styles: StyleEntry[];
  searchQuery: string;
}) {
  const filtered = styles.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.cssVars.some((v) => v.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (filtered.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span style={{ color: "var(--accent)" }}>{icon}</span>
        <h3
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-h5)",
            fontWeight: "var(--font-weight-book)" as any,
            textTransform: "uppercase" as const,
            color: "var(--foreground)",
          }}
        >
          {title}
        </h3>
        <span
          className="ml-2 px-2 py-0.5 rounded-full"
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-xs)",
            background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
            color: "var(--muted-foreground)",
          }}
        >
          {filtered.length}
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((style) => (
          <StyleCard key={style.name} style={style} />
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────
// Styles Section — main export
// ──────────────────────────────────────────────────

interface StylesSectionData {
  key: string;
  title: string;
  icon: React.ReactNode;
  styles: StyleEntry[];
}

const allStyleSections: StylesSectionData[] = [
  { key: "colour", title: "Colour Styles", icon: <Palette className="w-5 h-5" />, styles: colourStyles },
  { key: "text", title: "Text Styles", icon: <Type className="w-5 h-5" />, styles: textStyles },
  { key: "effect", title: "Effect Styles", icon: <Sparkles className="w-5 h-5" />, styles: effectStyles },
  { key: "grid", title: "Grid Styles", icon: <Grid3x3 className="w-5 h-5" />, styles: gridStyles },
];

export function StylesSection({
  searchQuery,
  subFilter,
}: {
  searchQuery: string;
  subFilter?: string | null;
}) {
  const totalStyles = colourStyles.length + textStyles.length + effectStyles.length + gridStyles.length;

  // Apply sub-filter from sidebar navigation
  const activeFilterKey = subFilter ? subFilterMap[subFilter] : null;
  const sectionsToShow = activeFilterKey
    ? allStyleSections.filter((s) => s.key === activeFilterKey)
    : allStyleSections;

  const activeLabel = activeFilterKey
    ? allStyleSections.find((s) => s.key === activeFilterKey)?.title
    : null;

  return (
    <div className="space-y-8">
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
          Styles
          {activeLabel && (
            <span
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-subtitle)",
                fontWeight: "var(--font-weight-book)" as any,
                color: "var(--muted-foreground)",
                marginLeft: "12px",
              }}
            >
              / {activeLabel}
            </span>
          )}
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
          {activeLabel
            ? `Showing ${activeLabel.toLowerCase()} from the Lexus design system.`
            : `${totalStyles} style definitions across colour, text, effect, and grid categories.`}
        </p>
      </div>

      {sectionsToShow.map((section) => (
        <StyleSection
          key={section.key}
          title={section.title}
          icon={section.icon}
          styles={section.styles}
          searchQuery={searchQuery}
        />
      ))}
    </div>
  );
}