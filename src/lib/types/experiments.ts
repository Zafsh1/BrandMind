// lib/types/experiments.ts — Experiment & KPI types + mock seed data

// ═══════════════════════════════════════════════════════════════════════
//  Core Types
// ═══════════════════════════════════════════════════════════════════════

export type ExperimentStatus = "draft" | "running" | "completed";

export type TargetKPI =
    | "conversion_rate"
    | "arpa"
    | "churn"
    | "nrr"
    | "signup_rate"
    | "ltv"
    | "cac_ratio";

export type Recommendation = "ship" | "hold" | "rollback";

export interface Experiment {
    id: string;
    name: string;
    hypothesis: string;
    targetKPI: TargetKPI;
    mde: number;             // minimum detectable effect (%)
    startDate: string;        // ISO date
    durationDays: number;
    status: ExperimentStatus;
    controlSample: number;
    variantSample: number;
    controlValue: number | null;   // metric value for control
    variantValue: number | null;   // metric value for variant
    uplift: number | null;         // % change
    confidence: number | null;     // % confidence (mock)
    recommendation: Recommendation | null;
    createdAt: string;
}

export interface KPICard {
    key: TargetKPI;
    label: string;
    value: string;
    numericValue: number;
    change: number;          // % change from previous period
    changeLabel: string;     // "vs last month"
    icon: string;            // emoji fallback
    format: "percent" | "currency" | "ratio";
}

// ═══════════════════════════════════════════════════════════════════════
//  KPI Label Map
// ═══════════════════════════════════════════════════════════════════════

export const KPI_LABELS: Record<TargetKPI, string> = {
    conversion_rate: "Conversion Rate",
    arpa: "ARPA",
    churn: "Churn Rate",
    nrr: "Net Revenue Retention",
    signup_rate: "Signup Rate",
    ltv: "Customer LTV",
    cac_ratio: "LTV:CAC Ratio",
};

export const KPI_FORMAT: Record<TargetKPI, "percent" | "currency" | "ratio"> = {
    conversion_rate: "percent",
    arpa: "currency",
    churn: "percent",
    nrr: "percent",
    signup_rate: "percent",
    ltv: "currency",
    cac_ratio: "ratio",
};

// ═══════════════════════════════════════════════════════════════════════
//  SRM Check  (Sample Ratio Mismatch)
// ═══════════════════════════════════════════════════════════════════════

export interface SRMResult {
    ratio: number;       // control / total  →  ideal = 0.50
    deviation: number;   // absolute deviation from 0.50
    warning: boolean;    // true if deviation > 10% (0.10)
    message: string;
}

export function checkSRM(control: number, variant: number): SRMResult {
    const total = control + variant;
    if (total === 0) {
        return { ratio: 0, deviation: 0, warning: false, message: "No samples yet" };
    }
    const ratio = control / total;
    const deviation = Math.abs(ratio - 0.5);
    const warning = deviation > 0.1;
    const pct = (ratio * 100).toFixed(1);
    return {
        ratio,
        deviation,
        warning,
        message: warning
            ? `SRM Warning: Control is ${pct}% of traffic (expected ~50%). Investigate assignment logic.`
            : `Healthy split: ${pct}% control / ${(100 - parseFloat(pct)).toFixed(1)}% variant`,
    };
}

// ═══════════════════════════════════════════════════════════════════════
//  Mock Seed Data
// ═══════════════════════════════════════════════════════════════════════

export function createEmptyExperiment(overrides?: Partial<Experiment>): Experiment {
    return {
        id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2),
        name: "",
        hypothesis: "",
        targetKPI: "conversion_rate",
        mde: 5,
        startDate: new Date().toISOString().split("T")[0],
        durationDays: 14,
        status: "draft",
        controlSample: 0,
        variantSample: 0,
        controlValue: null,
        variantValue: null,
        uplift: null,
        confidence: null,
        recommendation: null,
        createdAt: new Date().toISOString(),
        ...overrides,
    };
}

export const MOCK_EXPERIMENTS: Experiment[] = [
    {
        id: "exp-001",
        name: "CTA Color: Blue → Orange",
        hypothesis: "An orange CTA will increase signup rate by leveraging urgency psychology",
        targetKPI: "conversion_rate",
        mde: 5,
        startDate: "2026-01-15",
        durationDays: 14,
        status: "completed",
        controlSample: 4820,
        variantSample: 4790,
        controlValue: 3.2,
        variantValue: 4.1,
        uplift: 28.1,
        confidence: 96.4,
        recommendation: "ship",
        createdAt: "2026-01-14T10:00:00Z",
    },
    {
        id: "exp-002",
        name: "Pricing page: Add social proof badges",
        hypothesis: "Showing '2,000+ teams' badge near pricing CTAs will increase conversion",
        targetKPI: "conversion_rate",
        mde: 3,
        startDate: "2026-01-28",
        durationDays: 21,
        status: "running",
        controlSample: 2340,
        variantSample: 2410,
        controlValue: 2.8,
        variantValue: 3.0,
        uplift: 7.1,
        confidence: 72.3,
        recommendation: null,
        createdAt: "2026-01-27T08:00:00Z",
    },
    {
        id: "exp-003",
        name: "Headline rewrite: Feature-first → Pain-point",
        hypothesis: "Leading with the customer pain point will resonate more than feature listing",
        targetKPI: "signup_rate",
        mde: 8,
        startDate: "2026-02-05",
        durationDays: 14,
        status: "running",
        controlSample: 1100,
        variantSample: 830,
        controlValue: 12.4,
        variantValue: 14.2,
        uplift: 14.5,
        confidence: 61.8,
        recommendation: null,
        createdAt: "2026-02-04T09:00:00Z",
    },
    {
        id: "exp-004",
        name: "Annual billing default toggle",
        hypothesis: "Defaulting to annual billing will increase ARPA without hurting conversion",
        targetKPI: "arpa",
        mde: 10,
        startDate: "2026-02-10",
        durationDays: 30,
        status: "draft",
        controlSample: 0,
        variantSample: 0,
        controlValue: null,
        variantValue: null,
        uplift: null,
        confidence: null,
        recommendation: null,
        createdAt: "2026-02-09T14:00:00Z",
    },
    {
        id: "exp-005",
        name: "Onboarding: 3 steps → 5 steps with progress",
        hypothesis: "More granular onboarding with visible progress will reduce 7-day churn",
        targetKPI: "churn",
        mde: 15,
        startDate: "2026-01-10",
        durationDays: 30,
        status: "completed",
        controlSample: 3200,
        variantSample: 3150,
        controlValue: 8.4,
        variantValue: 9.1,
        uplift: -8.3,
        confidence: 88.2,
        recommendation: "rollback",
        createdAt: "2026-01-09T11:00:00Z",
    },
];

export const MOCK_KPIS: KPICard[] = [
    {
        key: "conversion_rate",
        label: "Conversion Rate",
        value: "3.8%",
        numericValue: 3.8,
        change: 12.4,
        changeLabel: "vs last month",
        icon: "📈",
        format: "percent",
    },
    {
        key: "arpa",
        label: "ARPA",
        value: "$67",
        numericValue: 67,
        change: 4.2,
        changeLabel: "vs last month",
        icon: "💰",
        format: "currency",
    },
    {
        key: "churn",
        label: "Churn Rate",
        value: "4.1%",
        numericValue: 4.1,
        change: -18.0,
        changeLabel: "vs last month",
        icon: "📉",
        format: "percent",
    },
    {
        key: "nrr",
        label: "Net Revenue Retention",
        value: "112%",
        numericValue: 112,
        change: 3.7,
        changeLabel: "vs last quarter",
        icon: "🔄",
        format: "percent",
    },
];

// ═══════════════════════════════════════════════════════════════════════
//  Helpers
// ═══════════════════════════════════════════════════════════════════════

export function recommendationFor(uplift: number | null, confidence: number | null): Recommendation | null {
    if (uplift == null || confidence == null) return null;
    if (confidence >= 95 && uplift > 0) return "ship";
    if (confidence >= 95 && uplift < 0) return "rollback";
    return "hold";
}

export function formatKPIValue(value: number, format: "percent" | "currency" | "ratio"): string {
    switch (format) {
        case "percent":
            return `${value}%`;
        case "currency":
            return `$${value.toLocaleString()}`;
        case "ratio":
            return `${value}×`;
    }
}

export function statusColor(status: ExperimentStatus): string {
    switch (status) {
        case "draft":
            return "hsl(var(--text-tertiary))";
        case "running":
            return "hsl(var(--brand-primary))";
        case "completed":
            return "hsl(var(--success))";
    }
}

export function recommendationConfig(r: Recommendation): { label: string; color: string; bg: string; icon: string } {
    switch (r) {
        case "ship":
            return { label: "Ship it", color: "hsl(var(--success))", bg: "hsl(var(--success) / 0.08)", icon: "🚀" };
        case "hold":
            return { label: "Hold — needs more data", color: "hsl(var(--warning))", bg: "hsl(var(--warning) / 0.08)", icon: "⏸️" };
        case "rollback":
            return { label: "Rollback", color: "hsl(var(--error))", bg: "hsl(var(--error) / 0.08)", icon: "⛔" };
    }
}
