// app/app/brands/[brandId]/experiments/page.tsx — A/B Experiments
"use client";

import { useState, use, useMemo } from "react";
import Link from "next/link";
import {
    FlaskConical,
    Plus,
    AlertTriangle,
    CheckCircle2,
    Clock,
    FileEdit,
    ArrowRight,
    ChevronDown,
    ChevronUp,
    Trash2,
    Play,
    X,
    BarChart3,
    Shield,
} from "lucide-react";
import {
    MOCK_EXPERIMENTS,
    createEmptyExperiment,
    checkSRM,
    KPI_LABELS,
    statusColor,
    recommendationConfig,
    recommendationFor,
    type Experiment,
    type ExperimentStatus,
    type TargetKPI,
} from "@/lib/types/experiments";
import { kpiOptions } from "@/config/industries";

interface PageProps {
    params: Promise<{ brandId: string }>;
}

// ═══════════════════════════════════════════════════════════════════════
//  Status Badge
// ═══════════════════════════════════════════════════════════════════════

function StatusBadge({ status }: { status: ExperimentStatus }) {
    const icon = {
        draft: <FileEdit size={12} />,
        running: <Play size={12} />,
        completed: <CheckCircle2 size={12} />,
    }[status];

    return (
        <span
            className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full capitalize"
            style={{
                color: statusColor(status),
                background: `${statusColor(status).replace(")", " / 0.08)")}`,
            }}
        >
            {icon}
            {status}
        </span>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  SRM Badge
// ═══════════════════════════════════════════════════════════════════════

function SRMBadge({ control, variant }: { control: number; variant: number }) {
    const srm = checkSRM(control, variant);
    if (control + variant === 0) return null;

    return (
        <span
            className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
            style={{
                color: srm.warning ? "hsl(var(--error))" : "hsl(var(--success))",
                background: srm.warning ? "hsl(var(--error) / 0.08)" : "hsl(var(--success) / 0.06)",
            }}
            title={srm.message}
        >
            {srm.warning ? <AlertTriangle size={11} /> : <Shield size={11} />}
            {srm.warning ? "SRM Warning" : "Healthy split"}
        </span>
    );
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Component
// ═══════════════════════════════════════════════════════════════════════

export default function ExperimentsPage({ params }: PageProps) {
    const { brandId } = use(params);

    // ── State ─────────────────────────────────────────────────
    const [experiments, setExperiments] = useState<Experiment[]>(MOCK_EXPERIMENTS);
    const [showForm, setShowForm] = useState(false);
    const [draft, setDraft] = useState<Experiment>(createEmptyExperiment());
    const [filter, setFilter] = useState<ExperimentStatus | "all">("all");
    const [expandedId, setExpandedId] = useState<string | null>(null);

    // ── Filtered list ─────────────────────────────────────────
    const filtered = useMemo(() => {
        if (filter === "all") return experiments;
        return experiments.filter((e) => e.status === filter);
    }, [experiments, filter]);

    const counts = useMemo(() => {
        const c = { all: experiments.length, draft: 0, running: 0, completed: 0 };
        experiments.forEach((e) => c[e.status]++);
        return c;
    }, [experiments]);

    // ── Handlers ──────────────────────────────────────────────
    function handleCreateExperiment() {
        if (!draft.name.trim()) return;
        setExperiments((prev) => [draft, ...prev]);
        setDraft(createEmptyExperiment());
        setShowForm(false);
    }

    function handleDelete(id: string) {
        setExperiments((prev) => prev.filter((e) => e.id !== id));
    }

    function updateDraft<K extends keyof Experiment>(key: K, value: Experiment[K]) {
        setDraft((prev) => ({ ...prev, [key]: value }));
    }

    // ═════════════════════════════════════════════════════════════
    //  Render
    // ═════════════════════════════════════════════════════════════
    return (
        <div className="animate-fade-in-up" style={{ maxWidth: 960, margin: "0 auto" }}>
            {/* ── Header ───────────────────────────────────────────── */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <FlaskConical size={22} style={{ color: "hsl(var(--brand-secondary))" }} />
                        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
                            A/B Experiments
                        </h1>
                    </div>
                    <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                        Test brand changes with controlled experiments and attribute results to KPIs.
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary"
                    style={{ gap: "0.375rem" }}
                >
                    {showForm ? <X size={16} /> : <Plus size={16} />}
                    {showForm ? "Cancel" : "New Experiment"}
                </button>
            </div>

            {/* ── Create Form ──────────────────────────────────────── */}
            {showForm && (
                <div
                    className="card mb-6 animate-fade-in"
                    style={{ padding: "1.5rem", borderLeft: "3px solid hsl(var(--brand-primary))" }}
                >
                    <h2 className="text-sm font-bold mb-4 flex items-center gap-2">
                        <Plus size={16} style={{ color: "hsl(var(--brand-primary))" }} />
                        Create New Experiment
                    </h2>

                    <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
                        {/* Name */}
                        <div className="flex flex-col gap-1" style={{ gridColumn: "1 / -1" }}>
                            <label htmlFor="exp-name" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Experiment Name
                            </label>
                            <input
                                id="exp-name"
                                type="text"
                                value={draft.name}
                                onChange={(e) => updateDraft("name", e.target.value)}
                                className="input-field"
                                placeholder="e.g., CTA Color: Blue → Orange"
                            />
                        </div>

                        {/* Hypothesis */}
                        <div className="flex flex-col gap-1" style={{ gridColumn: "1 / -1" }}>
                            <label htmlFor="exp-hyp" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Hypothesis
                            </label>
                            <textarea
                                id="exp-hyp"
                                value={draft.hypothesis}
                                onChange={(e) => updateDraft("hypothesis", e.target.value)}
                                className="input-field"
                                rows={2}
                                placeholder="What do you expect to happen and why?"
                                style={{ resize: "vertical" }}
                            />
                        </div>

                        {/* Target KPI */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="exp-kpi" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Target KPI
                            </label>
                            <select
                                id="exp-kpi"
                                value={draft.targetKPI}
                                onChange={(e) => updateDraft("targetKPI", e.target.value as TargetKPI)}
                                className="input-field"
                                style={{ cursor: "pointer" }}
                            >
                                {kpiOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                            </select>
                        </div>

                        {/* MDE */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="exp-mde" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Minimum Detectable Effect (%)
                            </label>
                            <input
                                id="exp-mde"
                                type="number"
                                min={1}
                                max={100}
                                value={draft.mde}
                                onChange={(e) => updateDraft("mde", Math.max(1, Number(e.target.value)))}
                                className="input-field"
                            />
                        </div>

                        {/* Start Date */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="exp-date" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Start Date
                            </label>
                            <input
                                id="exp-date"
                                type="date"
                                value={draft.startDate}
                                onChange={(e) => updateDraft("startDate", e.target.value)}
                                className="input-field"
                            />
                        </div>

                        {/* Duration */}
                        <div className="flex flex-col gap-1">
                            <label htmlFor="exp-dur" className="text-xs font-medium" style={{ color: "hsl(var(--text-secondary))" }}>
                                Expected Duration (days)
                            </label>
                            <input
                                id="exp-dur"
                                type="number"
                                min={1}
                                max={365}
                                value={draft.durationDays}
                                onChange={(e) => updateDraft("durationDays", Math.max(1, Number(e.target.value)))}
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end mt-5 gap-2">
                        <button onClick={() => setShowForm(false)} className="btn-secondary text-sm">
                            Cancel
                        </button>
                        <button
                            onClick={handleCreateExperiment}
                            disabled={!draft.name.trim()}
                            className="btn-primary text-sm"
                            style={{ opacity: draft.name.trim() ? 1 : 0.5 }}
                        >
                            <Plus size={14} />
                            Create Experiment
                        </button>
                    </div>
                </div>
            )}

            {/* ── Filter Tabs ──────────────────────────────────────── */}
            <div
                className="flex rounded-xl overflow-hidden mb-5"
                role="tablist"
                style={{
                    border: "1px solid hsl(var(--border-default))",
                    background: "hsl(var(--bg-secondary))",
                    width: "fit-content",
                }}
            >
                {(["all", "draft", "running", "completed"] as const).map((f) => {
                    const isActive = filter === f;
                    return (
                        <button
                            key={f}
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setFilter(f)}
                            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium capitalize"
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
                            {f}
                            <span
                                className="text-xs px-1.5 py-0.5 rounded-full"
                                style={{
                                    background: isActive ? "hsl(var(--brand-primary) / 0.1)" : "hsl(var(--bg-tertiary))",
                                    fontSize: "0.65rem",
                                    fontWeight: 700,
                                }}
                            >
                                {counts[f]}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* ── Experiments Table ─────────────────────────────────── */}
            <div className="flex flex-col gap-3 mb-8">
                {filtered.length === 0 && (
                    <div
                        className="card text-center py-12"
                        style={{ color: "hsl(var(--text-tertiary))" }}
                    >
                        <FlaskConical size={32} className="mx-auto mb-3" style={{ opacity: 0.3 }} />
                        <p className="text-sm">No experiments match this filter.</p>
                    </div>
                )}

                {filtered.map((exp) => {
                    const isExpanded = expandedId === exp.id;
                    const srm = checkSRM(exp.controlSample, exp.variantSample);
                    const rec = exp.recommendation ?? recommendationFor(exp.uplift, exp.confidence);

                    return (
                        <div
                            key={exp.id}
                            className="card animate-fade-in"
                            style={{
                                padding: 0,
                                overflow: "hidden",
                                borderLeft: `3px solid ${statusColor(exp.status)}`,
                            }}
                        >
                            {/* Row header */}
                            <button
                                onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                                className="flex items-center gap-3 w-full px-5 py-4 text-left"
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    cursor: "pointer",
                                    color: "hsl(var(--text-primary))",
                                }}
                                aria-expanded={isExpanded}
                            >
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-sm font-bold truncate">{exp.name}</span>
                                        <StatusBadge status={exp.status} />
                                        {srm.warning && exp.status !== "draft" && (
                                            <SRMBadge control={exp.controlSample} variant={exp.variantSample} />
                                        )}
                                    </div>
                                    <span className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        {KPI_LABELS[exp.targetKPI]} · MDE {exp.mde}% · {exp.durationDays}d
                                    </span>
                                </div>

                                {/* Quick metrics */}
                                {exp.uplift != null && (
                                    <div className="flex items-center gap-4 text-xs">
                                        <div className="text-right">
                                            <div style={{ color: "hsl(var(--text-tertiary))" }}>Uplift</div>
                                            <div
                                                className="font-bold"
                                                style={{
                                                    color: exp.uplift > 0 ? "hsl(var(--success))" : "hsl(var(--error))",
                                                }}
                                            >
                                                {exp.uplift > 0 ? "+" : ""}{exp.uplift.toFixed(1)}%
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div style={{ color: "hsl(var(--text-tertiary))" }}>Confidence</div>
                                            <div className="font-bold">{exp.confidence?.toFixed(1)}%</div>
                                        </div>
                                        {rec && (
                                            <span
                                                className="text-xs font-bold px-2 py-1 rounded-md"
                                                style={{
                                                    background: recommendationConfig(rec).bg,
                                                    color: recommendationConfig(rec).color,
                                                }}
                                            >
                                                {recommendationConfig(rec).icon} {recommendationConfig(rec).label}
                                            </span>
                                        )}
                                    </div>
                                )}

                                {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                            </button>

                            {/* ── Expanded Details ──────────────────────────── */}
                            {isExpanded && (
                                <div
                                    className="px-5 pb-5 animate-fade-in"
                                    style={{
                                        borderTop: "1px solid hsl(var(--border-default))",
                                        paddingTop: "1.25rem",
                                    }}
                                >
                                    {/* Hypothesis */}
                                    <div className="mb-4">
                                        <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "hsl(var(--text-tertiary))" }}>
                                            Hypothesis
                                        </span>
                                        <p className="text-sm mt-1" style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.6 }}>
                                            {exp.hypothesis || "No hypothesis specified."}
                                        </p>
                                    </div>

                                    {/* Metrics Grid */}
                                    {exp.status !== "draft" && (
                                        <div className="grid gap-3 mb-4" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
                                            <div className="rounded-lg p-3" style={{ background: "hsl(var(--bg-secondary))" }}>
                                                <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Control</div>
                                                <div className="text-lg font-bold">{exp.controlValue ?? "—"}</div>
                                                <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                                    n={exp.controlSample.toLocaleString()}
                                                </div>
                                            </div>
                                            <div className="rounded-lg p-3" style={{ background: "hsl(var(--bg-secondary))" }}>
                                                <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Variant</div>
                                                <div className="text-lg font-bold">{exp.variantValue ?? "—"}</div>
                                                <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                                    n={exp.variantSample.toLocaleString()}
                                                </div>
                                            </div>
                                            <div className="rounded-lg p-3" style={{ background: "hsl(var(--bg-secondary))" }}>
                                                <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Uplift</div>
                                                <div
                                                    className="text-lg font-bold"
                                                    style={{
                                                        color: (exp.uplift ?? 0) > 0 ? "hsl(var(--success))" : (exp.uplift ?? 0) < 0 ? "hsl(var(--error))" : "hsl(var(--text-primary))",
                                                    }}
                                                >
                                                    {exp.uplift != null ? `${exp.uplift > 0 ? "+" : ""}${exp.uplift.toFixed(1)}%` : "—"}
                                                </div>
                                            </div>
                                            <div className="rounded-lg p-3" style={{ background: "hsl(var(--bg-secondary))" }}>
                                                <div className="text-xs mb-1" style={{ color: "hsl(var(--text-tertiary))" }}>Confidence</div>
                                                <div className="text-lg font-bold">
                                                    {exp.confidence != null ? `${exp.confidence.toFixed(1)}%` : "—"}
                                                </div>
                                                {exp.confidence != null && exp.confidence < 95 && (
                                                    <div className="text-xs" style={{ color: "hsl(var(--warning))" }}>
                                                        Below 95% threshold
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* SRM Check */}
                                    {exp.status !== "draft" && (
                                        <div
                                            className="rounded-lg px-4 py-2.5 mb-4 flex items-center gap-2 text-sm"
                                            style={{
                                                background: srm.warning ? "hsl(var(--error) / 0.05)" : "hsl(var(--success) / 0.04)",
                                                border: `1px solid ${srm.warning ? "hsl(var(--error) / 0.15)" : "hsl(var(--success) / 0.1)"}`,
                                                color: srm.warning ? "hsl(var(--error))" : "hsl(var(--success))",
                                            }}
                                        >
                                            {srm.warning ? <AlertTriangle size={14} /> : <Shield size={14} />}
                                            {srm.message}
                                        </div>
                                    )}

                                    {/* Meta */}
                                    <div className="flex items-center justify-between text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        <span>
                                            <Clock size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                                            Started {exp.startDate} · {exp.durationDays} day duration
                                        </span>
                                        {exp.status === "draft" && (
                                            <button
                                                onClick={() => handleDelete(exp.id)}
                                                className="flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md"
                                                style={{
                                                    background: "hsl(var(--error) / 0.06)",
                                                    color: "hsl(var(--error))",
                                                    border: "none",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                <Trash2 size={12} />
                                                Delete
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* ── Navigation ────────────────────────────────────────── */}
            <div className="flex justify-between items-center mb-4">
                <Link href={`/app/brands/${brandId}/pricing-lab`} className="btn-secondary text-sm">
                    ← Back to Pricing Lab
                </Link>
                <Link
                    href={`/app/brands/${brandId}/dashboard`}
                    className="btn-primary text-sm"
                    style={{ gap: "0.375rem" }}
                >
                    <BarChart3 size={14} />
                    KPI Dashboard
                    <ArrowRight size={14} />
                </Link>
            </div>
        </div>
    );
}
