// app/app/page.tsx — App dashboard redirect / overview
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Brain,
    Palette,
    MessageSquare,
    FlaskConical,
    BarChart3,
    ArrowRight,
    Sparkles,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import type { Brand, Organization } from "@/types";

const quickActions = [
    {
        icon: Brain,
        title: "Brand Diagnostic",
        description: "Score your brand's psychological impact (0–100)",
        href: "diagnostic",
        color: "var(--brand-primary)",
    },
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
        description: "Create customer-centric copy frameworks",
        href: "messaging",
        color: "var(--brand-accent)",
    },
    {
        icon: FlaskConical,
        title: "A/B Experiment",
        description: "Run trustworthy brand experiments",
        href: "experiments",
        color: "var(--info)",
    },
    {
        icon: BarChart3,
        title: "KPI Dashboard",
        description: "Track conversion, ARPA, churn, NRR",
        href: "kpis",
        color: "var(--success)",
    },
];

export default function AppDashboard() {
    const { user } = useAuth();
    const router = useRouter();
    const [brand, setBrand] = useState<Brand | null>(null);
    const [org, setOrg] = useState<Organization | null>(null);

    useEffect(() => {
        try {
            const brandData = localStorage.getItem("brandmind_current_brand");
            const orgData = localStorage.getItem("brandmind_current_org");
            if (brandData) setBrand(JSON.parse(brandData));
            if (orgData) setOrg(JSON.parse(orgData));
        } catch {
            // ignore
        }
    }, []);

    return (
        <div className="animate-fade-in-up">
            {/* Welcome */}
            <div className="mb-8">
                <h1
                    style={{
                        fontSize: "1.75rem",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        marginBottom: "0.5rem",
                    }}
                >
                    Welcome back, {user?.fullName?.split(" ")[0] ?? "there"}{" "}
                    <span style={{ fontSize: "1.5rem" }}>👋</span>
                </h1>
                <p style={{ color: "hsl(var(--text-secondary))", fontSize: "0.95rem" }}>
                    {org && brand ? (
                        <>
                            <strong style={{ color: "hsl(var(--text-primary))" }}>{org.name}</strong>
                            {" · "}
                            {brand.name}
                        </>
                    ) : (
                        "Your brand psychology dashboard"
                    )}
                </p>
            </div>

            {/* Brand Score Card (if available) */}
            {brand && (
                <div
                    className="card mb-8"
                    style={{
                        padding: "2rem",
                        background:
                            "linear-gradient(135deg, hsl(var(--brand-primary) / 0.03), hsl(var(--brand-secondary) / 0.03))",
                    }}
                >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Sparkles
                                    size={18}
                                    style={{ color: "hsl(var(--brand-primary))" }}
                                />
                                <span
                                    className="text-xs font-semibold uppercase tracking-wider"
                                    style={{ color: "hsl(var(--text-tertiary))" }}
                                >
                                    Brand Psychology Score
                                </span>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span
                                    className="text-gradient"
                                    style={{
                                        fontSize: "3rem",
                                        fontWeight: 800,
                                        lineHeight: 1,
                                        letterSpacing: "-0.03em",
                                    }}
                                >
                                    {brand.diagnosticScore ?? "—"}
                                </span>
                                <span
                                    className="text-sm"
                                    style={{ color: "hsl(var(--text-tertiary))" }}
                                >
                                    / 100
                                </span>
                            </div>
                            <p
                                className="text-sm mt-1"
                                style={{ color: "hsl(var(--text-secondary))" }}
                            >
                                {brand.diagnosticScore
                                    ? "Run another diagnostic to track improvement"
                                    : "Run your first diagnostic to get your score"}
                            </p>
                        </div>
                        <Link
                            href={`/app/brands/${brand.id}/diagnostic`}
                            className="btn-primary"
                        >
                            {brand.diagnosticScore ? "Re-run" : "Start"} Diagnostic
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            )}

            {/* Quick Actions */}
            <h2
                className="mb-4"
                style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                }}
            >
                Quick Actions
            </h2>
            <div
                className="grid gap-4"
                style={{
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                }}
            >
                {quickActions.map((action) => (
                    <button
                        key={action.title}
                        onClick={() => {
                            if (brand) {
                                router.push(`/app/brands/${brand.id}/${action.href}`);
                            }
                        }}
                        className="card flex items-start gap-3 text-left hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-indigo-500/10"
                        style={{
                            padding: "1.25rem",
                            cursor: "pointer",
                            border: "1px solid hsl(var(--border-default))",
                            background: "hsl(var(--bg-primary))",
                        }}
                    >
                        <div
                            className="flex items-center justify-center rounded-lg"
                            style={{
                                width: 40,
                                height: 40,
                                background: `hsl(${action.color} / 0.1)`,
                                flexShrink: 0,
                            }}
                        >
                            <action.icon
                                size={20}
                                style={{ color: `hsl(${action.color})` }}
                            />
                        </div>
                        <div>
                            <div
                                className="text-sm font-semibold mb-0.5"
                                style={{ color: "hsl(var(--text-primary))" }}
                            >
                                {action.title}
                            </div>
                            <div
                                className="text-xs"
                                style={{ color: "hsl(var(--text-tertiary))" }}
                            >
                                {action.description}
                            </div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
