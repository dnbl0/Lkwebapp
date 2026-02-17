import React from "react";
import { allTokenGroups, colourStyles, textStyles, effectStyles, gridStyles, componentRegistry } from "./design-tokens";
import { Palette, Type, Layers, Component, ArrowRight } from "lucide-react";

interface OverviewProps {
  onNavigate: (section: string) => void;
}

export function OverviewSection({ onNavigate }: OverviewProps) {
  const totalTokens = allTokenGroups.reduce((sum, g) => sum + g.tokens.length, 0);
  const totalStyles = colourStyles.length + textStyles.length + effectStyles.length + gridStyles.length;
  const totalComponents = componentRegistry.length;
  const readyComponents = componentRegistry.filter((c) => c.status === "ready").length;

  const stats = [
    {
      label: "Design Tokens",
      value: totalTokens,
      description: `${allTokenGroups.length} categories`,
      icon: <Palette className="w-6 h-6" />,
      section: "tokens",
      color: "var(--accent)",
    },
    {
      label: "Styles",
      value: totalStyles,
      description: "Colour, text, effect, grid",
      icon: <Type className="w-6 h-6" />,
      section: "styles",
      color: "var(--chart-1)",
    },
    {
      label: "Components",
      value: totalComponents,
      description: `${readyComponents} ready for dev`,
      icon: <Component className="w-6 h-6" />,
      section: "components",
      color: "var(--chart-2)",
    },
  ];

  const palettePreview = [
    { name: "Primary", var: "--primary" },
    { name: "Accent", var: "--accent" },
    { name: "Secondary", var: "--secondary" },
    { name: "Destructive", var: "--destructive" },
    { name: "Background", var: "--background" },
    { name: "Card", var: "--card" },
    { name: "Border", var: "--border" },
    { name: "Chart 1", var: "--chart-1" },
    { name: "Chart 2", var: "--chart-2" },
    { name: "Chart 3", var: "--chart-3" },
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="space-y-3">
        <h1
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-h2)",
            fontWeight: "var(--font-weight-book)" as any,
            textTransform: "uppercase" as const,
            color: "var(--foreground)",
            lineHeight: 1.1,
          }}
        >
          Lexus Design System
        </h1>
        <p
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-subtitle)",
            fontWeight: "var(--font-weight-book)" as any,
            color: "var(--muted-foreground)",
            maxWidth: "640px",
          }}
        >
          A comprehensive design system explorer powered by the Lexus Kit (Dev System).
          Tokens, styles, and components — all synced from your CSS custom properties.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <button
            key={stat.label}
            onClick={() => onNavigate(stat.section)}
            className="p-6 rounded-[var(--radius-card)] border border-[var(--border)]/20 text-left hover:border-[var(--border)]/60 transition-all group"
            style={{ backgroundColor: "var(--card)" }}
          >
            <div className="flex items-start justify-between">
              <span style={{ color: stat.color }}>{stat.icon}</span>
              <ArrowRight
                className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "var(--muted-foreground)" }}
              />
            </div>
            <div className="mt-4">
              <span
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-h3)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  color: "var(--foreground)",
                }}
              >
                {stat.value}
              </span>
            </div>
            <div className="mt-1">
              <span
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--font-size)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  color: "var(--foreground)",
                }}
              >
                {stat.label}
              </span>
            </div>
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--muted-foreground)",
                marginTop: "4px",
              }}
            >
              {stat.description}
            </p>
          </button>
        ))}
      </div>

      {/* Color Palette Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-h5)",
              fontWeight: "var(--font-weight-book)" as any,
              textTransform: "uppercase" as const,
              color: "var(--foreground)",
            }}
          >
            Colour Palette
          </h3>
          <button
            onClick={() => onNavigate("tokens")}
            className="flex items-center gap-1 hover:underline"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              color: "var(--accent)",
            }}
          >
            View all tokens
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {palettePreview.map((c) => (
            <div key={c.var} className="flex flex-col items-center gap-1.5">
              <div
                className="w-16 h-16 rounded-[var(--radius-card)] border border-[var(--border)]/15"
                style={{ backgroundColor: `var(${c.var})` }}
              />
              <span
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  textTransform: "uppercase" as const,
                  color: "var(--muted-foreground)",
                }}
              >
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Typography Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-h5)",
              fontWeight: "var(--font-weight-book)" as any,
              textTransform: "uppercase" as const,
              color: "var(--foreground)",
            }}
          >
            Typography Scale
          </h3>
          <button
            onClick={() => onNavigate("styles")}
            className="flex items-center gap-1 hover:underline"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              color: "var(--accent)",
            }}
          >
            View all styles
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div
          className="space-y-2 p-6 rounded-[var(--radius-card)] border border-[var(--border)]/20"
          style={{ backgroundColor: "var(--card)" }}
        >
          {[
            { tag: "H1", size: "--text-h1", text: "Heading One" },
            { tag: "H2", size: "--text-h2", text: "Heading Two" },
            { tag: "H3", size: "--text-h3", text: "Heading Three" },
            { tag: "H4", size: "--text-h4", text: "Heading Four" },
            { tag: "H5", size: "--text-h5", text: "Heading Five" },
            { tag: "Subtitle", size: "--text-subtitle", text: "Subtitle Style" },
            { tag: "Body", size: "--text-body", text: "Body text for paragraphs and content" },
            { tag: "Label", size: "--text-label", text: "LABEL TEXT" },
          ].map((item) => (
            <div key={item.tag} className="flex items-baseline gap-4">
              <span
                className="w-16 shrink-0"
                style={{
                  fontFamily: "monospace",
                  fontSize: "var(--text-xs)",
                  color: "var(--muted-foreground)",
                }}
              >
                {item.tag}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: `var(${item.size})`,
                  fontWeight: item.tag === "Label" ? ("var(--font-weight-bold)" as any) : ("var(--font-weight-book)" as any),
                  textTransform: ["H1", "H2", "H3", "H4", "H5", "Label"].includes(item.tag)
                    ? ("uppercase" as const)
                    : ("none" as const),
                  color: "var(--foreground)",
                  lineHeight: 1.3,
                }}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Component Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-h5)",
              fontWeight: "var(--font-weight-book)" as any,
              textTransform: "uppercase" as const,
              color: "var(--foreground)",
            }}
          >
            Component Categories
          </h3>
          <button
            onClick={() => onNavigate("components")}
            className="flex items-center gap-1 hover:underline"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              color: "var(--accent)",
            }}
          >
            View all components
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from(new Set(componentRegistry.map((c) => c.category)))
            .sort()
            .map((cat) => {
              const count = componentRegistry.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => onNavigate("components")}
                  className="p-4 rounded-[var(--radius-card)] border border-[var(--border)]/20 text-left hover:border-[var(--border)]/60 transition-all"
                  style={{ backgroundColor: "var(--card)" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-sm)",
                      fontWeight: "var(--font-weight-bold)" as any,
                      color: "var(--foreground)",
                    }}
                  >
                    {cat}
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--font-family-nobel)",
                      fontSize: "var(--text-label)",
                      color: "var(--muted-foreground)",
                      marginTop: "2px",
                    }}
                  >
                    {count} component{count !== 1 ? "s" : ""}
                  </p>
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
}