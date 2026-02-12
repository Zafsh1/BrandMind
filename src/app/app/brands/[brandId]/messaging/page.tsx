// app/app/brands/[brandId]/messaging/page.tsx — Messaging Engine
"use client";

import { useState, useEffect, useMemo, useCallback, use } from "react";
import Link from "next/link";
import {
    MessageSquare,
    Copy,
    Check,
    ArrowRight,
    Sparkles,
    ChevronDown,
    ChevronUp,
    AlertTriangle,
    Brain,
    Type,
    LayoutList,
    DollarSign,
    RefreshCw,
} from "lucide-react";
import {
    generateAllPersonas,
    ALL_PERSONAS,
    PERSONAS,
    type Persona,
    type MessagingInput,
    type MessagingOutput,
} from "@/lib/messaging-engine";
import { CATEGORY_LABELS } from "@/lib/brand-diagnostic";
import { industryOptions, kpiOptions } from "@/config/industries";
import type { Industry, PrimaryKPI, Brand } from "@/types";

interface PageProps {
    params: Promise<{ brandId: string }>;
}

// ═══════════════════════════════════════════════════════════════════════
//  CopyButton — inline copy-to-clipboard
// ═══════════════════════════════════════════════════════════════════════

function CopyButton({ text, label }: { text: string; label?: string }) {
    const [copied, setCopied] = useState(false);

    function handleCopy() {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        });
    }

    return (
        <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md"
            style={{
                background: copied ? "hsl(var(--success) / 0.08)" : "hsl(var(--bg-tertiary))",
                color: copied ? "hsl(var(--success))" : "hsl(var(--text-tertiary))",
                border: "none",
                cursor: "pointer",
                transition: "all var(--transition-fast)",
            }}
            aria-label={`Copy ${label ?? "text"}`}
        >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied" : "Copy"}
        </button>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  CopyBlock — styled text block with copy button
// ═══════════════════════════════════════════════════════════════════════

function CopyBlock({
    label,
    icon: Icon,
    children,
    fullText,
    accent,
}: {
    label: string;
    icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
    children: React.ReactNode;
    fullText: string;
    accent?: string;
}) {
    return (
        <div
            className="rounded-xl overflow-hidden animate-fade-in"
            style={{
                border: "1px solid hsl(var(--border-default))",
                boxShadow: "var(--shadow-sm)",
            }}
        >
            {/* Header */}
            <div
                className="flex items-center justify-between px-4 py-2.5"
                style={{
                    background: "hsl(var(--bg-secondary))",
                    borderBottom: "1px solid hsl(var(--border-default))",
                }}
            >
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide" style={{ color: accent ?? "hsl(var(--text-tertiary))" }}>
                    <Icon size={14} />
                    {label}
                </span>
                <CopyButton text={fullText} label={label} />
            </div>
            {/* Content */}
            <div className="p-5" style={{ background: "hsl(var(--bg-primary))" }}>
                {children}
            </div>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Component
// ═══════════════════════════════════════════════════════════════════════

export default function MessagingPage({ params }: PageProps) {
    const { brandId } = use(params);

    // ── State ───────────────────────────────────────────────────
    const [input, setInput] = useState<MessagingInput>({
        brandName: "",
        industry: "",
        primaryKPI: "",
        brandValues: "",
        toneOfVoice: "",
        targetAudience: "",
    });
    const [activePersona, setActivePersona] = useState<Persona>("founder");
    const [diagnosticScore, setDiagnosticScore] = useState<number | null>(null);
    const [diagnosticGaps, setDiagnosticGaps] = useState<string[]>([]);
    const [generated, setGenerated] = useState(false);
    const [contextExpanded, setContextExpanded] = useState(false);

    // ── Load brand + diagnostic data from localStorage ──────────
    useEffect(() => {
        try {
            const brandData = localStorage.getItem("brandmind_current_brand");
            if (brandData) {
                const brand: Brand = JSON.parse(brandData);
                setInput((prev) => ({
                    ...prev,
                    brandName: brand.name ?? prev.brandName,
                    industry: brand.industry ?? prev.industry,
                    primaryKPI: brand.primaryKPI ?? prev.primaryKPI,
                }));
                if (brand.diagnosticScore != null) {
                    setDiagnosticScore(brand.diagnosticScore);
                }
            }
        } catch { /* ignore */ }

        // Load diagnostic gaps if stored
        try {
            const diag = localStorage.getItem("brandmind_diagnostic_result");
            if (diag) {
                const parsed = JSON.parse(diag);
                if (Array.isArray(parsed.gaps)) {
                    setDiagnosticGaps(parsed.gaps.map((g: { title: string }) => g.title).slice(0, 3));
                }
            }
        } catch { /* ignore */ }
    }, [brandId]);

    // ── Helpers ─────────────────────────────────────────────────
    const updateField = useCallback(
        <K extends keyof MessagingInput>(key: K, value: MessagingInput[K]) => {
            setInput((prev) => ({ ...prev, [key]: value }));
        },
        []
    );

    // ── Generate all 3 personas at once ─────────────────────────
    const allOutputs = useMemo(() => {
        if (!generated) return null;
        return generateAllPersonas(input);
    }, [generated, input]);

    const activeOutput: MessagingOutput | null = allOutputs?.[activePersona] ?? null;

    function handleGenerate() {
        setGenerated(true);
    }

    function handleRegenerate() {
        setGenerated(false);
        setTimeout(() => setGenerated(true), 50);
    }

    // ── Score color helper ──────────────────────────────────────
    function scoreColor(score: number): string {
        if (score >= 80) return "hsl(var(--success))";
        if (score >= 60) return "hsl(var(--brand-primary))";
        if (score >= 40) return "hsl(var(--warning))";
        return "hsl(var(--error))";
    }

    // ═════════════════════════════════════════════════════════════
    //  Render
    // ═════════════════════════════════════════════════════════════
    return (
        <div className="animate-fade-in-up" style={{ maxWidth: 900, margin: "0 auto" }}>
            {/* ── Page Header ──────────────────────────────────────── */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                    <MessageSquare size={22} style={{ color: "hsl(var(--brand-accent))" }} />
                    <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                        Messaging Engine
                    </h1>
                </div>
                <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))", maxWidth: 600 }}>
                    Generate persona-targeted copy blocks for your homepage, &ldquo;Why Us&rdquo; section, and pricing page — using the Pain → Outcome → Proof framework.
                </p>
            </div>

            {/* ── Diagnostic Summary (read-only) ────────────────────── */}
            {diagnosticScore !== null && (
                <div
                    className="card mb-6 flex items-center gap-5 animate-fade-in"
                    style={{
                        padding: "1rem 1.25rem",
                        background: "hsl(var(--bg-secondary) / 0.6)",
                    }}
                >
                    <div className="flex items-center gap-3">
                        <Brain size={20} style={{ color: "hsl(var(--brand-primary))" }} />
                        <div>
                            <span className="text-xs font-medium" style={{ color: "hsl(var(--text-tertiary))" }}>Brand Score</span>
                            <div className="flex items-baseline gap-1.5">
                                <span
                                    style={{
                                        fontSize: "1.5rem",
                                        fontWeight: 800,
                                        letterSpacing: "-0.03em",
                                        color: scoreColor(diagnosticScore),
                                    }}
                                >
                                    {diagnosticScore}
                                </span>
                                <span className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>/100</span>
                            </div>
                        </div>
                    </div>

                    {diagnosticGaps.length > 0 && (
                        <div style={{ borderLeft: "1px solid hsl(var(--border-default))", paddingLeft: 16 }}>
                            <span className="text-xs font-medium flex items-center gap-1 mb-1" style={{ color: "hsl(var(--warning))" }}>
                                <AlertTriangle size={12} /> Top Gaps
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                                {diagnosticGaps.map((gap) => (
                                    <span
                                        key={gap}
                                        className="text-xs px-2 py-0.5 rounded-full"
                                        style={{
                                            background: "hsl(var(--warning) / 0.08)",
                                            color: "hsl(var(--warning))",
                                        }}
                                    >
                                        {gap}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <Link
                        href={`/app/brands/${brandId}/diagnostic`}
                        className="ml-auto text-xs font-medium no-underline"
                        style={{ color: "hsl(var(--brand-primary))" }}
                    >
                        View full report →
                    </Link>
                </div>
            )}

            {/* ── Brand Context (input form) ────────────────────────── */}
            <div className="card mb-6" style={{ padding: 0, overflow: "hidden" }}>
                <button
                    onClick={() => setContextExpanded(!contextExpanded)}
                    className="flex items-center justify-between w-full px-5 py-4 text-left"
                    style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "hsl(var(--text-primary))",
                    }}
                    aria-expanded={contextExpanded}
                >
                    <span className="font-semibold text-sm">
                        <Sparkles size={16} style={{ verticalAlign: "middle", marginRight: 6, color: "hsl(var(--brand-accent))" }} />
                        Brand Context
                        <span className="text-xs ml-2 font-normal" style={{ color: "hsl(var(--text-tertiary))" }}>
                            {input.brandName ? `${input.brandName} — ${input.industry || "General"}` : "Configure before generating"}
                        </span>
                    </span>
                    {contextExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {contextExpanded && (
                    <div
                        className="px-5 pb-5 flex flex-col gap-4 animate-fade-in"
                        style={{
                            borderTop: "1px solid hsl(var(--border-default))",
                            paddingTop: "1.25rem",
                        }}
                    >
                        <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
                            {/* Brand Name */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="msg-brand" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                    Brand Name
                                </label>
                                <input
                                    id="msg-brand"
                                    type="text"
                                    value={input.brandName}
                                    onChange={(e) => updateField("brandName", e.target.value)}
                                    className="input-field"
                                    placeholder="Your Brand"
                                />
                            </div>

                            {/* Industry */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="msg-industry" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                    Industry
                                </label>
                                <select
                                    id="msg-industry"
                                    value={input.industry}
                                    onChange={(e) => updateField("industry", e.target.value as Industry | "")}
                                    className="input-field"
                                    style={{ cursor: "pointer" }}
                                >
                                    <option value="">General</option>
                                    {industryOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Primary KPI */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="msg-kpi" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                    Primary KPI
                                </label>
                                <select
                                    id="msg-kpi"
                                    value={input.primaryKPI}
                                    onChange={(e) => updateField("primaryKPI", e.target.value as PrimaryKPI | "")}
                                    className="input-field"
                                    style={{ cursor: "pointer" }}
                                >
                                    <option value="">Select KPI</option>
                                    {kpiOptions.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Tone of Voice */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="msg-tone" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                    Tone of Voice
                                </label>
                                <input
                                    id="msg-tone"
                                    type="text"
                                    value={input.toneOfVoice}
                                    onChange={(e) => updateField("toneOfVoice", e.target.value)}
                                    className="input-field"
                                    placeholder="e.g., Professional & approachable"
                                />
                            </div>
                        </div>

                        {/* Brand Values */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="msg-values" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Brand Values
                            </label>
                            <input
                                id="msg-values"
                                type="text"
                                value={input.brandValues}
                                onChange={(e) => updateField("brandValues", e.target.value)}
                                className="input-field"
                                placeholder="e.g., Innovation, Trust, Simplicity"
                            />
                        </div>

                        {/* Target Audience */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="msg-audience" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Target Audience
                            </label>
                            <input
                                id="msg-audience"
                                type="text"
                                value={input.targetAudience}
                                onChange={(e) => updateField("targetAudience", e.target.value)}
                                className="input-field"
                                placeholder="e.g., B2B SaaS founders, 10-50 employees"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* ──────────────────────────────────────────────────────── */}
            {/*  Generate / Persona Tabs / Output                       */}
            {/* ──────────────────────────────────────────────────────── */}

            {!generated ? (
                /* ── Generate CTA ─────────────────────────────────────── */
                <div
                    className="card text-center py-16 animate-scale-in"
                    style={{
                        background: "linear-gradient(135deg, hsl(var(--brand-accent) / 0.03), hsl(var(--brand-primary) / 0.03))",
                    }}
                >
                    <div
                        className="mx-auto mb-4 flex items-center justify-center rounded-full"
                        style={{
                            width: 72,
                            height: 72,
                            background: "hsl(var(--brand-accent) / 0.08)",
                        }}
                    >
                        <MessageSquare size={32} style={{ color: "hsl(var(--brand-accent))" }} />
                    </div>
                    <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 6 }}>
                        Ready to generate copy?
                    </h2>
                    <p className="text-sm mb-6" style={{ color: "hsl(var(--text-tertiary))", maxWidth: 400, margin: "0 auto 1.5rem" }}>
                        BrandMind will create homepage hero, &ldquo;Why Us&rdquo; bullets, and pricing page intro — adapted for Founder, CMO, and CFO personas.
                    </p>
                    <button onClick={handleGenerate} className="btn-primary" style={{ padding: "0.875rem 2rem", fontSize: "1rem" }}>
                        <Sparkles size={18} />
                        Generate Messaging
                        <ArrowRight size={16} />
                    </button>
                </div>
            ) : (
                /* ── Persona Tabs + Output ────────────────────────────── */
                <div className="animate-fade-in-up">
                    {/* Persona Switcher */}
                    <div className="flex items-center justify-between mb-5">
                        <div
                            className="flex rounded-xl overflow-hidden"
                            role="tablist"
                            aria-label="Select persona"
                            style={{
                                border: "1px solid hsl(var(--border-default))",
                                background: "hsl(var(--bg-secondary))",
                            }}
                        >
                            {ALL_PERSONAS.map((p) => {
                                const profile = PERSONAS[p];
                                const isActive = activePersona === p;
                                return (
                                    <button
                                        key={p}
                                        role="tab"
                                        aria-selected={isActive}
                                        onClick={() => setActivePersona(p)}
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
                                        style={{
                                            background: isActive ? "hsl(var(--bg-primary))" : "transparent",
                                            color: isActive ? "hsl(var(--brand-primary))" : "hsl(var(--text-tertiary))",
                                            border: "none",
                                            cursor: "pointer",
                                            transition: "all var(--transition-fast)",
                                            boxShadow: isActive ? "var(--shadow-sm)" : "none",
                                            borderRight: "1px solid hsl(var(--border-default))",
                                        }}
                                    >
                                        <span>{profile.icon}</span>
                                        <span className="hidden sm:inline">{profile.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <button onClick={handleRegenerate} className="btn-secondary text-xs" style={{ gap: "0.375rem" }}>
                            <RefreshCw size={13} />
                            Regenerate
                        </button>
                    </div>

                    {/* Persona Info Bar */}
                    {activeOutput && (
                        <div
                            className="rounded-xl px-5 py-3 mb-6 flex items-center gap-4 flex-wrap animate-fade-in"
                            style={{
                                background: "hsl(var(--brand-primary) / 0.03)",
                                border: "1px solid hsl(var(--brand-primary) / 0.1)",
                            }}
                        >
                            <span style={{ fontSize: "1.5rem" }}>{PERSONAS[activePersona].icon}</span>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-bold" style={{ color: "hsl(var(--text-primary))" }}>
                                    {PERSONAS[activePersona].label}
                                </div>
                                <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                    {PERSONAS[activePersona].description}
                                </div>
                            </div>
                            <div className="flex gap-4 text-xs" style={{ color: "hsl(var(--text-secondary))" }}>
                                <div>
                                    <span className="font-semibold">Focus: </span>
                                    {PERSONAS[activePersona].focus}
                                </div>
                                <div>
                                    <span className="font-semibold">Tone: </span>
                                    {PERSONAS[activePersona].tone}
                                </div>
                            </div>
                            {/* Emotional vs Rational bar */}
                            <div className="flex flex-col items-end gap-0.5" style={{ minWidth: 110 }}>
                                <span className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                    {Math.round(PERSONAS[activePersona].emotionalRatio * 100)}% emotional
                                </span>
                                <div className="flex rounded-full overflow-hidden" style={{ width: 110, height: 6 }}>
                                    <div
                                        style={{
                                            width: `${PERSONAS[activePersona].emotionalRatio * 100}%`,
                                            background: "hsl(var(--brand-accent))",
                                            transition: "width 300ms ease",
                                        }}
                                    />
                                    <div
                                        style={{
                                            flex: 1,
                                            background: "hsl(var(--brand-primary))",
                                        }}
                                    />
                                </div>
                                <div className="flex justify-between w-full text-xs" style={{ color: "hsl(var(--text-tertiary))", fontSize: "0.6rem" }}>
                                    <span>Emotional</span>
                                    <span>Rational</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Generated Copy Blocks ────────────────────────── */}
                    {activeOutput && (
                        <div className="flex flex-col gap-5 mb-8">
                            {/* Hero Block */}
                            <CopyBlock
                                label="Homepage Hero"
                                icon={Type}
                                fullText={`${activeOutput.hero.headline}\n\n${activeOutput.hero.subheadline}\n\n${activeOutput.hero.cta}`}
                                accent="hsl(var(--brand-primary))"
                            >
                                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.3, marginBottom: 8, letterSpacing: "-0.02em" }}>
                                    {activeOutput.hero.headline}
                                </h3>
                                <p className="text-sm mb-4" style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.7 }}>
                                    {activeOutput.hero.subheadline}
                                </p>
                                <span
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg"
                                    style={{
                                        background: "hsl(var(--brand-primary))",
                                        color: "white",
                                        boxShadow: "var(--shadow-sm)",
                                    }}
                                >
                                    {activeOutput.hero.cta}
                                </span>
                            </CopyBlock>

                            {/* Why Us Block */}
                            <CopyBlock
                                label={`"Why Us" Section`}
                                icon={LayoutList}
                                fullText={`${activeOutput.whyUs.intro}\n\n• ${activeOutput.whyUs.bullets[0]}\n• ${activeOutput.whyUs.bullets[1]}\n• ${activeOutput.whyUs.bullets[2]}`}
                                accent="hsl(var(--brand-secondary))"
                            >
                                <p className="text-sm font-medium mb-4" style={{ color: "hsl(var(--text-primary))", lineHeight: 1.7 }}>
                                    {activeOutput.whyUs.intro}
                                </p>
                                <ul className="flex flex-col gap-3 list-none m-0 p-0">
                                    {activeOutput.whyUs.bullets.map((bullet, i) => (
                                        <li
                                            key={i}
                                            className="flex items-start gap-3 text-sm"
                                            style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.65 }}
                                        >
                                            <span
                                                className="flex items-center justify-center rounded-full text-xs font-bold flex-shrink-0"
                                                style={{
                                                    width: 22,
                                                    height: 22,
                                                    marginTop: 1,
                                                    background: "hsl(var(--brand-secondary) / 0.1)",
                                                    color: "hsl(var(--brand-secondary))",
                                                }}
                                            >
                                                {i + 1}
                                            </span>
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </CopyBlock>

                            {/* Pricing Intro Block */}
                            <CopyBlock
                                label="Pricing Page Intro"
                                icon={DollarSign}
                                fullText={`${activeOutput.pricingIntro.headline}\n\n${activeOutput.pricingIntro.body}`}
                                accent="hsl(var(--brand-accent))"
                            >
                                <h3 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 6, letterSpacing: "-0.01em" }}>
                                    {activeOutput.pricingIntro.headline}
                                </h3>
                                <p className="text-sm" style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.7 }}>
                                    {activeOutput.pricingIntro.body}
                                </p>
                            </CopyBlock>
                        </div>
                    )}

                    {/* ── Copy All button ───────────────────────────────── */}
                    {activeOutput && (
                        <div
                            className="flex items-center justify-between px-5 py-3 rounded-xl mb-8"
                            style={{
                                background: "hsl(var(--bg-secondary))",
                                border: "1px solid hsl(var(--border-default))",
                            }}
                        >
                            <span className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                                Generated for <strong style={{ color: "hsl(var(--text-primary))" }}>{PERSONAS[activePersona].label}</strong> persona
                            </span>
                            <CopyButton
                                text={[
                                    "=== HOMEPAGE HERO ===",
                                    activeOutput.hero.headline,
                                    activeOutput.hero.subheadline,
                                    `CTA: ${activeOutput.hero.cta}`,
                                    "",
                                    '=== "WHY US" SECTION ===',
                                    activeOutput.whyUs.intro,
                                    ...activeOutput.whyUs.bullets.map((b) => `• ${b}`),
                                    "",
                                    "=== PRICING PAGE INTRO ===",
                                    activeOutput.pricingIntro.headline,
                                    activeOutput.pricingIntro.body,
                                ].join("\n")}
                                label="all messaging"
                            />
                        </div>
                    )}
                </div>
            )}

            {/* ── Navigation ────────────────────────────────────────── */}
            <div className="flex justify-between items-center mt-6 mb-4">
                <Link
                    href={`/app/brands/${brandId}/visual-lab`}
                    className="btn-secondary text-sm"
                >
                    ← Back to Color Lab
                </Link>
                <Link
                    href={`/app/brands/${brandId}/pricing-lab`}
                    className="btn-primary text-sm"
                    style={{ gap: "0.375rem" }}
                >
                    Continue to Pricing Lab
                    <ArrowRight size={14} />
                </Link>
            </div>
        </div>
    );
}
