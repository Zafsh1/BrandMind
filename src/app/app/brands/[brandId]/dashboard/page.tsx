// app/app/brands/[brandId]/dashboard/page.tsx — KPI Dashboard
"use client";

import { useState, use, useMemo } from "react";
import Link from "next/link";
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    ArrowRight,
    FlaskConical,
    Activity,
    Target,
    RefreshCw,
    Calendar,
    AlertTriangle,
} from "lucide-react";
import {
    MOCK_KPIS,
    MOCK_EXPERIMENTS,
    KPI_LABELS,
    recommendationConfig,
    recommendationFor,
    statusColor,
    checkSRM,
    type Experiment,
    type KPICard,
    type Recommendation,
} from "@/lib/types/experiments";

interface PageProps {
    params: Promise<{ brandId: string }>;
}

// ═══════════════════════════════════════════════════════════════════════
//  Sparkline (simple SVG bar chart)
// ═══════════════════════════════════════════════════════════════════════

function Sparkline({ data, color, height = 32 }: { data: number[]; color: string; height?: number }) {
    const max = Math.max(...data, 1);
    const barW = 4;
    const gap = 2;
    const width = data.length * (barW + gap) - gap;

    return (
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            aria-hidden="true"
            style={{ display: "block" }}
        >
            {data.map((v, i) => {
                const h = (v / max) * height;
                return (
                    <rect
                        key={i}
                        x={i * (barW + gap)}
                        y={height - h}
                        width={barW}
                        height={h}
                        rx={1.5}
                        fill={color}
                        opacity={0.25 + (i / data.length) * 0.75}
                    />
                );
            })}
        </svg>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  Confidence Bar
// ═══════════════════════════════════════════════════════════════════════

function ConfidenceBar({ confidence }: { confidence: number }) {
    const fill = confidence >= 95
        ? "hsl(var(--success))"
        : confidence >= 80
            ? "hsl(var(--warning))"
            : "hsl(var(--text-tertiary))";

    return (
        <div className="flex items-center gap-2">
            <div
                className="flex-1 rounded-full overflow-hidden"
                style={{ height: 6, background: "hsl(var(--bg-tertiary))" }}
            >
                <div
                    style={{
                        width: `${Math.min(confidence, 100)}%`,
                        height: "100%",
                        background: fill,
                        borderRadius: 999,
                        transition: "width 600ms ease",
                    }}
                />
            </div>
            <span className="text-xs font-bold" style={{ color: fill, minWidth: 42, textAlign: "right" }}>
                {confidence.toFixed(1)}%
            </span>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Component
// ═══════════════════════════════════════════════════════════════════════

export default function DashboardPage({ params }: PageProps) {
    const { brandId } = use(params);

    // ── State ─────────────────────────────────────────────────
    const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");

    // ── Mock sparkline data (deterministic, varies by period) ──
    const sparkData = useMemo(() => {
        const len = period === "7d" ? 7 : period === "30d" ? 12 : 12;
        const seed = (i: number, base: number) => {
            const noise = Math.sin(i * 3.7 + base) * 0.2 + 0.8;
            return base * noise * (1 + i * 0.02);
        };

        return {
            conversion_rate: Array.from({ length: len }, (_, i) =>
                seed(i, 3.2 + (period === "7d" ? 0 : period === "30d" ? 0.3 : 0.6))
            ),
            arpa: Array.from({ length: len }, (_, i) =>
                seed(i, 58 + (period === "7d" ? 0 : period === "30d" ? 4 : 9))
            ),
            churn: Array.from({ length: len }, (_, i) =>
                seed(i, 5.2 - (period === "7d" ? 0 : period === "30d" ? 0.5 : 1.1))
            ),
            nrr: Array.from({ length: len }, (_, i) =>
                seed(i, 108 + (period === "7d" ? 0 : period === "30d" ? 2 : 4))
            ),
        };
    }, [period]);

    // ── Active experiments (running or recently completed) ────
    const activeExperiments = useMemo(
        () => MOCK_EXPERIMENTS.filter((e) => e.status === "running" || e.status === "completed"),
        []
    );

    // ═════════════════════════════════════════════════════════════
    //  Render
    // ═════════════════════════════════════════════════════════════
    return (
        <div className="animate-fade-in-up" style={{ maxWidth: 1060, margin: "0 auto" }}>
            {/* ── Header ───────────────────────────────────────────── */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <BarChart3 size={22} style={{ color: "hsl(var(--brand-primary))" }} />
                        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                            KPI Dashboard
                        </h1>
                    </div>
                    <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                        Monitor core revenue metrics and track the impact of your experiments.
                    </p>
                </div>

                {/* Period Selector */}
                <div
                    className="flex rounded-lg overflow-hidden"
                    style={{
                        border: "1px solid hsl(var(--border-default))",
                        background: "hsl(var(--bg-secondary))",
                    }}
                >
                    {(["7d", "30d", "90d"] as const).map((p) => {
                        const isActive = period === p;
                        return (
                            <button
                                key={p}
                                onClick={() => setPeriod(p)}
                                className="text-xs font-medium px-3 py-1.5"
                                style={{
                                    background: isActive ? "hsl(var(--bg-primary))" : "transparent",
                                    color: isActive ? "hsl(var(--brand-primary))" : "hsl(var(--text-tertiary))",
                                    border: "none",
                                    cursor: "pointer",
                                    boxShadow: isActive ? "var(--shadow-sm)" : "none",
                                    borderRight: "1px solid hsl(var(--border-default))",
                                    transition: "all var(--transition-fast)",
                                }}
                            >
                                {p}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ── KPI Cards ────────────────────────────────────────── */}
            <div
                className="grid gap-4 mb-8"
                style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
            >
                {MOCK_KPIS.map((kpi) => {
                    const trendUp = kpi.key === "churn" ? kpi.change < 0 : kpi.change > 0;
                    const trendColor = trendUp ? "hsl(var(--success))" : "hsl(var(--error))";
                    const data = sparkData[kpi.key as keyof typeof sparkData] ?? [];

                    return (
                        <div
                            key={kpi.key}
                            className="card animate-scale-in"
                            style={{ padding: "1.25rem", overflow: "hidden" }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-medium" style={{ color: "hsl(var(--text-tertiary))" }}>
                                    {kpi.icon} {kpi.label}
                                </span>
                                <span
                                    className="inline-flex items-center gap-0.5 text-xs font-bold"
                                    style={{ color: trendColor }}
                                >
                                    {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                    {Math.abs(kpi.change).toFixed(1)}%
                                </span>
                            </div>

                            <div className="flex items-end justify-between gap-3">
                                <div>
                                    <div
                                        style={{
                                            fontSize: "1.75rem",
                                            fontWeight: 800,
                                            letterSpacing: "-0.04em",
                                            lineHeight: 1,
                                            color: "hsl(var(--text-primary))",
                                        }}
                                    >
                                        {kpi.value}
                                    </div>
                                    <div className="text-xs mt-1" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        {kpi.changeLabel}
                                    </div>
                                </div>
                                <Sparkline data={data} color={trendColor} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ══════════════════════════════════════════════════════════ */}
            {/*  EXPERIMENT RESULTS                                       */}
            {/* ══════════════════════════════════════════════════════════ */}

            <div className="flex items-center justify-between mb-4">
                <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
                    <FlaskConical size={16} style={{ verticalAlign: "middle", marginRight: 6 }} />
                    Experiment Results
                </h2>
                <Link
                    href={`/app/brands/${brandId}/experiments`}
                    className="text-xs font-medium no-underline"
                    style={{ color: "hsl(var(--brand-primary))" }}
                >
                    View all experiments →
                </Link>
            </div>

            <div className="flex flex-col gap-4 mb-8">
                {activeExperiments.map((exp) => {
                    const srm = checkSRM(exp.controlSample, exp.variantSample);
                    const rec = exp.recommendation ?? recommendationFor(exp.uplift, exp.confidence);

                    return (
                        <div
                            key={exp.id}
                            className="card animate-fade-in"
                            style={{
                                padding: "1.25rem 1.5rem",
                                borderLeft: `3px solid ${statusColor(exp.status)}`,
                            }}
                        >
                            {/* Header row */}
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-sm font-bold">
                                            {exp.name}
                                        </span>
                                        <span
                                            className="text-xs font-bold px-2 py-0.5 rounded-full capitalize"
                                            style={{
                                                color: statusColor(exp.status),
                                                background: `${statusColor(exp.status).replace(")", " / 0.08)")}`,
                                            }}
                                        >
                                            {exp.status}
                                        </span>
                                        {srm.warning && (
                                            <span
                                                className="text-xs font-medium px-1.5 py-0.5 rounded-full flex items-center gap-1"
                                                style={{
                                                    color: "hsl(var(--error))",
                                                    background: "hsl(var(--error) / 0.08)",
                                                }}
                                            >
                                                <AlertTriangle size={10} />
                                                SRM
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        {KPI_LABELS[exp.targetKPI]} · Started {exp.startDate}
                                    </span>
                                </div>

                                {rec && (
                                    <div
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg"
                                        style={{
                                            background: recommendationConfig(rec).bg,
                                        }}
                                    >
                                        <span style={{ fontSize: "1.1rem" }}>{recommendationConfig(rec).icon}</span>
                                        <div>
                                            <div
                                                className="text-xs font-bold"
                                                style={{ color: recommendationConfig(rec).color }}
                                            >
                                                {recommendationConfig(rec).label}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Metrics row */}
                            <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr 1fr 2fr" }}>
                                {/* Uplift */}
                                <div>
                                    <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Uplift</div>
                                    <div
                                        className="text-lg font-bold"
                                        style={{
                                            color: (exp.uplift ?? 0) > 0
                                                ? "hsl(var(--success))"
                                                : (exp.uplift ?? 0) < 0
                                                    ? "hsl(var(--error))"
                                                    : "hsl(var(--text-primary))",
                                        }}
                                    >
                                        {exp.uplift != null
                                            ? `${exp.uplift > 0 ? "+" : ""}${exp.uplift.toFixed(1)}%`
                                            : "—"}
                                    </div>
                                </div>

                                {/* Samples */}
                                <div>
                                    <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Samples</div>
                                    <div className="text-sm font-semibold">
                                        {(exp.controlSample + exp.variantSample).toLocaleString()}
                                    </div>
                                    <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        {exp.controlSample.toLocaleString()} / {exp.variantSample.toLocaleString()}
                                    </div>
                                </div>

                                {/* Control vs Variant */}
                                <div>
                                    <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Control → Variant</div>
                                    <div className="text-sm font-semibold">
                                        {exp.controlValue ?? "—"} → {exp.variantValue ?? "—"}
                                    </div>
                                </div>

                                {/* Confidence */}
                                <div>
                                    <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        Statistical Confidence
                                        {exp.confidence != null && exp.confidence < 95 && (
                                            <span className="ml-1 font-normal" style={{ color: "hsl(var(--warning))" }}>
                                                (needs ≥ 95%)
                                            </span>
                                        )}
                                    </div>
                                    {exp.confidence != null ? (
                                        <ConfidenceBar confidence={exp.confidence} />
                                    ) : (
                                        <span className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>—</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── Quick Summary ─────────────────────────────────────── */}
            <div
                className="rounded-xl px-6 py-5 mb-8"
                style={{
                    background: "linear-gradient(135deg, hsl(var(--brand-primary) / 0.04), hsl(var(--brand-accent) / 0.04))",
                    border: "1px solid hsl(var(--border-default))",
                }}
            >
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                    <Activity size={16} style={{ color: "hsl(var(--brand-primary))" }} />
                    Quick Summary
                </h3>
                <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                    <div>
                        <div className="text-2xl font-extrabold" style={{ color: "hsl(var(--success))" }}>
                            {activeExperiments.filter((e) => (e.recommendation ?? recommendationFor(e.uplift, e.confidence)) === "ship").length}
                        </div>
                        <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                            Experiments ready to ship
                        </div>
                    </div>
                    <div>
                        <div className="text-2xl font-extrabold" style={{ color: "hsl(var(--warning))" }}>
                            {activeExperiments.filter((e) => e.status === "running").length}
                        </div>
                        <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                            Currently running
                        </div>
                    </div>
                    <div>
                        <div className="text-2xl font-extrabold" style={{ color: "hsl(var(--brand-primary))" }}>
                            {(() => {
                                const shipped = activeExperiments.filter(
                                    (e) => (e.recommendation ?? recommendationFor(e.uplift, e.confidence)) === "ship" && e.uplift != null
                                );
                                if (shipped.length === 0) return "—";
                                const avg = shipped.reduce((sum, e) => sum + (e.uplift ?? 0), 0) / shipped.length;
                                return `+${avg.toFixed(1)}%`;
                            })()}
                        </div>
                        <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                            Avg uplift from shipped experiments
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Navigation ────────────────────────────────────────── */}
            <div className="flex justify-between items-center mb-4">
                <Link href={`/app/brands/${brandId}/experiments`} className="btn-secondary text-sm">
                    ← Experiments
                </Link>
                <Link
                    href={`/app/brands/${brandId}/diagnostic`}
                    className="btn-primary text-sm"
                    style={{ gap: "0.375rem" }}
                >
                    <Target size={14} />
                    Full Diagnostic
                    <ArrowRight size={14} />
                </Link>
            </div>
        </div>
    );
}
