// app/app/brands/[brandId]/pricing-lab/page.tsx — Pricing Psychology Lab
"use client";

import { useState, useMemo, use, useEffect, useRef } from "react";
import Link from "next/link";
import {
    DollarSign,
    Sparkles,
    ArrowRight,
    CheckCircle2,
    XCircle,
    Star,
    Crown,
    Copy,
    Check,
    ChevronDown,
    ChevronUp,
    Info,
    Lightbulb,
    Code,
    Target,
    Shield,
} from "lucide-react";
import {
    generatePricing,
    BUSINESS_TYPES,
    type BusinessType,
    type PricingResult,
    type PricingTier,
} from "@/lib/pricing-psychology";

interface PageProps {
    params: Promise<{ brandId: string }>;
}

// ═══════════════════════════════════════════════════════════════════════
//  Sub-components
// ═══════════════════════════════════════════════════════════════════════

function RoleBadge({ role }: { role: PricingTier["role"] }) {
    const cfg = {
        decoy: {
            label: "Decoy",
            color: "hsl(var(--text-tertiary))",
            bg: "hsl(var(--bg-tertiary))",
            icon: <Target size={11} />,
            tip: "Deliberately under-featured to make the Target tier look like a better deal",
        },
        target: {
            label: "Target",
            color: "hsl(var(--success))",
            bg: "hsl(var(--success) / 0.08)",
            icon: <Star size={11} />,
            tip: "This is your actual target ARPA — the tier most users should choose",
        },
        anchor: {
            label: "Anchor",
            color: "hsl(var(--brand-primary))",
            bg: "hsl(var(--brand-primary) / 0.08)",
            icon: <Crown size={11} />,
            tip: "Sets a high price anchor that makes the Target tier feel reasonable",
        },
    }[role];

    return (
        <span
            className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: cfg.bg, color: cfg.color }}
            title={cfg.tip}
        >
            {cfg.icon}
            {cfg.label}
        </span>
    );
}

function FeatureRow({ name, included, highlight }: { name: string; included: boolean; highlight?: boolean }) {
    return (
        <li
            className="flex items-center gap-2 text-sm py-1.5"
            style={{
                color: included ? "hsl(var(--text-primary))" : "hsl(var(--text-tertiary))",
                fontWeight: highlight ? 600 : 400,
                opacity: included ? 1 : 0.5,
            }}
        >
            {included ? (
                <CheckCircle2
                    size={15}
                    style={{ color: highlight ? "hsl(var(--success))" : "hsl(var(--text-tertiary))", flexShrink: 0 }}
                />
            ) : (
                <XCircle size={15} style={{ color: "hsl(var(--border-default))", flexShrink: 0 }} />
            )}
            {name}
        </li>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Component
// ═══════════════════════════════════════════════════════════════════════

export default function PricingLabPage({ params }: PageProps) {
    const { brandId } = use(params);

    // ── State ─────────────────────────────────────────────────
    const [targetARPA, setTargetARPA] = useState(49);
    const [businessType, setBusinessType] = useState<BusinessType>("b2b_saas");
    const [generated, setGenerated] = useState(false);
    const [notesExpanded, setNotesExpanded] = useState(false);
    const [snippetExpanded, setSnippetExpanded] = useState(false);
    const [copied, setCopied] = useState<string | null>(null);
    const snippetRef = useRef<HTMLPreElement>(null);

    // ── Load defaults from localStorage ────────────────────────
    useEffect(() => {
        try {
            const data = localStorage.getItem("brandmind_current_brand");
            if (data) {
                const brand = JSON.parse(data);
                if (brand.industry === "ecommerce") setBusinessType("ecommerce");
                else if (brand.industry === "consumer_apps") setBusinessType("b2c");
            }
        } catch { /* ignore */ }
    }, []);

    // ── Generate ──────────────────────────────────────────────
    const result: PricingResult | null = useMemo(() => {
        if (!generated) return null;
        return generatePricing({ targetARPA, businessType });
    }, [generated, targetARPA, businessType]);

    function handleGenerate() {
        setGenerated(true);
    }

    function copyToClipboard(text: string, label?: string) {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(label ?? text);
            setTimeout(() => setCopied(null), 1800);
        });
    }

    // ═════════════════════════════════════════════════════════════
    //  Render
    // ═════════════════════════════════════════════════════════════

    return (
        <div className="animate-fade-in-up" style={{ maxWidth: 1060, margin: "0 auto" }}>
            {/* ── Header ───────────────────────────────────────────── */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                    <DollarSign size={22} style={{ color: "hsl(var(--brand-accent))" }} />
                    <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                        Pricing Psychology Lab
                    </h1>
                </div>
                <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))", maxWidth: 600 }}>
                    Generate a psychologically-optimized pricing table using anchoring, decoy positioning, and price-ending science.
                </p>
            </div>

            {/* ── Input Card ───────────────────────────────────────── */}
            <div className="card mb-6" style={{ padding: "1.5rem" }}>
                <div className="flex flex-col gap-5">
                    {/* Business Type */}
                    <div>
                        <label className="text-sm font-semibold mb-3 block" style={{ color: "hsl(var(--text-primary))" }}>
                            Business Type
                        </label>
                        <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                            {BUSINESS_TYPES.map((opt) => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => { setBusinessType(opt.value); setGenerated(false); }}
                                    className="flex items-center gap-2.5 px-4 py-3 rounded-lg text-left"
                                    style={{
                                        background: businessType === opt.value
                                            ? "hsl(var(--brand-primary) / 0.06)"
                                            : "hsl(var(--bg-secondary))",
                                        border: `1.5px solid ${businessType === opt.value
                                            ? "hsl(var(--brand-primary))"
                                            : "hsl(var(--border-default))"
                                            }`,
                                        cursor: "pointer",
                                        transition: "all var(--transition-fast)",
                                    }}
                                    aria-pressed={businessType === opt.value}
                                >
                                    <span style={{ fontSize: "1.2rem" }}>{opt.icon}</span>
                                    <span
                                        className="text-sm font-medium"
                                        style={{
                                            color: businessType === opt.value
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

                    {/* Target ARPA */}
                    <div>
                        <label htmlFor="arpa" className="text-sm font-semibold mb-1.5 block" style={{ color: "hsl(var(--text-primary))" }}>
                            Target ARPA <span className="text-xs font-normal" style={{ color: "hsl(var(--text-tertiary))" }}>(Average Revenue Per Account — monthly)</span>
                        </label>
                        <div className="flex items-center gap-3">
                            <div className="relative" style={{ maxWidth: 200 }}>
                                <span
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold"
                                    style={{ color: "hsl(var(--text-tertiary))" }}
                                >
                                    $
                                </span>
                                <input
                                    id="arpa"
                                    type="number"
                                    min={1}
                                    max={10000}
                                    step={1}
                                    value={targetARPA}
                                    onChange={(e) => { setTargetARPA(Math.max(1, Number(e.target.value))); setGenerated(false); }}
                                    className="input-field"
                                    style={{ paddingLeft: 24 }}
                                />
                            </div>
                            <input
                                type="range"
                                min={5}
                                max={500}
                                step={5}
                                value={targetARPA}
                                onChange={(e) => { setTargetARPA(Number(e.target.value)); setGenerated(false); }}
                                className="flex-1"
                                style={{ cursor: "pointer", accentColor: "hsl(var(--brand-primary))" }}
                                aria-label="ARPA slider"
                            />
                            <span className="text-sm font-mono" style={{ color: "hsl(var(--text-tertiary))", minWidth: 60, textAlign: "right" }}>
                                ${targetARPA}/mo
                            </span>
                        </div>
                    </div>

                    {/* Generate CTA */}
                    <button onClick={handleGenerate} className="btn-primary" style={{ alignSelf: "flex-start", padding: "0.75rem 1.5rem" }}>
                        <Sparkles size={16} />
                        {generated ? "Regenerate Pricing" : "Generate Pricing Table"}
                    </button>
                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════ */}
            {/*  OUTPUT                                                   */}
            {/* ══════════════════════════════════════════════════════════ */}

            {result && (
                <div className="animate-fade-in-up">
                    {/* ── Price Ending Advice ─────────────────────────────── */}
                    <div
                        className="rounded-xl px-5 py-3.5 mb-6 flex items-start gap-3"
                        style={{
                            background: "hsl(var(--brand-accent) / 0.04)",
                            border: "1px solid hsl(var(--brand-accent) / 0.15)",
                        }}
                    >
                        <Info size={18} className="flex-shrink-0 mt-0.5" style={{ color: "hsl(var(--brand-accent))" }} />
                        <div>
                            <span className="text-sm font-bold" style={{ color: "hsl(var(--brand-accent))" }}>
                                Price Ending: {result.priceEnding.style === "round" ? "Round numbers" : "Charm pricing (.99)"}
                            </span>
                            <p className="text-sm mt-1" style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.6 }}>
                                {result.priceEnding.reasoning}
                            </p>
                        </div>
                    </div>

                    {/* ── Pricing Cards ──────────────────────────────────── */}
                    <div
                        className="grid gap-5 mb-8"
                        style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
                    >
                        {result.tiers.map((tier) => (
                            <div
                                key={tier.name}
                                className="relative rounded-2xl overflow-hidden"
                                style={{
                                    border: tier.recommended
                                        ? "2px solid hsl(var(--brand-primary))"
                                        : "1px solid hsl(var(--border-default))",
                                    boxShadow: tier.recommended ? "var(--shadow-lg)" : "var(--shadow-sm)",
                                    background: "hsl(var(--bg-primary))",
                                    transform: tier.recommended ? "scale(1.03)" : "none",
                                    zIndex: tier.recommended ? 2 : 1,
                                    transition: "all var(--transition-normal)",
                                }}
                            >
                                {/* Badge */}
                                {tier.badge && (
                                    <div
                                        className="text-center text-xs font-bold py-1.5 uppercase tracking-wider"
                                        style={{
                                            background: tier.recommended
                                                ? "hsl(var(--brand-primary))"
                                                : "hsl(var(--brand-accent) / 0.1)",
                                            color: tier.recommended ? "white" : "hsl(var(--brand-accent))",
                                        }}
                                    >
                                        {tier.badge}
                                    </div>
                                )}

                                <div className="p-6">
                                    {/* Tier Name + Role */}
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>{tier.name}</h3>
                                        <RoleBadge role={tier.role} />
                                    </div>

                                    {/* Price */}
                                    <div className="mb-4">
                                        <span
                                            style={{
                                                fontSize: "2.5rem",
                                                fontWeight: 800,
                                                letterSpacing: "-0.04em",
                                                lineHeight: 1,
                                                color: "hsl(var(--text-primary))",
                                            }}
                                        >
                                            {tier.priceDisplay}
                                        </span>
                                        <span
                                            className="text-sm ml-1"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            {tier.billingNote}
                                        </span>
                                    </div>

                                    {/* Positioning */}
                                    <p
                                        className="text-sm mb-5"
                                        style={{
                                            color: "hsl(var(--text-secondary))",
                                            lineHeight: 1.6,
                                            minHeight: 48,
                                        }}
                                    >
                                        {tier.positioning}
                                    </p>

                                    {/* CTA Button */}
                                    <button
                                        className={tier.recommended ? "btn-primary w-full mb-5" : "btn-secondary w-full mb-5"}
                                        style={{
                                            justifyContent: "center",
                                            padding: "0.75rem",
                                        }}
                                    >
                                        {tier.recommended ? "Start free trial" : "Get started"}
                                    </button>

                                    {/* Features */}
                                    <ul className="list-none m-0 p-0 flex flex-col">
                                        {tier.features.map((f) => (
                                            <FeatureRow key={f.name} {...f} />
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Psychology Notes ────────────────────────────────── */}
                    <div className="card mb-6" style={{ padding: 0, overflow: "hidden" }}>
                        <button
                            onClick={() => setNotesExpanded(!notesExpanded)}
                            className="flex items-center justify-between w-full px-5 py-4 text-left"
                            style={{
                                background: "transparent",
                                border: "none",
                                cursor: "pointer",
                                color: "hsl(var(--text-primary))",
                            }}
                            aria-expanded={notesExpanded}
                        >
                            <span className="font-semibold text-sm flex items-center gap-2">
                                <Lightbulb size={16} style={{ color: "hsl(var(--warning))" }} />
                                Psychology Notes
                                <span className="text-xs font-normal" style={{ color: "hsl(var(--text-tertiary))" }}>
                                    — Why this pricing structure works
                                </span>
                            </span>
                            {notesExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>

                        {notesExpanded && (
                            <div
                                className="px-5 pb-5 animate-fade-in"
                                style={{
                                    borderTop: "1px solid hsl(var(--border-default))",
                                    paddingTop: "1.25rem",
                                }}
                            >
                                <ul className="flex flex-col gap-3 list-none m-0 p-0">
                                    {result.psychologyNotes.map((note, i) => (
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
                                                    marginTop: 2,
                                                    background: "hsl(var(--warning) / 0.1)",
                                                    color: "hsl(var(--warning))",
                                                }}
                                            >
                                                {i + 1}
                                            </span>
                                            <span dangerouslySetInnerHTML={{
                                                __html: note.replace(/\*\*(.*?)\*\*/g, "<strong style='color:hsl(var(--text-primary))'>$1</strong>"),
                                            }} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* ── Public Page Snippet ────────────────────────────── */}
                    <div className="card mb-8" style={{ padding: 0, overflow: "hidden" }}>
                        <button
                            onClick={() => setSnippetExpanded(!snippetExpanded)}
                            className="flex items-center justify-between w-full px-5 py-4 text-left"
                            style={{
                                background: "transparent",
                                border: "none",
                                cursor: "pointer",
                                color: "hsl(var(--text-primary))",
                            }}
                            aria-expanded={snippetExpanded}
                        >
                            <span className="font-semibold text-sm flex items-center gap-2">
                                <Code size={16} style={{ color: "hsl(var(--brand-primary))" }} />
                                Public Page Snippet
                                <span className="text-xs font-normal" style={{ color: "hsl(var(--text-tertiary))" }}>
                                    — Ready-to-use HTML for your /pricing page
                                </span>
                            </span>
                            <div className="flex items-center gap-2">
                                {snippetExpanded && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            copyToClipboard(result.publicPageSnippet, "snippet");
                                        }}
                                        className="btn-secondary text-xs"
                                        style={{ padding: "0.25rem 0.5rem", gap: "0.25rem" }}
                                    >
                                        {copied === "snippet" ? <Check size={12} /> : <Copy size={12} />}
                                        {copied === "snippet" ? "Copied!" : "Copy"}
                                    </button>
                                )}
                                {snippetExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                            </div>
                        </button>

                        {snippetExpanded && (
                            <div
                                className="animate-fade-in"
                                style={{ borderTop: "1px solid hsl(var(--border-default))" }}
                            >
                                <pre
                                    ref={snippetRef}
                                    className="text-xs overflow-x-auto p-5 m-0"
                                    style={{
                                        background: "hsl(var(--bg-secondary))",
                                        color: "hsl(var(--text-secondary))",
                                        fontFamily: "var(--font-mono)",
                                        lineHeight: 1.7,
                                        tabSize: 2,
                                    }}
                                >
                                    {result.publicPageSnippet}
                                </pre>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ── Default state before generation ───────────────────── */}
            {!generated && (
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
                        <DollarSign size={32} style={{ color: "hsl(var(--brand-accent))" }} />
                    </div>
                    <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 6 }}>
                        Pricing psychology in seconds
                    </h2>
                    <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))", maxWidth: 420, margin: "0 auto" }}>
                        Enter your target ARPA and business type above, then click <strong>Generate</strong> to build a behaviorally-optimized pricing table with anchoring, decoy, and price-ending science.
                    </p>
                </div>
            )}

            {/* ── Navigation ────────────────────────────────────────── */}
            <div className="flex justify-between items-center mt-6 mb-4">
                <Link
                    href={`/app/brands/${brandId}/messaging`}
                    className="btn-secondary text-sm"
                >
                    ← Back to Messaging Engine
                </Link>
                <Link
                    href={`/app/brands/${brandId}/diagnostic`}
                    className="btn-primary text-sm"
                    style={{ gap: "0.375rem" }}
                >
                    View Full Diagnostic
                    <ArrowRight size={14} />
                </Link>
            </div>

            {/* ── Copied toast ──────────────────────────────────────── */}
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
                    Copied to clipboard
                </div>
            )}
        </div>
    );
}
