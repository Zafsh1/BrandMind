// app/app/brands/[brandId]/diagnostic/page.tsx — Full Brand Diagnostic Module
"use client";

import { useState, useEffect, useCallback, use } from "react";
import Link from "next/link";
import {
    Brain,
    Sparkles,
    ArrowRight,
    Loader2,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
    Palette,
    MessageSquare,
    DollarSign,
    FlaskConical,
    RotateCcw,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import {
    runDiagnostic,
    createEmptyDiagnosticInput,
    CATEGORY_LABELS,
    CATEGORY_COLORS,
    type DiagnosticInput,
    type DiagnosticResult,
} from "@/lib/brand-diagnostic";
import { scanBrandWebsite } from "@/lib/ai-scanner";
import { industryOptions, kpiOptions } from "@/config/industries";
import { ScoreGauge } from "@/components/diagnostic/ScoreGauge";
import { GapCard } from "@/components/diagnostic/GapCard";
import { CategoryBar } from "@/components/diagnostic/CategoryBar";
import type { Brand } from "@/types";

interface PageProps {
    params: Promise<{ brandId: string }>;
}

// ── Messaging framework options ──────────────────────────────────────
const messagingFrameworkOptions = [
    { value: "pain_outcome_proof" as const, label: "Pain → Outcome → Proof", desc: "Lead with the problem, show the result, prove it" },
    { value: "feature_first" as const, label: "Feature-first", desc: "Lead with what the product does" },
    { value: "story_led" as const, label: "Story-led", desc: "Lead with a narrative or founding story" },
    { value: "none" as const, label: "No framework", desc: "No consistent approach to copy" },
];

// ── Module CTA tiles ─────────────────────────────────────────────────
const moduleTiles = [
    {
        icon: Palette,
        title: "Color & Shape Lab",
        description: "Generate psychologically-informed palettes",
        href: "visual-lab",
        color: "var(--brand-secondary)",
    },
    {
        icon: MessageSquare,
        title: "Messaging Engine",
        description: "Create pain → outcome → proof copy",
        href: "messaging",
        color: "var(--brand-accent)",
    },
    {
        icon: DollarSign,
        title: "Pricing Psychology",
        description: "Design anchored multi-tier pricing",
        href: "pricing-lab",
        color: "var(--brand-primary)",
    },
    {
        icon: FlaskConical,
        title: "A/B Experiments",
        description: "Run trustworthy brand experiments",
        href: "experiments",
        color: "var(--info)",
    },
];

// ═══════════════════════════════════════════════════════════════════════
//  Component
// ═══════════════════════════════════════════════════════════════════════

export default function DiagnosticPage({ params }: PageProps) {
    const { brandId } = use(params);
    const { user } = useAuth();

    // ── State ───────────────────────────────────────────────────────
    const [brand, setBrand] = useState<Brand | null>(null);
    const [input, setInput] = useState<DiagnosticInput>(createEmptyDiagnosticInput());
    const [result, setResult] = useState<DiagnosticResult | null>(null);
    const [phase, setPhase] = useState<"form" | "running" | "results">("form");
    const [scanUrl, setScanUrl] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [formExpanded, setFormExpanded] = useState(true);

    // Hydrate brand data from localStorage
    useEffect(() => {
        try {
            const data = localStorage.getItem("brandmind_current_brand");
            if (data) {
                const parsed: Brand = JSON.parse(data);
                setBrand(parsed);
                setInput((prev) => ({
                    ...prev,
                    brandName: parsed.name ?? prev.brandName,
                    industry: parsed.industry ?? prev.industry,
                    primaryKPI: parsed.primaryKPI ?? prev.primaryKPI,
                    logoUrl: parsed.assets?.logoUrl ?? prev.logoUrl,
                    websiteUrl: parsed.assets?.websiteUrl ?? prev.websiteUrl,
                }));
            }
        } catch {
            // ignore
        }
    }, [brandId]);

    // ── Helpers ─────────────────────────────────────────────────────
    const updateField = useCallback(
        <K extends keyof DiagnosticInput>(key: K, value: DiagnosticInput[K]) => {
            setInput((prev) => ({ ...prev, [key]: value }));
        },
        []
    );

    const updateCompetitor = useCallback((index: number, value: string) => {
        setInput((prev) => {
            const updated = [...prev.competitors];
            updated[index] = value;
            return { ...prev, competitors: updated };
        });
    }, []);

    // ── Run diagnostic ─────────────────────────────────────────────
    function handleRun() {
        setPhase("running");
        setProgress(0);

        // Simulated progress
        let current = 0;
        const interval = setInterval(() => {
            current += Math.random() * 12 + 4;
            if (current >= 100) {
                clearInterval(interval);
                setProgress(100);

                // Run the actual computation
                const diagnosticResult = runDiagnostic(input);
                setResult(diagnosticResult);

                // Persist score back to brand
                if (brand) {
                    const updatedBrand = { ...brand, diagnosticScore: diagnosticResult.overallScore };
                    setBrand(updatedBrand);
                    localStorage.setItem("brandmind_current_brand", JSON.stringify(updatedBrand));
                }

                setTimeout(() => setPhase("results"), 400);
            } else {
                setProgress(current);
            }
        }, 180);
    }

    function handleRestart() {
        setResult(null);
        setPhase("form");
        setFormExpanded(true);
    }

    // ── AI Scan Handler ─────────────────────────────────────────────
    async function handleAiScan() {
        if (!scanUrl) return;
        setIsScanning(true);
        setPhase("running");
        setProgress(10); // Start

        try {
            // Simulated interim progress
            const interval = setInterval(() => {
                setProgress((p) => Math.min(p + 5, 90));
            }, 800);

            const aiResult = await scanBrandWebsite(scanUrl);

            clearInterval(interval);
            setProgress(100);

            if (aiResult) {
                setResult(aiResult);

                // Also pre-fill the form inputs just in case user wants to see them
                setInput(prev => ({
                    ...prev,
                    websiteUrl: scanUrl,
                    // We could map more fields if AI returns them, but for now we trust the Result object
                }));

                // Update brand score
                if (brand) {
                    const updatedBrand = { ...brand, diagnosticScore: aiResult.overallScore };
                    setBrand(updatedBrand);
                    localStorage.setItem("brandmind_current_brand", JSON.stringify(updatedBrand));
                }

                setTimeout(() => {
                    setPhase("results");
                    setIsScanning(false);
                }, 500);
            } else {
                // Fallback or error
                setPhase("form");
                setIsScanning(false);
                alert("Could not analyze the website. Please check the URL.");
            }
        } catch (err) {
            console.error(err);
            setPhase("form");
            setIsScanning(false);
            alert("Analysis failed. Please try manual entry.");
        }
    }

    // ═════════════════════════════════════════════════════════════════
    //  RUNNING PHASE
    // ═════════════════════════════════════════════════════════════════
    if (phase === "running") {
        return (
            <div className="flex flex-col items-center justify-center animate-fade-in" style={{ minHeight: "60vh" }}>
                <div
                    className="flex items-center justify-center rounded-full mb-6"
                    style={{
                        width: 88,
                        height: 88,
                        background: "linear-gradient(135deg, hsl(var(--brand-primary) / 0.1), hsl(var(--brand-secondary) / 0.1))",
                    }}
                >
                    <Brain size={40} className="animate-pulse" style={{ color: "hsl(var(--brand-primary))" }} />
                </div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
                    Analyzing Brand Psychology
                </h2>
                <p className="text-sm mb-8" style={{ color: "hsl(var(--text-tertiary))", maxWidth: 420, textAlign: "center" }}>
                    Evaluating {brand?.name ?? "your brand"}&apos;s visual identity, messaging clarity, pricing psychology, and trust signals
                </p>

                {/* Steps progress */}
                <div className="flex flex-col gap-3 mb-8" style={{ width: 320, maxWidth: "100%" }}>
                    {[
                        { label: "Visual Identity", threshold: 20 },
                        { label: "Messaging Framework", threshold: 40 },
                        { label: "Pricing Psychology", threshold: 65 },
                        { label: "Trust & Social Proof", threshold: 85 },
                    ].map((step) => (
                        <div key={step.label} className="flex items-center gap-2.5">
                            <div
                                className="flex items-center justify-center rounded-full"
                                style={{
                                    width: 22,
                                    height: 22,
                                    background: progress > step.threshold ? "hsl(var(--success))" : "hsl(var(--border-default))",
                                    transition: "all 300ms ease",
                                    flexShrink: 0,
                                }}
                            >
                                {progress > step.threshold && <CheckCircle2 size={14} color="white" />}
                            </div>
                            <span
                                className="text-sm"
                                style={{
                                    color: progress > step.threshold ? "hsl(var(--text-primary))" : "hsl(var(--text-tertiary))",
                                    transition: "color 300ms ease",
                                }}
                            >
                                {step.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Progress bar */}
                <div
                    className="rounded-full overflow-hidden"
                    style={{ width: 320, maxWidth: "100%", height: 6, background: "hsl(var(--border-default))" }}
                >
                    <div
                        className="h-full rounded-full"
                        style={{
                            width: `${Math.min(progress, 100)}%`,
                            background: "linear-gradient(90deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                            transition: "width 200ms ease-out",
                        }}
                    />
                </div>
                <span className="text-xs font-medium mt-2" style={{ color: "hsl(var(--text-tertiary))" }}>
                    {Math.min(Math.round(progress), 100)}%
                </span>
            </div>
        );
    }

    // ═════════════════════════════════════════════════════════════════
    //  RESULTS PHASE
    // ═════════════════════════════════════════════════════════════════
    if (phase === "results" && result) {
        return (
            <div className="animate-fade-in-up" style={{ maxWidth: 960, margin: "0 auto" }}>
                {/* Page Header */}
                <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Brain size={22} style={{ color: "hsl(var(--brand-primary))" }} />
                            <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                                Brand Diagnostic Report
                            </h1>
                        </div>
                        <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                            {brand?.name ?? "Your Brand"} · Generated {new Date(result.generatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </p>
                    </div>
                    <button onClick={handleRestart} className="btn-secondary text-sm" style={{ gap: "0.375rem" }}>
                        <RotateCcw size={15} />
                        Re-run Diagnostic
                    </button>
                </div>

                {/* ── Score Overview ─────────────────────────────────────── */}
                <div
                    className="card mb-8"
                    style={{
                        padding: 0,
                        overflow: "hidden",
                        background: "linear-gradient(135deg, hsl(var(--brand-primary) / 0.02), hsl(var(--brand-secondary) / 0.02))",
                    }}
                >
                    <div
                        className="grid gap-8 p-6 md:p-8"
                        style={{ gridTemplateColumns: "auto 1fr", alignItems: "start" }}
                    >
                        {/* Gauge */}
                        <div className="flex justify-center" style={{ minWidth: 180 }}>
                            <ScoreGauge score={result.overallScore} label={result.scoreLabel} />
                        </div>

                        {/* Category Bars */}
                        <div className="flex flex-col gap-5 py-2">
                            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "-0.25rem" }}>
                                Score Breakdown
                            </h2>
                            {result.categoryScores.map((cs, i) => (
                                <CategoryBar key={cs.category} category={cs} delay={i * 120} />
                            ))}
                        </div>
                    </div>

                    {/* Strengths bar */}
                    {result.strengths.length > 0 && (
                        <div
                            className="px-6 md:px-8 py-4"
                            style={{ borderTop: "1px solid hsl(var(--border-default))", background: "hsl(var(--success) / 0.03)" }}
                        >
                            <h3
                                className="text-sm font-semibold mb-2"
                                style={{ color: "hsl(var(--success))" }}
                            >
                                <CheckCircle2 size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
                                What&apos;s Working
                            </h3>
                            <ul className="flex flex-col gap-1.5 list-none m-0 p-0">
                                {result.strengths.map((s, i) => (
                                    <li key={i} className="text-sm flex items-start gap-2" style={{ color: "hsl(var(--text-secondary))" }}>
                                        <span style={{ color: "hsl(var(--success))", marginTop: 2, flexShrink: 0 }}>✓</span>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* ── Gaps ──────────────────────────────────────────────── */}
                <div className="mb-8">
                    <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                        Key Gaps to Fix
                    </h2>
                    <p className="text-sm mb-5" style={{ color: "hsl(var(--text-tertiary))" }}>
                        Sorted by severity. Each gap includes an estimated impact and a direct link to the module that can fix it.
                    </p>
                    <div className="flex flex-col gap-4">
                        {result.gaps.map((gap, i) => (
                            <GapCard key={gap.id} gap={gap} brandId={brandId} index={i} />
                        ))}
                    </div>
                    {result.gaps.length === 0 && (
                        <div
                            className="card text-center py-10"
                            style={{ color: "hsl(var(--text-tertiary))" }}
                        >
                            <CheckCircle2 size={32} className="mx-auto mb-3" style={{ color: "hsl(var(--success))" }} />
                            <p className="font-semibold">No critical gaps detected!</p>
                            <p className="text-sm mt-1">Your brand foundation is solid. Consider running experiments to optimize further.</p>
                        </div>
                    )}
                </div>

                {/* ── Module CTAs ───────────────────────────────────────── */}
                <div className="mb-4">
                    <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                        Next Steps
                    </h2>
                    <p className="text-sm mb-5" style={{ color: "hsl(var(--text-tertiary))" }}>
                        Use these tools to close the gaps identified above.
                    </p>
                    <div
                        className="grid gap-4"
                        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}
                    >
                        {moduleTiles.map((tile) => {
                            // Highlight modules that have gaps
                            const hasGaps = result.gaps.some((g) => g.linkedModule === tile.href);
                            return (
                                <Link
                                    key={tile.href}
                                    href={`/app/brands/${brandId}/${tile.href}`}
                                    className="card flex flex-col gap-3 no-underline"
                                    style={{
                                        padding: "1.25rem",
                                        borderColor: hasGaps ? `hsl(${tile.color})` : undefined,
                                        background: hasGaps ? `hsl(${tile.color} / 0.02)` : undefined,
                                    }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div
                                            className="flex items-center justify-center rounded-lg"
                                            style={{
                                                width: 40,
                                                height: 40,
                                                background: `hsl(${tile.color} / 0.1)`,
                                            }}
                                        >
                                            <tile.icon size={20} style={{ color: `hsl(${tile.color})` }} />
                                        </div>
                                        {hasGaps && (
                                            <span
                                                className="text-xs font-bold px-2 py-0.5 rounded-full"
                                                style={{
                                                    background: "hsl(var(--error) / 0.1)",
                                                    color: "hsl(var(--error))",
                                                }}
                                            >
                                                Gaps found
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold mb-0.5" style={{ color: "hsl(var(--text-primary))" }}>
                                            {tile.title}
                                        </div>
                                        <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                            {tile.description}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs font-medium mt-auto" style={{ color: `hsl(${tile.color})` }}>
                                        Open module <ArrowRight size={12} />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    // ═════════════════════════════════════════════════════════════════
    //  FORM PHASE
    // ═════════════════════════════════════════════════════════════════
    return (
        <div className="animate-fade-in-up" style={{ maxWidth: 720, margin: "0 auto" }}>
            {/* Page Header */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                    <Brain size={22} style={{ color: "hsl(var(--brand-primary))" }} />
                    <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                        Brand Diagnostic
                    </h1>
                </div>
                <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                    Answer the questions below so BrandMind can evaluate your brand&apos;s psychology across visual identity, messaging, pricing, and trust.
                </p>
            </div>

            {/* ── AI Quick Scan ────────────────────────────────────────── */}
            <div className="card mb-8 border-brand-primary/20 bg-brand-primary/5">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label className="text-sm font-bold flex items-center gap-2 mb-2" style={{ color: "hsl(var(--brand-primary))" }}>
                            <Sparkles size={16} />
                            AI Instant Analysis
                        </label>
                        <input
                            type="url"
                            placeholder="Enter website URL (e.g., https://stripe.com)"
                            className="input-field bg-white"
                            value={scanUrl}
                            onChange={(e) => setScanUrl(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={handleAiScan}
                        disabled={!scanUrl || isScanning}
                        className="btn-secondary whitespace-nowrap"
                        style={{ height: 42, background: "white" }}
                    >
                        {isScanning ? (
                            <>
                                <Loader2 size={16} className="animate-spin" />
                                Scanning...
                            </>
                        ) : (
                            <>
                                <Brain size={16} />
                                Diagnose with AI
                            </>
                        )}
                    </button>
                </div>
                <p className="text-xs mt-2 opacity-70">
                    Our AI agent will scrape your site, analyze messaging & pricing psychology, and generate a report in 30 seconds.
                </p>
            </div>

            {/* ── Pre-filled Brand Info (Collapsible) ──────────────────── */}
            <div className="card mb-5" style={{ padding: 0, overflow: "hidden" }}>
                <button
                    onClick={() => setFormExpanded(!formExpanded)}
                    className="flex items-center justify-between w-full px-5 py-4 text-left"
                    style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "hsl(var(--text-primary))",
                    }}
                    aria-expanded={formExpanded}
                >
                    <span className="font-semibold text-sm">
                        <Sparkles size={16} style={{ verticalAlign: "middle", marginRight: 6, color: "hsl(var(--brand-primary))" }} />
                        Brand Profile
                        <span className="text-xs ml-2 font-normal" style={{ color: "hsl(var(--text-tertiary))" }}>
                            From onboarding
                        </span>
                    </span>
                    {formExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>

                {formExpanded && (
                    <div
                        className="px-5 pb-5 grid gap-4 animate-fade-in"
                        style={{ gridTemplateColumns: "1fr 1fr", borderTop: "1px solid hsl(var(--border-default))", paddingTop: "1.25rem" }}
                    >
                        {/* Brand Name */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="diag-brand-name" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Brand Name
                            </label>
                            <input
                                id="diag-brand-name"
                                type="text"
                                value={input.brandName}
                                onChange={(e) => updateField("brandName", e.target.value)}
                                className="input-field"
                                placeholder="Your Brand"
                            />
                        </div>

                        {/* Industry */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="diag-industry" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Industry
                            </label>
                            <select
                                id="diag-industry"
                                value={input.industry}
                                onChange={(e) => updateField("industry", e.target.value as DiagnosticInput["industry"])}
                                className="input-field"
                                style={{ cursor: "pointer" }}
                            >
                                <option value="">Select industry</option>
                                {industryOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>

                        {/* Primary KPI */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="diag-kpi" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Primary KPI
                            </label>
                            <select
                                id="diag-kpi"
                                value={input.primaryKPI}
                                onChange={(e) => updateField("primaryKPI", e.target.value as DiagnosticInput["primaryKPI"])}
                                className="input-field"
                                style={{ cursor: "pointer" }}
                            >
                                <option value="">Select KPI</option>
                                {kpiOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>

                        {/* Website URL */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="diag-website" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Website URL
                            </label>
                            <input
                                id="diag-website"
                                type="url"
                                value={input.websiteUrl ?? ""}
                                onChange={(e) => updateField("websiteUrl", e.target.value)}
                                className="input-field"
                                placeholder="https://..."
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* ── Brand Strategy Inputs ────────────────────────────────── */}
            <div className="card mb-5" style={{ padding: "1.5rem" }}>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "1.25rem" }}>
                    Brand Strategy
                </h2>
                <div className="flex flex-col gap-5">
                    {/* Brand Values */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="diag-values" className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                            Brand Values
                        </label>
                        <textarea
                            id="diag-values"
                            value={input.brandValues}
                            onChange={(e) => updateField("brandValues", e.target.value)}
                            className="input-field"
                            rows={2}
                            placeholder="e.g., Innovation, Transparency, Simplicity, Customer-first"
                            style={{ resize: "vertical", minHeight: 60 }}
                        />
                        <span className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                            Comma-separated values that define your brand identity
                        </span>
                    </div>

                    {/* Tone of Voice */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="diag-tone" className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                            Tone of Voice
                        </label>
                        <input
                            id="diag-tone"
                            type="text"
                            value={input.toneOfVoice}
                            onChange={(e) => updateField("toneOfVoice", e.target.value)}
                            className="input-field"
                            placeholder="e.g., Professional & approachable, data-driven, empathetic"
                        />
                    </div>

                    {/* Target Audience */}
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="diag-audience" className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                            Main Target Audience
                        </label>
                        <textarea
                            id="diag-audience"
                            value={input.targetAudience}
                            onChange={(e) => updateField("targetAudience", e.target.value)}
                            className="input-field"
                            rows={2}
                            placeholder="e.g., B2B SaaS founders with 10-50 employees, focused on growth-stage, technically competent but time-poor"
                            style={{ resize: "vertical", minHeight: 60 }}
                        />
                    </div>

                    {/* Competitors */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                            Key Competitors (2–3)
                        </label>
                        <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                            {input.competitors.map((comp, i) => (
                                <input
                                    key={i}
                                    type="text"
                                    value={comp}
                                    onChange={(e) => updateCompetitor(i, e.target.value)}
                                    className="input-field"
                                    placeholder={`Competitor ${i + 1}`}
                                    aria-label={`Competitor ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Current Brand State ──────────────────────────────────── */}
            <div className="card mb-5" style={{ padding: "1.5rem" }}>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "1.25rem" }}>
                    Current Brand State
                </h2>
                <div className="flex flex-col gap-5">
                    {/* Messaging Framework */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                            Messaging Approach
                        </label>
                        <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
                            {messagingFrameworkOptions.map((opt) => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => updateField("messagingFramework", opt.value)}
                                    className="flex flex-col gap-0.5 px-4 py-3 rounded-lg text-left"
                                    style={{
                                        background: input.messagingFramework === opt.value
                                            ? "hsl(var(--brand-primary) / 0.06)"
                                            : "hsl(var(--bg-secondary))",
                                        border: `1.5px solid ${input.messagingFramework === opt.value
                                            ? "hsl(var(--brand-primary))"
                                            : "hsl(var(--border-default))"
                                            }`,
                                        cursor: "pointer",
                                        transition: "all var(--transition-fast)",
                                    }}
                                >
                                    <span
                                        className="text-sm font-medium"
                                        style={{
                                            color: input.messagingFramework === opt.value
                                                ? "hsl(var(--brand-primary))"
                                                : "hsl(var(--text-primary))",
                                        }}
                                    >
                                        {opt.label}
                                    </span>
                                    <span className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        {opt.desc}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Numeric fields */}
                    <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="diag-colors" className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                                Brand Colors in Use
                            </label>
                            <select
                                id="diag-colors"
                                value={input.colorCount}
                                onChange={(e) => updateField("colorCount", Number(e.target.value))}
                                className="input-field"
                                style={{ cursor: "pointer" }}
                            >
                                <option value={0}>None defined</option>
                                <option value={1}>1 color</option>
                                <option value={2}>2 colors</option>
                                <option value={3}>3 colors (60-30-10)</option>
                                <option value={4}>4+ colors</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="diag-tiers" className="text-sm font-medium" style={{ color: "hsl(var(--text-primary))" }}>
                                Pricing Tiers
                            </label>
                            <select
                                id="diag-tiers"
                                value={input.pricingTiers}
                                onChange={(e) => updateField("pricingTiers", Number(e.target.value))}
                                className="input-field"
                                style={{ cursor: "pointer" }}
                            >
                                <option value={0}>None / Not public</option>
                                <option value={1}>1 tier</option>
                                <option value={2}>2 tiers</option>
                                <option value={3}>3+ tiers (Good/Better/Best)</option>
                            </select>
                        </div>
                    </div>

                    {/* Toggles */}
                    <div className="flex flex-col gap-3">
                        <label className="text-sm font-medium mb-1" style={{ color: "hsl(var(--text-primary))" }}>
                            Which of these does your current brand have?
                        </label>
                        {[
                            { key: "hasPricingPage" as const, label: "Public pricing page" },
                            { key: "hasCtaAboveFold" as const, label: "CTA button above the fold" },
                            { key: "hasTestimonials" as const, label: "Customer testimonials" },
                            { key: "hasSocialProof" as const, label: "Social proof (logos, stats, badges)" },
                        ].map((toggle) => (
                            <label
                                key={toggle.key}
                                className="flex items-center gap-3 cursor-pointer px-4 py-2.5 rounded-lg"
                                style={{
                                    background: input[toggle.key] ? "hsl(var(--success) / 0.04)" : "hsl(var(--bg-secondary))",
                                    border: `1.5px solid ${input[toggle.key] ? "hsl(var(--success) / 0.3)" : "hsl(var(--border-default))"}`,
                                    transition: "all var(--transition-fast)",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={input[toggle.key]}
                                    onChange={(e) => updateField(toggle.key, e.target.checked)}
                                    style={{
                                        accentColor: "hsl(var(--success))",
                                        width: 18,
                                        height: 18,
                                        cursor: "pointer",
                                    }}
                                />
                                <span
                                    className="text-sm"
                                    style={{
                                        color: input[toggle.key] ? "hsl(var(--text-primary))" : "hsl(var(--text-secondary))",
                                        fontWeight: input[toggle.key] ? 500 : 400,
                                    }}
                                >
                                    {toggle.label}
                                </span>
                                {input[toggle.key] && (
                                    <CheckCircle2 size={16} className="ml-auto" style={{ color: "hsl(var(--success))" }} />
                                )}
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Run Button ───────────────────────────────────────────── */}
            <div className="flex justify-end">
                <button onClick={handleRun} className="btn-primary" style={{ padding: "0.875rem 2rem", fontSize: "1rem" }}>
                    <Brain size={18} />
                    Run Brand Diagnostic
                    <ArrowRight size={16} />
                </button>
            </div>
        </div>
    );
}
