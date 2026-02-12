// components/diagnostic/GapCard.tsx — Single diagnostic gap with severity, category tag, recommendation
"use client";

import Link from "next/link";
import {
    AlertTriangle,
    AlertCircle,
    Info,
    ArrowRight,
    Palette,
    MessageSquare,
    DollarSign,
    Shield,
} from "lucide-react";
import type { DiagnosticGap, GapSeverity, GapCategory } from "@/lib/brand-diagnostic";
import { CATEGORY_LABELS, CATEGORY_COLORS, SEVERITY_COLORS } from "@/lib/brand-diagnostic";

const CATEGORY_ICONS: Record<GapCategory, typeof Palette> = {
    visual: Palette,
    messaging: MessageSquare,
    pricing: DollarSign,
    trust: Shield,
};

const SEVERITY_ICONS: Record<GapSeverity, typeof AlertTriangle> = {
    critical: AlertTriangle,
    high: AlertTriangle,
    medium: AlertCircle,
    low: Info,
};

const MODULE_LABELS: Record<string, string> = {
    "visual-lab": "Color & Shape Lab",
    messaging: "Messaging Engine",
    "pricing-lab": "Pricing Psychology Lab",
    experiments: "A/B Experiments",
};

interface GapCardProps {
    gap: DiagnosticGap;
    brandId: string;
    index: number;
}

export function GapCard({ gap, brandId, index }: GapCardProps) {
    const CategoryIcon = CATEGORY_ICONS[gap.category];
    const SeverityIcon = SEVERITY_ICONS[gap.severity];

    return (
        <div
            className="card animate-fade-in-up"
            style={{
                padding: 0,
                overflow: "hidden",
                animationDelay: `${index * 80}ms`,
                borderLeft: `3px solid hsl(${SEVERITY_COLORS[gap.severity]})`,
            }}
        >
            <div className="p-5">
                {/* Tags row */}
                <div className="flex items-center flex-wrap gap-2 mb-3">
                    {/* Severity badge */}
                    <span
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-full"
                        style={{
                            background: `hsl(${SEVERITY_COLORS[gap.severity]} / 0.1)`,
                            color: `hsl(${SEVERITY_COLORS[gap.severity]})`,
                        }}
                    >
                        <SeverityIcon size={12} />
                        {gap.severity}
                    </span>

                    {/* Category badge */}
                    <span
                        className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{
                            background: `hsl(${CATEGORY_COLORS[gap.category]} / 0.1)`,
                            color: `hsl(${CATEGORY_COLORS[gap.category]})`,
                        }}
                    >
                        <CategoryIcon size={12} />
                        {CATEGORY_LABELS[gap.category]}
                    </span>

                    {/* Impact estimate */}
                    <span
                        className="text-xs font-medium px-2 py-0.5 rounded-full ml-auto"
                        style={{
                            background: "hsl(var(--success) / 0.08)",
                            color: "hsl(var(--success))",
                        }}
                    >
                        {gap.impactEstimate}
                    </span>
                </div>

                {/* Title & description */}
                <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.375rem" }}>
                    {gap.title}
                </h3>
                <p
                    className="text-sm mb-3"
                    style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.6 }}
                >
                    {gap.description}
                </p>

                {/* Recommendation */}
                <div
                    className="text-sm p-3 rounded-lg"
                    style={{
                        background: "hsl(var(--bg-secondary))",
                        color: "hsl(var(--text-primary))",
                        lineHeight: 1.6,
                    }}
                >
                    <span className="font-semibold" style={{ color: "hsl(var(--brand-primary))" }}>
                        Fix →{" "}
                    </span>
                    {gap.recommendation}
                </div>
            </div>

            {/* Action footer */}
            <Link
                href={`/app/brands/${brandId}/${gap.linkedModule}`}
                className="flex items-center justify-between px-5 py-3 text-sm font-medium no-underline"
                style={{
                    borderTop: "1px solid hsl(var(--border-default))",
                    color: "hsl(var(--brand-primary))",
                    background: "hsl(var(--bg-secondary) / 0.5)",
                    transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = "hsl(var(--brand-primary) / 0.05)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = "hsl(var(--bg-secondary) / 0.5)";
                }}
            >
                Open {MODULE_LABELS[gap.linkedModule]}
                <ArrowRight size={16} />
            </Link>
        </div>
    );
}
