// app/about/page.tsx — About page with answer-first content
import type { Metadata } from "next";
import Link from "next/link";
import {
    ArrowRight,
    Brain,
    FlaskConical,
    BarChart3,
    Heart,
    Users,
    Globe,
} from "lucide-react";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "About BrandMind — The Brand Psychology Platform",
    description:
        "BrandMind was built on the belief that brand decisions should be grounded in psychology and measured in revenue. Learn about our mission, team, and approach to brand optimization.",
};

const values = [
    {
        icon: Brain,
        title: "Psychology-First",
        description:
            "Every recommendation is grounded in established psychological principles — color psychology, behavioral economics, and messaging science.",
    },
    {
        icon: FlaskConical,
        title: "Experiment-Driven",
        description:
            "We believe in trustworthy data over opinions. Every brand change should be tested with statistical rigor before shipping.",
    },
    {
        icon: BarChart3,
        title: "Revenue-Connected",
        description:
            "Brand is not a cost center. We connect every experiment and optimization to real KPIs: conversion, ARPA, churn, and NRR.",
    },
    {
        icon: Heart,
        title: "Brand-Empathetic",
        description:
            "We respect that brands are deeply personal. Our tools augment human creativity — they never replace it.",
    },
    {
        icon: Users,
        title: "Team-Collaborative",
        description:
            "Brand decisions involve multiple stakeholders. BrandMind gives marketers, designers, and executives a shared language.",
    },
    {
        icon: Globe,
        title: "Accessible by Design",
        description:
            "Every palette we suggest is WCAG AA compliant. Every component we build meets accessibility standards.",
    },
];

export default function AboutPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        breadcrumbSchema([
                            { name: "Home", href: "/" },
                            { name: "About", href: "/about" },
                        ])
                    ),
                }}
            />

            {/* ── Hero ─────────────────────────────────────────────────── */}
            <section
                className="section bg-grain"
                style={{
                    paddingTop: "4rem",
                    paddingBottom: "3rem",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div className="bg-mesh" />
                <div className="container" style={{ position: "relative", zIndex: 2 }}>
                    <div style={{ maxWidth: 700, margin: "0 auto" }} className="text-center">
                        <h1
                            className="text-gradient-hero"
                            style={{
                                fontSize: "clamp(2rem, 4.5vw, 3rem)",
                                fontWeight: 800,
                                lineHeight: 1.15,
                                letterSpacing: "-0.03em",
                                marginBottom: "1.5rem",
                            }}
                        >
                            What Is BrandMind? Psychology-Driven
                            <br />
                            Brand Optimization for Revenue Growth
                        </h1>
                        <p
                            style={{
                                fontSize: "1.1rem",
                                lineHeight: 1.7,
                                color: "hsl(var(--text-secondary))",
                            }}
                        >
                            BrandMind was founded on a simple observation: most brand decisions are
                            made on intuition, but the best ones are made on psychology and data.
                            We built the platform that bridges the gap — from perception to profit.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Story ────────────────────────────────────────────────── */}
            <section className="section">
                <div className="container" style={{ maxWidth: 720 }}>
                    <h2
                        style={{
                            fontSize: "1.75rem",
                            fontWeight: 700,
                            marginBottom: "1.25rem",
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Our Story
                    </h2>
                    <div
                        className="flex flex-col gap-5 text-base"
                        style={{
                            color: "hsl(var(--text-secondary))",
                            lineHeight: 1.8,
                        }}
                    >
                        <p>
                            We spent years watching companies invest millions in rebrands,
                            pricing redesigns, and messaging overhauls — only to measure
                            success by &quot;how it feels.&quot; Meanwhile, the academic research on
                            color psychology, price anchoring, and emotional messaging was
                            sitting unused in journals.
                        </p>
                        <p>
                            BrandMind brings that science into a practical platform. We
                            translate decades of research in brand psychology and behavioral
                            economics into tools that any team can use — generate variants,
                            run experiments, and connect every change to the metrics that
                            matter: conversion rate, ARPA, churn, and NRR.
                        </p>
                        <p>
                            Today, <strong style={{ color: "hsl(var(--text-primary))" }}>2,400+ brands</strong> use
                            BrandMind to make evidence-based brand decisions. They see an
                            average 18% conversion lift and 34% ARPA improvement because they
                            stopped guessing and started testing.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Values ───────────────────────────────────────────────── */}
            <section
                className="section"
                style={{ background: "hsl(var(--bg-secondary))" }}
            >
                <div className="container">
                    <div className="text-center mb-10">
                        <h2
                            style={{
                                fontSize: "1.75rem",
                                fontWeight: 700,
                                letterSpacing: "-0.02em",
                                marginBottom: "0.75rem",
                            }}
                        >
                            Our Values
                        </h2>
                        <p style={{ color: "hsl(var(--text-secondary))", maxWidth: 500, margin: "0 auto" }}>
                            The principles that shape everything we build.
                        </p>
                    </div>

                    <div
                        className="grid gap-6"
                        style={{
                            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                        }}
                    >
                        {values.map((v) => (
                            <div key={v.title} className="card" style={{ padding: "1.75rem" }}>
                                <div
                                    className="flex items-center justify-center rounded-lg mb-4"
                                    style={{
                                        width: 44,
                                        height: 44,
                                        background: "hsl(var(--brand-primary) / 0.1)",
                                    }}
                                >
                                    <v.icon size={22} style={{ color: "hsl(var(--brand-primary))" }} />
                                </div>
                                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                                    {v.title}
                                </h3>
                                <p
                                    className="text-sm"
                                    style={{
                                        color: "hsl(var(--text-secondary))",
                                        lineHeight: 1.65,
                                    }}
                                >
                                    {v.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Internal Cross-Links ─────────────────────────── */}
            <section className="section" style={{ paddingTop: 0, paddingBottom: "2rem" }}>
                <div className="container" style={{ maxWidth: 640 }}>
                    <h2
                        style={{
                            fontSize: "1.1rem",
                            fontWeight: 700,
                            marginBottom: "1rem",
                        }}
                    >
                        Explore BrandMind
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/pricing" className="btn-secondary text-sm">View Pricing Plans</Link>
                        <Link href="/blog" className="btn-secondary text-sm">Read the Blog</Link>
                        <Link href="/faq" className="btn-secondary text-sm">FAQ</Link>
                    </div>
                </div>
            </section>

            {/* ── CTA ──────────────────────────────────────────── */}
            <section className="section">
                <div className="container">
                    <div
                        className="text-center p-10 rounded-xl"
                        style={{
                            background:
                                "linear-gradient(135deg, hsl(var(--brand-primary) / 0.05), hsl(var(--brand-secondary) / 0.05))",
                            border: "1px solid hsl(var(--border-default))",
                            maxWidth: 640,
                            margin: "0 auto",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "1.5rem",
                                fontWeight: 700,
                                marginBottom: "0.75rem",
                            }}
                        >
                            Join 2,400+ Brands Making Smarter Decisions
                        </h2>
                        <p
                            style={{
                                color: "hsl(var(--text-secondary))",
                                marginBottom: "1.5rem",
                            }}
                        >
                            Start with a free brand diagnostic and see your Brand Psychology
                            Score in under 5 minutes.
                        </p>
                        <Link href="/auth/register" className="btn-primary">
                            Start Free
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
