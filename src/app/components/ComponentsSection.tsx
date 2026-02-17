import React, { useState, useMemo } from "react";
import { componentRegistry, type ComponentEntry } from "./design-tokens";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Switch } from "./ui/switch";
import { Progress } from "./ui/progress";
import { Slider } from "./ui/slider";
import { Separator } from "./ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Tooltip, TooltipTrigger, TooltipContent } from "./ui/tooltip";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./ui/card";
import { Toggle } from "./ui/toggle";
import { Label } from "./ui/label";
import {
  ChevronDown,
  ChevronRight,
  Filter,
  Bold,
  Italic,
  Code,
  Star,
} from "lucide-react";

// ──────────────────────────────────────────────────
// Sub-filter mapping: sidebar sub-item id → component category
// ──────────────────────────────────────────────────

const subFilterMap: Record<string, string> = {
  actions: "Actions",
  "data-display": "Data Display",
  feedback: "Feedback",
  forms: "Forms",
  layout: "Layout",
  navigation: "Navigation",
  overlays: "Overlays",
};

// ──────────────────────────────────────────────────
// Component name lookup from slug
// ──────────────────────────────────────────────────

const componentSlugMap: Record<string, string> = {
  button: "Button",
  toggle: "Toggle",
  badge: "Badge",
  avatar: "Avatar",
  progress: "Progress",
  alert: "Alert",
  input: "Input",
  checkbox: "Checkbox",
  switch: "Switch",
  slider: "Slider",
  select: "Select",
  "radio-group": "Radio Group",
  card: "Card",
  separator: "Separator",
  tabs: "Tabs",
  tooltip: "Tooltip",
};

// ──────────────────────────────────────────────────
// Parse the deep sub-filter path
// ──────────────────────────────────────────────────

function parseSubFilter(subFilter: string | null | undefined): {
  categorySlug: string | null;
  componentSlug: string | null;
  detailTab: string | null; // "variants" | "states" | "usage"
} {
  if (!subFilter) return { categorySlug: null, componentSlug: null, detailTab: null };
  const parts = subFilter.split("/");
  return {
    categorySlug: parts[0] || null,
    componentSlug: parts[1] || null,
    detailTab: parts[2] || null,
  };
}

// ──────────────────────────────────────────────────
// Property editor for the component playground
// ──────────────────────────────────────────────────

function PropertyEditor({
  properties,
  values,
  onChange,
}: {
  properties: ComponentEntry["properties"];
  values: Record<string, any>;
  onChange: (name: string, value: any) => void;
}) {
  return (
    <div
      className="space-y-3 p-4 rounded-[var(--radius-card)] border border-[var(--border)]/15"
      style={{ background: "color-mix(in srgb, var(--foreground) 3%, transparent)" }}
    >
      <span
        style={{
          fontFamily: "var(--font-family-nobel)",
          fontSize: "var(--text-label)",
          fontWeight: "var(--font-weight-bold)" as any,
          textTransform: "uppercase" as const,
          color: "var(--muted-foreground)",
        }}
      >
        Properties
      </span>
      {properties.map((prop) => (
        <div key={prop.name} className="flex items-center gap-3">
          <span
            className="w-28 shrink-0"
            style={{
              fontFamily: "monospace",
              fontSize: "12px",
              color: "var(--foreground)",
            }}
          >
            {prop.name}
          </span>
          {prop.type === "select" && (
            <select
              value={values[prop.name] ?? prop.default}
              onChange={(e) => onChange(prop.name, e.target.value)}
              className="px-2 py-1 rounded-[var(--radius)] border border-[var(--border)]/20"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
                borderColor: "var(--border)",
              }}
            >
              {prop.options?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}
          {prop.type === "boolean" && (
            <button
              onClick={() => onChange(prop.name, values[prop.name] === "true" ? "false" : "true")}
              className="px-3 py-1 rounded-[var(--radius)] border transition-colors"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                backgroundColor:
                  values[prop.name] === "true" ? "var(--accent)" : "var(--card)",
                color:
                  values[prop.name] === "true" ? "var(--accent-foreground)" : "var(--foreground)",
                borderColor:
                  values[prop.name] === "true"
                    ? "var(--accent)"
                    : "color-mix(in srgb, var(--border) 30%, transparent)",
              }}
            >
              {values[prop.name] === "true" ? "true" : "false"}
            </button>
          )}
          {prop.type === "text" && (
            <input
              type="text"
              value={values[prop.name] ?? prop.default}
              onChange={(e) => onChange(prop.name, e.target.value)}
              className="px-2 py-1 rounded-[var(--radius)] border border-[var(--border)]/20 flex-1"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
              }}
            />
          )}
          {prop.type === "number" && (
            <input
              type="number"
              value={values[prop.name] ?? prop.default}
              onChange={(e) => onChange(prop.name, e.target.value)}
              className="px-2 py-1 rounded-[var(--radius)] border border-[var(--border)]/20 w-24"
              style={{
                fontFamily: "monospace",
                fontSize: "var(--text-sm)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────
// Component renderer — renders live previews
// ──────────────────────────────────────────────────

function ComponentRenderer({
  component,
  values,
}: {
  component: ComponentEntry;
  values: Record<string, any>;
}) {
  const isDisabled = values.disabled === "true";

  switch (component.name) {
    case "Button":
      return (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant={values.variant as any} size={values.size as any} disabled={isDisabled}>
            {values.size === "icon" ? <Star className="w-4 h-4" /> : "Button"}
          </Button>
          {/* All variants */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border)]/10 w-full mt-2">
            {component.variants.map((v) => (
              <Button key={v} variant={v.toLowerCase() as any} size={values.size as any}>
                {v}
              </Button>
            ))}
          </div>
        </div>
      );

    case "Badge":
      return (
        <div className="flex flex-wrap gap-2">
          {component.variants.map((v) => (
            <Badge key={v} variant={v.toLowerCase() as any}>
              {v}
            </Badge>
          ))}
        </div>
      );

    case "Input":
      return (
        <div className="space-y-3 w-full max-w-sm">
          <Input placeholder={values.placeholder} disabled={isDisabled} type={values.type} />
          <Input placeholder="Disabled state" disabled />
        </div>
      );

    case "Checkbox":
      return (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Checkbox id="cb-default" checked={values.checked === "true"} disabled={isDisabled} />
            <Label
              htmlFor="cb-default"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                textTransform: "none" as const,
                fontWeight: "var(--font-weight-book)" as any,
                color: "var(--foreground)",
              }}
            >
              Default checkbox
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-checked" defaultChecked />
            <Label
              htmlFor="cb-checked"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                textTransform: "none" as const,
                fontWeight: "var(--font-weight-book)" as any,
                color: "var(--foreground)",
              }}
            >
              Checked state
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-disabled" disabled />
            <Label
              htmlFor="cb-disabled"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                textTransform: "none" as const,
                fontWeight: "var(--font-weight-book)" as any,
                color: "var(--muted-foreground)",
              }}
            >
              Disabled state
            </Label>
          </div>
        </div>
      );

    case "Switch":
      return (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Switch id="sw-default" />
            <Label
              htmlFor="sw-default"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                textTransform: "none" as const,
                fontWeight: "var(--font-weight-book)" as any,
              }}
            >
              Default
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="sw-checked" defaultChecked />
            <Label
              htmlFor="sw-checked"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                textTransform: "none" as const,
                fontWeight: "var(--font-weight-book)" as any,
              }}
            >
              Checked
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="sw-disabled" disabled />
            <Label
              htmlFor="sw-disabled"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                textTransform: "none" as const,
                fontWeight: "var(--font-weight-book)" as any,
              }}
            >
              Disabled
            </Label>
          </div>
        </div>
      );

    case "Tabs":
      return (
        <Tabs defaultValue="tab1" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="tab1">Overview</TabsTrigger>
            <TabsTrigger value="tab2">Details</TabsTrigger>
            <TabsTrigger value="tab3">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--foreground)",
              }}
            >
              Overview tab content with Lexus styling.
            </p>
          </TabsContent>
          <TabsContent value="tab2">
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--foreground)",
              }}
            >
              Details tab content with Lexus styling.
            </p>
          </TabsContent>
          <TabsContent value="tab3">
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--foreground)",
              }}
            >
              Settings tab content with Lexus styling.
            </p>
          </TabsContent>
        </Tabs>
      );

    case "Progress":
      return (
        <div className="space-y-3 w-full max-w-sm">
          <Progress value={Number(values.value) || 60} />
          <Progress value={25} />
          <Progress value={100} />
        </div>
      );

    case "Slider":
      return (
        <div className="space-y-4 w-full max-w-sm">
          <Slider
            defaultValue={[Number(values.defaultValue) || 50]}
            min={Number(values.min) || 0}
            max={Number(values.max) || 100}
            disabled={isDisabled}
          />
          <Slider defaultValue={[25, 75]} min={0} max={100} />
        </div>
      );

    case "Separator":
      return (
        <div className="space-y-4 w-full max-w-sm">
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              color: "var(--foreground)",
            }}
          >
            Content above
          </p>
          <Separator orientation={values.orientation as any} />
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              color: "var(--foreground)",
            }}
          >
            Content below
          </p>
        </div>
      );

    case "Tooltip":
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p style={{ fontFamily: "var(--font-family-nobel)" }}>
              {values.content || "Tooltip content"}
            </p>
          </TooltipContent>
        </Tooltip>
      );

    case "Card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-body)",
                fontWeight: "var(--font-weight-bold)" as any,
              }}
            >
              {values.title || "Card Title"}
            </CardTitle>
            <CardDescription
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
              }}
            >
              {values.description || "Card description text"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--foreground)",
              }}
            >
              Card content area with Lexus styling applied through design tokens.
            </p>
          </CardContent>
          <CardFooter className="gap-2">
            <Button size="sm">Action</Button>
            <Button size="sm" variant="outline">
              Cancel
            </Button>
          </CardFooter>
        </Card>
      );

    case "Avatar":
      return (
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-bold)" as any,
              backgroundColor: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
          >
            {values.fallback || "LX"}
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-bold)" as any,
              backgroundColor: "var(--accent)",
              color: "var(--accent-foreground)",
            }}
          >
            DS
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center border"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-bold)" as any,
              backgroundColor: "var(--secondary)",
              borderColor: "var(--border)",
              color: "var(--secondary-foreground)",
            }}
          >
            UK
          </div>
        </div>
      );

    case "Alert":
      return (
        <div className="space-y-3 w-full max-w-md">
          <div
            className="rounded-[var(--radius-card)] border border-[var(--border)]/20 p-4"
            style={{ backgroundColor: "var(--card)" }}
          >
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-bold)" as any,
                color: "var(--foreground)",
              }}
            >
              Default Alert
            </p>
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--muted-foreground)",
                marginTop: "4px",
              }}
            >
              This is an informational alert with default styling.
            </p>
          </div>
          <div
            className="rounded-[var(--radius-card)] p-4"
            style={{
              border: "1px solid color-mix(in srgb, var(--destructive) 30%, transparent)",
              background: "color-mix(in srgb, var(--destructive) 5%, transparent)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-bold)" as any,
                color: "var(--destructive)",
              }}
            >
              Destructive Alert
            </p>
            <p
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-sm)",
                color: "var(--destructive)",
                opacity: 0.8,
                marginTop: "4px",
              }}
            >
              This is a destructive alert indicating an error or warning.
            </p>
          </div>
        </div>
      );

    case "Select":
      return (
        <div className="w-full max-w-sm">
          <select
            className="w-full px-3 py-2 rounded-[var(--radius)] border"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              backgroundColor: "var(--card)",
              color: "var(--foreground)",
              borderColor: "var(--border)",
            }}
            disabled={isDisabled}
          >
            <option value="">{values.placeholder || "Select an option"}</option>
            <option value="lc500">LC 500</option>
            <option value="ls500">LS 500</option>
            <option value="nx350h">NX 350h</option>
            <option value="rx450h">RX 450h</option>
          </select>
        </div>
      );

    case "Radio Group":
      return (
        <div className="flex flex-col gap-2">
          {["Option 1", "Option 2", "Option 3"].map((opt, i) => (
            <label key={i} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="radio-demo"
                defaultChecked={i === 0}
                disabled={isDisabled}
                className="w-4 h-4"
                style={{ accentColor: "var(--accent)" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-sm)",
                  color: "var(--foreground)",
                }}
              >
                {opt}
              </span>
            </label>
          ))}
        </div>
      );

    case "Toggle":
      return (
        <div className="flex flex-wrap gap-2">
          <Toggle variant={values.variant as any} aria-label="Toggle bold">
            <Bold className="w-4 h-4" />
          </Toggle>
          <Toggle variant={values.variant as any} aria-label="Toggle italic">
            <Italic className="w-4 h-4" />
          </Toggle>
          <Toggle variant={values.variant as any} disabled aria-label="Toggle code (disabled)">
            <Code className="w-4 h-4" />
          </Toggle>
        </div>
      );

    default:
      return (
        <p
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-sm)",
            color: "var(--muted-foreground)",
          }}
        >
          Component preview not available
        </p>
      );
  }
}

// ──────────────────────────────────────────────────
// Component detail view — individual component with Variants/States/Usage tabs
// ──────────────────────────────────────────────────

function ComponentDetailView({
  component,
  activeTab,
}: {
  component: ComponentEntry;
  activeTab: string | null;
}) {
  const [propValues, setPropValues] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    component.properties.forEach((p) => {
      if (p.default) initial[p.name] = p.default;
    });
    return initial;
  });

  const handlePropChange = (name: string, value: any) => {
    setPropValues((prev) => ({ ...prev, [name]: value }));
  };

  const resolvedTab = activeTab || "variants";

  return (
    <div className="space-y-6">
      {/* Component header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h2
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-h4)",
              fontWeight: "var(--font-weight-book)" as any,
              textTransform: "uppercase" as const,
              color: "var(--foreground)",
            }}
          >
            {component.name}
          </h2>
          <span
            className="px-2 py-0.5 rounded-full"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-xs)",
              fontWeight: "var(--font-weight-bold)" as any,
              textTransform: "uppercase" as const,
              background: "color-mix(in srgb, var(--accent) 10%, transparent)",
              color: "var(--accent)",
            }}
          >
            {component.status === "ready" ? "Ready for Dev" : component.status}
          </span>
        </div>
        <p
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-body)",
            fontWeight: "var(--font-weight-book)" as any,
            color: "var(--muted-foreground)",
          }}
        >
          {component.description}
        </p>
        <span
          className="inline-block mt-2 px-2 py-0.5 rounded-full"
          style={{
            fontFamily: "var(--font-family-nobel)",
            fontSize: "var(--text-xs)",
            fontWeight: "var(--font-weight-bold)" as any,
            textTransform: "uppercase" as const,
            background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
            color: "var(--muted-foreground)",
          }}
        >
          {component.category}
        </span>
      </div>

      {/* Tab indicator */}
      <div className="flex items-center gap-2 border-b border-[var(--border)]/20 pb-2">
        {["variants", "states", "usage"].map((tab) => (
          <span
            key={tab}
            className="px-3 py-1.5 rounded-t-[var(--radius)]"
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-label)",
              fontWeight: "var(--font-weight-bold)" as any,
              textTransform: "uppercase" as const,
              color: resolvedTab === tab ? "var(--accent)" : "var(--muted-foreground)",
              borderBottom: resolvedTab === tab ? "2px solid var(--accent)" : "2px solid transparent",
            }}
          >
            {tab === "usage" ? "Usage Examples" : tab}
          </span>
        ))}
      </div>

      {/* Variants tab */}
      {resolvedTab === "variants" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
            <div
              className="p-6 rounded-[var(--radius-card)] border border-[var(--border)]/15 flex items-center justify-center min-h-[160px]"
              style={{ backgroundColor: "var(--background)" }}
            >
              <ComponentRenderer component={component} values={propValues} />
            </div>
            {component.properties.length > 0 && (
              <PropertyEditor
                properties={component.properties}
                values={propValues}
                onChange={handlePropChange}
              />
            )}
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
              All Variants
            </span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {component.variants.map((v) => (
                <span
                  key={v}
                  className="px-3 py-1 rounded-[var(--radius)]"
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-sm)",
                    background: "color-mix(in srgb, var(--foreground) 5%, transparent)",
                    color: "var(--foreground)",
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* States tab */}
      {resolvedTab === "states" && (
        <div className="space-y-4">
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            Interactive states for the {component.name} component. Each state is demonstrated below
            with the default variant applied.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {component.states.map((state) => (
              <div
                key={state}
                className="p-5 rounded-[var(--radius-card)] border border-[var(--border)]/20"
                style={{ backgroundColor: "var(--card)" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-label)",
                    fontWeight: "var(--font-weight-bold)" as any,
                    textTransform: "uppercase" as const,
                    color: "var(--muted-foreground)",
                  }}
                >
                  {state}
                </span>
                <div
                  className="mt-3 p-4 rounded-[var(--radius)] flex items-center justify-center min-h-[60px]"
                  style={{ backgroundColor: "var(--background)" }}
                >
                  <ComponentRenderer
                    component={component}
                    values={{
                      ...propValues,
                      ...(state === "Disabled" ? { disabled: "true" } : {}),
                      ...(state === "Checked" || state === "Pressed" || state === "Selected"
                        ? { checked: "true", pressed: "true" }
                        : {}),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usage tab */}
      {resolvedTab === "usage" && (
        <div className="space-y-5">
          <p
            style={{
              fontFamily: "var(--font-family-nobel)",
              fontSize: "var(--text-sm)",
              fontWeight: "var(--font-weight-book)" as any,
              color: "var(--muted-foreground)",
            }}
          >
            Common usage patterns and guidelines for the {component.name} component.
          </p>

          {/* Usage guidelines */}
          <div
            className="rounded-[var(--radius-card)] border border-[var(--border)]/20 p-5 space-y-4"
            style={{ backgroundColor: "var(--card)" }}
          >
            <h4
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-body)",
                fontWeight: "var(--font-weight-bold)" as any,
                color: "var(--foreground)",
              }}
            >
              Guidelines
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--chart-2) 15%, transparent)",
                    color: "var(--chart-2)",
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-weight-bold)" as any,
                  }}
                >
                  Do
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-book)" as any,
                    color: "var(--foreground)",
                  }}
                >
                  Use the {component.name} component with the design system tokens for consistent styling.
                  Always provide an accessible label or aria attribute.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--destructive) 15%, transparent)",
                    color: "var(--destructive)",
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-xs)",
                    fontWeight: "var(--font-weight-bold)" as any,
                  }}
                >
                  No
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-family-nobel)",
                    fontSize: "var(--text-sm)",
                    fontWeight: "var(--font-weight-book)" as any,
                    color: "var(--foreground)",
                  }}
                >
                  Avoid overriding the component's design tokens with hardcoded values.
                  Do not use this component outside of its intended context.
                </p>
              </div>
            </div>
          </div>

          {/* Code snippet */}
          <div
            className="rounded-[var(--radius-card)] border border-[var(--border)]/20 overflow-hidden"
            style={{ backgroundColor: "var(--card)" }}
          >
            <div className="px-5 py-3 border-b border-[var(--border)]/10">
              <span
                style={{
                  fontFamily: "var(--font-family-nobel)",
                  fontSize: "var(--text-label)",
                  fontWeight: "var(--font-weight-bold)" as any,
                  textTransform: "uppercase" as const,
                  color: "var(--muted-foreground)",
                }}
              >
                Example Usage
              </span>
            </div>
            <pre
              className="p-5 overflow-x-auto"
              style={{
                fontFamily: "monospace",
                fontSize: "var(--text-label)",
                color: "var(--foreground)",
                lineHeight: 1.7,
              }}
            >
{`import { ${component.name.replace(/\s/g, "")} } from "./ui/${component.name.toLowerCase().replace(/\s/g, "-")}";

<${component.name.replace(/\s/g, "")}${component.properties
  .filter((p) => p.default && p.type === "select")
  .map((p) => `\n  ${p.name}="${p.default}"`)
  .join("")}${component.properties
  .filter((p) => p.type === "boolean" && p.default === "true")
  .map((p) => `\n  ${p.name}`)
  .join("")}
/>`}
            </pre>
          </div>

          {/* Live preview */}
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
              Preview
            </span>
            <div
              className="mt-2 p-6 rounded-[var(--radius-card)] border border-[var(--border)]/15 flex items-center justify-center min-h-[120px]"
              style={{ backgroundColor: "var(--background)" }}
            >
              <ComponentRenderer component={component} values={propValues} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────
// Components Section — main export
// ──────────────────────────────────────────────────

export function ComponentsSection({
  searchQuery,
  subFilter,
}: {
  searchQuery: string;
  subFilter?: string | null;
}) {
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const categories = useMemo(() => {
    const cats = new Set(componentRegistry.map((c) => c.category));
    return ["all", ...Array.from(cats).sort()];
  }, []);

  // Parse deep navigation path
  const { categorySlug, componentSlug, detailTab } = parseSubFilter(subFilter);

  // If we have a specific component selected, render the detail view
  if (componentSlug && componentSlugMap[componentSlug]) {
    const compName = componentSlugMap[componentSlug];
    const comp = componentRegistry.find((c) => c.name === compName);
    if (comp) {
      return <ComponentDetailView component={comp} activeTab={detailTab} />;
    }
  }

  // Sub-filter from sidebar takes priority over the inline category filter
  const effectiveCategoryFromSidebar = categorySlug && subFilterMap[categorySlug]
    ? subFilterMap[categorySlug]
    : null;
  const effectiveCategory = effectiveCategoryFromSidebar || categoryFilter;

  const filtered = useMemo(() => {
    return componentRegistry.filter((comp) => {
      const matchesSearch =
        !searchQuery ||
        comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.variants.some((v) => v.toLowerCase().includes(searchQuery.toLowerCase())) ||
        comp.properties.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = effectiveCategory === "all" || comp.category === effectiveCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, effectiveCategory]);

  const activeLabel = effectiveCategoryFromSidebar || null;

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
          Components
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
            ? `Showing ${activeLabel} components from the Lexus design system.`
            : `${componentRegistry.length} components from the Lexus design system, all marked Ready for Dev.`}{" "}
          Interactive playground with live property controls.
        </p>
      </div>

      {/* Category filter (only show when not filtering from sidebar) */}
      {!activeLabel && (
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className="px-3 py-1.5 rounded-[var(--radius)] border transition-all"
              style={{
                fontFamily: "var(--font-family-nobel)",
                fontSize: "var(--text-label)",
                fontWeight: "var(--font-weight-bold)" as any,
                textTransform: "uppercase" as const,
                backgroundColor:
                  categoryFilter === cat ? "var(--primary)" : "var(--card)",
                color:
                  categoryFilter === cat ? "var(--primary-foreground)" : "var(--foreground)",
                borderColor:
                  categoryFilter === cat
                    ? "var(--primary)"
                    : "color-mix(in srgb, var(--border) 30%, transparent)",
              }}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      )}

      {/* Component Cards */}
      <div className="space-y-3">
        {filtered.map((comp) => (
          <ComponentCard key={comp.name} component={comp} />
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
            No components match your search or filter.
          </p>
        </div>
      )}
    </div>
  );
}