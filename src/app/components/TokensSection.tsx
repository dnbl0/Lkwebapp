import React, { useState, useEffect, useCallback } from "react";
import { allTokenGroups, type TokenGroup, type DesignToken } from "./design-tokens";
import { toast } from "sonner";
import {
  Clipboard,
  Check,
  Palette,
  Type,
  Ruler,
  Circle,
  Layers,
  Zap,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

// ──────────────────────────────────────────────────
// Sub-filter mapping: sidebar sub-item id → token group name
// ──────────────────────────────────────────────────

const subFilterMap: Record<string, string> = {
  colour: "Colour",
  "sidebar-colours": "Sidebar Colours",
  typography: "Typography",
  spacing: "Spacing",
  radius: "Radius",
  elevation: "Elevation",
  motion: "Motion",
};

// ──────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────

function getLiveValue(cssVar: string): string {
  const style = getComputedStyle(document.documentElement);
  return style.getPropertyValue(cssVar).trim();
}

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
// Preview components
// ──────────────────────────────────────────────────

function ColorPreview({ cssVar }: { cssVar: string }) {
  const [liveValue, setLiveValue] = useState("");

  useEffect(() => {
    setLiveValue(getLiveValue(cssVar));
  }, [cssVar]);

  return (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-[var(--radius)] border border-[var(--border)]/30 shrink-0"
        style={{ backgroundColor: `var(${cssVar})` }}
      />
      <span
        style={{
          fontFamily: "var(--font-family-nobel)",
          fontSize: "var(--text-label)",
          fontWeight: "var(--font-weight-bold)" as any,
          textTransform: "uppercase" as const,
          color: "var(--muted-foreground)",
        }}
      >
        {liveValue || "—"}
      </span>
    </div>
  );
}

function TypographyPreview({ token }: { token: DesignToken }) {
  const isSize = token.cssVar.startsWith("--text-");
  const isWeight = token.cssVar.startsWith("--font-weight-");
  const isFamily = token.cssVar.startsWith("--font-family-");

  if (isSize) {
    return (
      <p
        style={{
          fontFamily: "var(--font-family-nobel)",
          fontSize: `var(${token.cssVar})`,
          fontWeight: "var(--font-weight-book)" as any,
          lineHeight: 1.3,
          color: "var(--foreground)",
        }}
      >
        The quick brown fox
      </p>
    );
  }
  if (isWeight) {
    return (
      <p
        style={{
          fontFamily: "var(--font-family-nobel)",
          fontSize: "var(--text-body)",
          fontWeight: `var(${token.cssVar})` as any,
          color: "var(--foreground)",
        }}
      >
        The quick brown fox jumps over the lazy dog
      </p>
    );
  }
  if (isFamily) {
    return (
      <p
        style={{
          fontFamily: `var(${token.cssVar})`,
          fontSize: "var(--text-body)",
          color: "var(--foreground)",
        }}
      >
        ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
      </p>
    );
  }
  return null;
}

function SpacingPreview({ token }: { token: DesignToken }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="rounded-[1px]"
        style={{
          backgroundColor: "var(--accent)",
          width: token.value,
          height: "20px",
          minWidth: "2px",
        }}
      />
    </div>
  );
}

function RadiusPreview({ token }: { token: DesignToken }) {
  return (
    <div
      className="w-16 h-16 border-2"
      style={{
        borderColor: "var(--accent)",
        background: "color-mix(in srgb, var(--accent) 10%, transparent)",
        borderRadius: `var(${token.cssVar})`,
      }}
    />
  );
}

function ElevationPreview({ token }: { token: DesignToken }) {
  return (
    <div
      className="w-20 h-14 rounded-[var(--radius-card)]"
      style={{
        backgroundColor: "var(--card)",
        boxShadow: `var(${token.cssVar})`,
      }}
    />
  );
}

function MotionPreview({ token }: { token: DesignToken }) {
  const [animate, setAnimate] = useState(false);
  const isDuration = token.name.toLowerCase().includes("duration");

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => {
          setAnimate(false);
          requestAnimationFrame(() => setAnimate(true));
        }}
        className="px-3 py-1 rounded-[var(--radius)] hover:opacity-90 transition-opacity"
        style={{
          fontFamily: "var(--font-family-nobel)",
          fontSize: "var(--text-label)",
          fontWeight: "var(--font-weight-bold)" as any,
          textTransform: "uppercase" as const,
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
        }}
      >
        Play
      </button>
      <div
        className="w-8 h-8 rounded-full"
        style={{
          backgroundColor: "var(--accent)",
          transform: animate ? "translateX(60px)" : "translateX(0)",
          transition: isDuration
            ? `transform ${token.value} ease`
            : `transform 300ms ${token.value}`,
        }}
      />
    </div>
  );
}

// ──────────────────────────────────────────────────
// Token row
// ──────────────────────────────────────────────────

function TokenRow({ token }: { token: DesignToken }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-4 px-5 border-b border-[var(--border)]/10 last:border-b-0 hover:bg-[var(--foreground)]/[0.02] transition-colors">
      {/* Token Name */}
      <div className="sm:w-48 shrink-0">
        <span
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-sm)",
            fontWeight: "var(--font-weight-book)" as any,
            color: "var(--foreground)",
          }}
        >
          {token.name}
        </span>
      </div>

      {/* CSS Variable */}
      <div className="sm:w-56 shrink-0 flex items-center gap-1.5">
        <code
          className="px-2 py-0.5 rounded-[var(--radius)]"
          style={{
            fontFamily: "monospace",
            fontSize: "var(--text-label)",
            backgroundColor: "var(--foreground)",
            opacity: 1,
            color: "var(--accent)",
            background: "color-mix(in srgb, var(--foreground) 5%, transparent)",
          }}
        >
          var({token.cssVar})
        </code>
        <CopyButton text={`var(${token.cssVar})`} />
      </div>

      {/* Value */}
      <div className="sm:w-40 shrink-0">
        <span style={{ fontFamily: "monospace", fontSize: "var(--text-label)", color: "var(--muted-foreground)" }}>
          {token.value}
        </span>
      </div>

      {/* Preview */}
      <div className="flex-1 min-w-0">
        {token.preview === "color" && <ColorPreview cssVar={token.cssVar} />}
        {token.preview === "typography" && <TypographyPreview token={token} />}
        {token.preview === "spacing" && <SpacingPreview token={token} />}
        {token.preview === "radius" && <RadiusPreview token={token} />}
        {token.preview === "elevation" && <ElevationPreview token={token} />}
        {token.preview === "motion" && <MotionPreview token={token} />}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────
// Token group section
// ──────────────────────────────────────────────────

function TokenGroupSection({ group, searchQuery }: { group: TokenGroup; searchQuery: string }) {
  const [expanded, setExpanded] = useState(true);

  const filteredTokens = group.tokens.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.cssVar.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.value.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredTokens.length === 0) return null;

  const iconMap: Record<string, React.ReactNode> = {
    Colour: <Palette className="w-4 h-4" />,
    "Sidebar Colours": <Palette className="w-4 h-4" />,
    Typography: <Type className="w-4 h-4" />,
    Spacing: <Ruler className="w-4 h-4" />,
    Radius: <Circle className="w-4 h-4" />,
    Elevation: <Layers className="w-4 h-4" />,
    Motion: <Zap className="w-4 h-4" />,
  };

  return (
    <div
      className="rounded-[var(--radius-card)] border border-[var(--border)]/20 overflow-hidden"
      style={{ backgroundColor: "var(--card)" }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-5 py-4 hover:bg-[var(--foreground)]/[0.02] transition-colors"
      >
        <span style={{ color: "var(--accent)" }}>{iconMap[group.name] || <Circle className="w-4 h-4" />}</span>
        {expanded ? (
          <ChevronDown className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
        ) : (
          <ChevronRight className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
        )}
        <span
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-body)",
            fontWeight: "var(--font-weight-bold)" as any,
            color: "var(--foreground)",
          }}
        >
          {group.name}
        </span>
        <span
          className="ml-2 px-2 py-0.5 rounded-full"
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-xs)",
            background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
            color: "var(--muted-foreground)",
          }}
        >
          {filteredTokens.length}
        </span>
        <span
          className="ml-auto hidden sm:block"
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-label)",
            fontWeight: "var(--font-weight-book)" as any,
            color: "var(--muted-foreground)",
          }}
        >
          {group.description}
        </span>
      </button>
      {expanded && (
        <div className="border-t border-[var(--border)]/10">
          {filteredTokens.map((token) => (
            <TokenRow key={token.cssVar} token={token} />
          ))}
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────
// Tokens Section — main export
// ──────────────────────────────────────────────────

export function TokensSection({
  searchQuery,
  subFilter,
}: {
  searchQuery: string;
  subFilter?: string | null;
}) {
  // Apply sub-filter from sidebar navigation
  const groupsToShow = subFilter && subFilterMap[subFilter]
    ? allTokenGroups.filter((g) => g.name === subFilterMap[subFilter])
    : allTokenGroups;

  const filteredGroups = groupsToShow.filter((group) =>
    group.tokens.some(
      (t) =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.cssVar.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.value.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const totalTokens = allTokenGroups.reduce((sum, g) => sum + g.tokens.length, 0);
  const shownTokens = groupsToShow.reduce((sum, g) => sum + g.tokens.length, 0);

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
          Design Tokens
          {subFilter && subFilterMap[subFilter] && (
            <span
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-subtitle)",
                fontWeight: "var(--font-weight-book)" as any,
                color: "var(--muted-foreground)",
                marginLeft: "12px",
              }}
            >
              / {subFilterMap[subFilter]}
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
          {subFilter ? `${shownTokens} tokens` : `${totalTokens} tokens across ${allTokenGroups.length} categories`} from the Lexus design system.
          Values sync automatically from CSS custom properties.
        </p>
      </div>

      {/* Token groups */}
      <div className="space-y-4">
        {filteredGroups.map((group) => (
          <TokenGroupSection key={group.name} group={group} searchQuery={searchQuery} />
        ))}
      </div>

      {filteredGroups.length === 0 && (
        <div className="text-center py-16">
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-body)",
              color: "var(--muted-foreground)",
            }}
          >
            No tokens match your search.
          </p>
        </div>
      )}
    </div>
  );
}