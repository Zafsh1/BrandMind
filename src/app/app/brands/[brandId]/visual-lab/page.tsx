// app/app/brands/[brandId]/visual-lab/page.tsx — Color & Shape Lab
"use client";

import { useState, use, useMemo, useRef } from "react";
import Link from "next/link";
import {
    Palette,
    CheckCircle2,
    XCircle,
    AlertCircle,
    Copy,
    Check,
    Sparkles,
    ArrowRight,
    Eye,
    CircleDot,
    Square,
    SquareIcon,
    MousePointer2,
} from "lucide-react";
import {
    generatePalette,
    checkContrast,
    ALL_EMOTIONS,
    EMOTION_LABELS,
    hslToString,
    type Emotion,
    type PaletteResult,
    type ContrastCheck,
    type BrandColor,
} from "@/lib/color-psychology";
import { industryOptions } from "@/config/industries";
import type { Industry } from "@/types";

interface PageProps {
    params: Promise<{ brandId: string }>;
}

// ═══════════════════════════════════════════════════════════════════════
//  Sub-components
// ═══════════════════════════════════════════════════════════════════════

function ContrastBadge({ check }: { check: ContrastCheck }) {
    const icon =
        check.grade === "AAA" ? <CheckCircle2 size={13} /> :
            check.grade === "AA" ? <CheckCircle2 size={13} /> :
                check.grade === "Pass" ? <AlertCircle size={13} /> :
                    <XCircle size={13} />;

    const color =
        check.grade === "AAA" ? "var(--success)" :
            check.grade === "AA" ? "var(--success)" :
                check.grade === "Pass" ? "var(--warning)" :
                    "var(--error)";

    return (
        <span
            className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: `hsl(${color} / 0.1)`, color: `hsl(${color})` }}
            title={`Contrast ratio: ${check.ratio}:1`}
        >
            {icon}
            {check.grade} ({check.ratio}:1)
        </span>
    );
}

function SwatchCard({ color, onCopy }: { color: BrandColor; onCopy: (text: string) => void }) {
    return (
        <div
            className="rounded-xl overflow-hidden animate-scale-in"
            style={{
                border: "1px solid hsl(var(--border-default))",
                boxShadow: "var(--shadow-md)",
            }}
        >
            {/* Color block */}
            <div
                className="relative group"
                style={{ height: 110, background: color.hex, cursor: "pointer" }}
                onClick={() => onCopy(color.hex)}
                role="button"
                tabIndex={0}
                aria-label={`Copy ${color.hex}`}
                onKeyDown={(e) => e.key === "Enter" && onCopy(color.hex)}
            >
                <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "rgba(0,0,0,0.35)" }}
                >
                    <Copy size={20} color="white" />
                </div>
                {/* Percentage badge */}
                <span
                    className="absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                        background: "rgba(255,255,255,0.9)",
                        color: color.hex,
                        backdropFilter: "blur(4px)",
                    }}
                >
                    {color.percentage}%
                </span>
            </div>

            {/* Info */}
            <div className="p-3" style={{ background: "hsl(var(--bg-primary))" }}>
                <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "hsl(var(--text-primary))" }}>
                        {color.label}
                    </span>
                    <span
                        className="text-xs font-mono px-1.5 py-0.5 rounded"
                        style={{ background: "hsl(var(--bg-tertiary))", color: "hsl(var(--text-secondary))" }}
                    >
                        {color.hex.toUpperCase()}
                    </span>
                </div>
                <p className="text-xs" style={{ color: "hsl(var(--text-tertiary))", lineHeight: 1.5 }}>
                    {color.psychNote}
                </p>
                <div className="mt-2 flex gap-1 text-xs font-mono" style={{ color: "hsl(var(--text-tertiary))" }}>
                    <span>H:{color.hsl.h}</span>
                    <span>S:{color.hsl.s}%</span>
                    <span>L:{color.hsl.l}%</span>
                </div>
            </div>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Component
// ═══════════════════════════════════════════════════════════════════════

export default function VisualLabPage({ params }: PageProps) {
    const { brandId } = use(params);

    // ── State ───────────────────────────────────────────────────────
    const [emotion, setEmotion] = useState<Emotion>("trust");
    const [industry, setIndustry] = useState<Industry | "">("");
    const [copied, setCopied] = useState<string | null>(null);
    const [activePreviewTab, setActivePreviewTab] = useState<"light" | "dark">("light");
    const snippetRef = useRef<HTMLPreElement>(null);

    // ── Derived ─────────────────────────────────────────────────────
    const palette = useMemo(() => generatePalette(emotion, industry), [emotion, industry]);
    const [base, secondary, accent] = palette.colors;

    // Hydrate industry from localStorage
    useState(() => {
        try {
            const data = localStorage.getItem("brandmind_current_brand");
            if (data) {
                const parsed = JSON.parse(data);
                if (parsed.industry) setIndustry(parsed.industry);
            }
        } catch { /* ignore */ }
    });

    // ── Copy helper ─────────────────────────────────────────────────
    function copyToClipboard(text: string) {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(text);
            setTimeout(() => setCopied(null), 1800);
        });
    }

    // ── Contrast checks for the panel ──────────────────────────────
    const panelChecks = useMemo(() => {
        const bgLight = "#ffffff";
        const bgDark = "#111827";
        return palette.colors.map((c) => ({
            color: c,
            onLight: checkContrast(c.hex, bgLight),
            onDark: checkContrast(c.hex, bgDark),
            whiteOn: checkContrast("#ffffff", c.hex),
            darkOn: checkContrast("#111827", c.hex),
        }));
    }, [palette]);

    // ── Preview colors ─────────────────────────────────────────────
    const previewBg = activePreviewTab === "light" ? "#ffffff" : "#111827";
    const previewText = activePreviewTab === "light" ? "#111827" : "#f3f4f6";
    const previewSubtext = activePreviewTab === "light" ? "#6b7280" : "#9ca3af";

    return (
        <div className="animate-fade-in-up" style={{ maxWidth: 1060, margin: "0 auto" }}>
            {/* ── Page Header ──────────────────────────────────────────── */}
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-1">
                    <Palette size={22} style={{ color: "hsl(var(--brand-secondary))" }} />
                    <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                        Color & Shape Lab
                    </h1>
                </div>
                <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))", maxWidth: 600 }}>
                    Generate a psychologically-informed color palette and shape system based on the emotion you want your brand to evoke.
                </p>
            </div>

            {/* ── Emotion + Industry Selectors ──────────────────────────── */}
            <div className="card mb-6" style={{ padding: "1.5rem" }}>
                <div className="flex flex-col gap-5">
                    {/* Emotion Selector */}
                    <div>
                        <label className="text-sm font-semibold mb-3 block" style={{ color: "hsl(var(--text-primary))" }}>
                            Desired Primary Emotion
                        </label>
                        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))" }}>
                            {ALL_EMOTIONS.map((opt) => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setEmotion(opt.value)}
                                    className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-left"
                                    style={{
                                        background: emotion === opt.value
                                            ? "hsl(var(--brand-primary) / 0.06)"
                                            : "hsl(var(--bg-secondary))",
                                        border: `1.5px solid ${emotion === opt.value
                                            ? "hsl(var(--brand-primary))"
                                            : "hsl(var(--border-default))"
                                            }`,
                                        cursor: "pointer",
                                        transition: "all var(--transition-fast)",
                                    }}
                                    aria-pressed={emotion === opt.value}
                                >
                                    <span style={{ fontSize: "1.25rem" }}>{opt.icon}</span>
                                    <span
                                        className="text-sm font-medium"
                                        style={{
                                            color: emotion === opt.value
                                                ? "hsl(var(--brand-primary))"
                                                : "hsl(var(--text-primary))",
                                        }}
                                    >
                                        {opt.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Industry */}
                    <div>
                        <label htmlFor="lab-industry" className="text-sm font-semibold mb-1.5 block" style={{ color: "hsl(var(--text-primary))" }}>
                            Industry
                        </label>
                        <select
                            id="lab-industry"
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value as Industry | "")}
                            className="input-field"
                            style={{ maxWidth: 340, cursor: "pointer" }}
                        >
                            <option value="">General / Any</option>
                            {industryOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* GENERATED PALETTE                                             */}
            {/* ══════════════════════════════════════════════════════════════ */}

            {/* ── Color Swatches ─────────────────────────────────────────── */}
            <div className="mb-6">
                <h2 className="text-sm font-bold uppercase tracking-wide mb-4" style={{ color: "hsl(var(--text-tertiary))" }}>
                    <Sparkles size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
                    Generated Palette — 60 / 30 / 10
                </h2>
                <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
                    {palette.colors.map((c) => (
                        <SwatchCard key={c.role} color={c} onCopy={copyToClipboard} />
                    ))}
                </div>
                {/* Copied toast */}
                {copied && (
                    <div
                        className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium animate-fade-in z-50"
                        style={{
                            background: "hsl(var(--success))",
                            color: "white",
                            boxShadow: "var(--shadow-lg)",
                        }}
                    >
                        <Check size={16} />
                        Copied {copied}
                    </div>
                )}
            </div>

            {/* ── 60/30/10 Visual Bar ────────────────────────────────────── */}
            <div className="mb-8">
                <div className="flex rounded-lg overflow-hidden" style={{ height: 40, boxShadow: "var(--shadow-sm)" }}>
                    <div style={{ width: "60%", background: base.hex }} title="Base 60%" aria-label="Base color — 60%" />
                    <div style={{ width: "30%", background: secondary.hex }} title="Secondary 30%" aria-label="Secondary color — 30%" />
                    <div style={{ width: "10%", background: accent.hex }} title="Accent 10%" aria-label="Accent color — 10%" />
                </div>
                <div className="flex text-xs font-medium mt-1.5" style={{ color: "hsl(var(--text-tertiary))" }}>
                    <span style={{ width: "60%" }}>Base 60%</span>
                    <span style={{ width: "30%" }}>Secondary 30%</span>
                    <span style={{ width: "10%", textAlign: "right" }}>Accent 10%</span>
                </div>
            </div>

            {/* ═══════════════════ Two-column layout ═══════════════════════ */}
            <div className="grid gap-6 mb-8" style={{ gridTemplateColumns: "1fr 1fr" }}>

                {/* ── Accessibility Panel ─────────────────────────────────── */}
                <div className="card" style={{ padding: "1.5rem" }}>
                    <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "1rem" }}>
                        <Eye size={16} style={{ verticalAlign: "middle", marginRight: 6 }} />
                        Accessibility Check
                    </h2>
                    <div className="flex flex-col gap-4">
                        {panelChecks.map(({ color, onLight, onDark, whiteOn, darkOn }) => (
                            <div key={color.role}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span
                                        className="inline-block rounded"
                                        style={{ width: 16, height: 16, background: color.hex, border: "1px solid hsl(var(--border-default))" }}
                                    />
                                    <span className="text-sm font-semibold">{color.label}</span>
                                </div>
                                <div className="grid gap-1.5" style={{ paddingLeft: 24 }}>
                                    {/* Text color on light bg */}
                                    <div className="flex items-center justify-between text-xs">
                                        <span style={{ color: "hsl(var(--text-secondary))" }}>
                                            <span style={{ color: color.hex, fontWeight: 700 }}>Text</span> on white
                                        </span>
                                        <ContrastBadge check={onLight} />
                                    </div>
                                    {/* Text color on dark bg */}
                                    <div className="flex items-center justify-between text-xs">
                                        <span style={{ color: "hsl(var(--text-secondary))" }}>
                                            <span style={{ color: color.hex, fontWeight: 700 }}>Text</span> on dark
                                        </span>
                                        <ContrastBadge check={onDark} />
                                    </div>
                                    {/* White text on this color bg */}
                                    <div className="flex items-center justify-between text-xs">
                                        <span style={{ color: "hsl(var(--text-secondary))" }}>
                                            White text on <span style={{ color: color.hex, fontWeight: 700 }}>this bg</span>
                                        </span>
                                        <ContrastBadge check={whiteOn} />
                                    </div>
                                    {/* Dark text on this color bg */}
                                    <div className="flex items-center justify-between text-xs">
                                        <span style={{ color: "hsl(var(--text-secondary))" }}>
                                            Dark text on <span style={{ color: color.hex, fontWeight: 700 }}>this bg</span>
                                        </span>
                                        <ContrastBadge check={darkOn} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Shape Guidance Panel ────────────────────────────────── */}
                <div className="card" style={{ padding: "1.5rem" }}>
                    <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "1rem" }}>
                        <SquareIcon size={16} style={{ verticalAlign: "middle", marginRight: 6 }} />
                        Shape Guidance
                    </h2>
                    <div
                        className="flex items-center gap-3 px-4 py-3 rounded-lg mb-4"
                        style={{
                            background: "hsl(var(--brand-primary) / 0.04)",
                            border: "1px solid hsl(var(--brand-primary) / 0.15)",
                        }}
                    >
                        {/* Shape Preview */}
                        <div className="flex items-center gap-2">
                            {palette.shapeGuidance.bias === "rounded" && (
                                <div style={{ width: 36, height: 36, borderRadius: 12, background: base.hex }} />
                            )}
                            {palette.shapeGuidance.bias === "sharp" && (
                                <div style={{ width: 36, height: 36, borderRadius: 3, background: base.hex }} />
                            )}
                            {palette.shapeGuidance.bias === "mixed" && (
                                <div style={{ width: 36, height: 36, borderRadius: 8, background: base.hex }} />
                            )}
                        </div>
                        <div>
                            <span className="text-sm font-bold capitalize" style={{ color: "hsl(var(--brand-primary))" }}>
                                {palette.shapeGuidance.bias} corners
                            </span>
                            <span className="text-xs ml-2 font-mono" style={{ color: "hsl(var(--text-tertiary))" }}>
                                border-radius: {palette.shapeGuidance.radiusToken}
                            </span>
                        </div>
                    </div>

                    <p className="text-sm mb-4" style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.65 }}>
                        {palette.shapeGuidance.reasoning}
                    </p>

                    <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
                        {palette.shapeGuidance.tips.map((tip, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "hsl(var(--text-secondary))" }}>
                                <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0" style={{ color: "hsl(var(--success))" }} />
                                {tip}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* LIVE PREVIEW                                                  */}
            {/* ══════════════════════════════════════════════════════════════ */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                        <MousePointer2 size={16} style={{ verticalAlign: "middle", marginRight: 6 }} />
                        Live Preview
                    </h2>
                    {/* Theme toggle */}
                    <div
                        className="flex rounded-lg overflow-hidden"
                        style={{ border: "1px solid hsl(var(--border-default))" }}
                    >
                        <button
                            onClick={() => setActivePreviewTab("light")}
                            className="text-xs font-medium px-3 py-1.5"
                            style={{
                                background: activePreviewTab === "light" ? "hsl(var(--brand-primary) / 0.08)" : "transparent",
                                color: activePreviewTab === "light" ? "hsl(var(--brand-primary))" : "hsl(var(--text-tertiary))",
                                border: "none",
                                cursor: "pointer",
                            }}
                        >
                            Light
                        </button>
                        <button
                            onClick={() => setActivePreviewTab("dark")}
                            className="text-xs font-medium px-3 py-1.5"
                            style={{
                                background: activePreviewTab === "dark" ? "hsl(var(--brand-primary) / 0.08)" : "transparent",
                                color: activePreviewTab === "dark" ? "hsl(var(--brand-primary))" : "hsl(var(--text-tertiary))",
                                border: "none",
                                cursor: "pointer",
                                borderLeft: "1px solid hsl(var(--border-default))",
                            }}
                        >
                            Dark
                        </button>
                    </div>
                </div>

                <div
                    className="rounded-xl overflow-hidden"
                    style={{
                        border: "1px solid hsl(var(--border-default))",
                        boxShadow: "var(--shadow-lg)",
                    }}
                >
                    {/* Preview — Hero Section */}
                    <div
                        style={{
                            background: previewBg,
                            padding: "2.5rem 2rem",
                        }}
                    >
                        {/* Nav bar mock */}
                        <div className="flex items-center justify-between mb-10">
                            <div className="flex items-center gap-2">
                                <div
                                    style={{
                                        width: 28,
                                        height: 28,
                                        background: base.hex,
                                        borderRadius: palette.shapeGuidance.bias === "rounded" ? 8 : palette.shapeGuidance.bias === "sharp" ? 3 : 6,
                                    }}
                                />
                                <span style={{ fontWeight: 700, fontSize: "0.875rem", color: previewText }}>
                                    YourBrand
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs" style={{ color: previewSubtext }}>Features</span>
                                <span className="text-xs" style={{ color: previewSubtext }}>Pricing</span>
                                <span
                                    className="text-xs font-semibold px-3 py-1.5"
                                    style={{
                                        background: accent.hex,
                                        color: "#fff",
                                        borderRadius: palette.shapeGuidance.bias === "rounded" ? 20 : palette.shapeGuidance.bias === "sharp" ? 3 : 6,
                                    }}
                                >
                                    Sign Up
                                </span>
                            </div>
                        </div>

                        {/* Hero */}
                        <div style={{ textAlign: "center", maxWidth: 500, margin: "0 auto" }}>
                            <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: previewText, marginBottom: 8, lineHeight: 1.3 }}>
                                Build better brands with <span style={{ color: base.hex }}>psychology</span>
                            </h3>
                            <p className="text-sm mb-6" style={{ color: previewSubtext, lineHeight: 1.6 }}>
                                Our platform helps you diagnose, design, and test brand changes that actually move your revenue metrics.
                            </p>
                            <div className="flex items-center justify-center gap-3">
                                <span
                                    className="text-sm font-semibold px-5 py-2.5 inline-block"
                                    style={{
                                        background: accent.hex,
                                        color: "#fff",
                                        borderRadius: palette.shapeGuidance.bias === "rounded" ? 999 : palette.shapeGuidance.bias === "sharp" ? 4 : 8,
                                        boxShadow: `0 4px 14px ${accent.hex}33`,
                                    }}
                                >
                                    Start Free Trial
                                </span>
                                <span
                                    className="text-sm font-semibold px-5 py-2.5 inline-block"
                                    style={{
                                        background: "transparent",
                                        color: base.hex,
                                        border: `1.5px solid ${base.hex}`,
                                        borderRadius: palette.shapeGuidance.bias === "rounded" ? 999 : palette.shapeGuidance.bias === "sharp" ? 4 : 8,
                                    }}
                                >
                                    Learn More
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Preview — Feature Cards (Secondary color background) */}
                    <div
                        style={{
                            background: activePreviewTab === "light"
                                ? `${secondary.hex}12`
                                : `${secondary.hex}18`,
                            padding: "2rem",
                            borderTop: `1px solid ${activePreviewTab === "light" ? "#e5e7eb" : "#1f2937"}`,
                        }}
                    >
                        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                            {["Diagnose", "Design", "Test"].map((title, i) => {
                                const cardBorder = i === 1 ? base.hex : activePreviewTab === "light" ? "#e5e7eb" : "#374151";
                                const cardBg = activePreviewTab === "light" ? "#ffffff" : "#1f2937";
                                const radius = palette.shapeGuidance.bias === "rounded" ? 14
                                    : palette.shapeGuidance.bias === "sharp" ? 4
                                        : 8;

                                return (
                                    <div
                                        key={title}
                                        style={{
                                            background: cardBg,
                                            border: `${i === 1 ? 2 : 1}px solid ${cardBorder}`,
                                            borderRadius: radius,
                                            padding: "1.25rem",
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 32,
                                                height: 32,
                                                borderRadius: radius / 2,
                                                background: i === 0 ? base.hex : i === 1 ? secondary.hex : accent.hex,
                                                marginBottom: 10,
                                                opacity: 0.9,
                                            }}
                                        />
                                        <div
                                            style={{
                                                fontWeight: 700,
                                                fontSize: "0.85rem",
                                                color: previewText,
                                                marginBottom: 4,
                                            }}
                                        >
                                            {title}
                                        </div>
                                        <div style={{ fontSize: "0.75rem", color: previewSubtext, lineHeight: 1.5 }}>
                                            A brief description of this feature and how it helps.
                                        </div>
                                        <div
                                            className="mt-3 text-xs font-medium"
                                            style={{ color: base.hex }}
                                        >
                                            Learn more →
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════ */}
            {/* TAILWIND EXPORT                                               */}
            {/* ══════════════════════════════════════════════════════════════ */}
            <div className="card mb-8" style={{ padding: "1.5rem", overflow: "hidden" }}>
                <div className="flex items-center justify-between mb-3">
                    <h2 style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                        Export — Tailwind Config
                    </h2>
                    <button
                        onClick={() => copyToClipboard(palette.tailwindSnippet)}
                        className="btn-secondary text-xs"
                        style={{ padding: "0.375rem 0.75rem", gap: "0.25rem" }}
                    >
                        {copied === palette.tailwindSnippet ? <Check size={13} /> : <Copy size={13} />}
                        {copied === palette.tailwindSnippet ? "Copied!" : "Copy Snippet"}
                    </button>
                </div>
                <pre
                    ref={snippetRef}
                    className="text-xs overflow-x-auto p-4 rounded-lg"
                    style={{
                        background: "hsl(var(--bg-secondary))",
                        color: "hsl(var(--text-secondary))",
                        border: "1px solid hsl(var(--border-default))",
                        fontFamily: "var(--font-mono)",
                        lineHeight: 1.7,
                        tabSize: 2,
                    }}
                >
                    {palette.tailwindSnippet}
                </pre>
            </div>

            {/* ── Back to Diagnostic CTA ────────────────────────────────── */}
            <div className="flex justify-between items-center mb-4">
                <Link
                    href={`/app/brands/${brandId}/diagnostic`}
                    className="btn-secondary text-sm"
                >
                    ← Back to Diagnostic
                </Link>
                <Link
                    href={`/app/brands/${brandId}/messaging`}
                    className="btn-primary text-sm"
                    style={{ gap: "0.375rem" }}
                >
                    Continue to Messaging Engine
                    <ArrowRight size={14} />
                </Link>
            </div>
        </div>
    );
}
