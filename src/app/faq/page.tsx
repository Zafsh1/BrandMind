// app/faq/page.tsx — Full FAQ page with FAQPage JSON-LD schema
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { faqPageSchema, breadcrumbSchema } from "@/lib/seo";
import { faqItems } from "@/config/faq";

export const metadata: Metadata = {
    title: "FAQ — Frequently Asked Questions About BrandMind",
    description:
        "Get answers about BrandMind's brand psychology platform, color psychology lab, pricing psychology engine, A/B experimentation, and KPI tracking. Learn how BrandMind connects brand changes to revenue.",
};

export default function FaqPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqPageSchema(faqItems)),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        breadcrumbSchema([
                            { name: "Home", href: "/" },
                            { name: "FAQ", href: "/faq" },
                        ])
                    ),
                }}
            />

            {/* ── Hero ─────────────────────────────────────────────────── */}
            <section
                className="section bg-grain"
                style={{
                    paddingTop: "4rem",
                    paddingBottom: "2.5rem",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div className="bg-mesh" />
                <div className="container" style={{ position: "relative", zIndex: 2 }}>
                    <div className="text-center" style={{ maxWidth: 600, margin: "0 auto" }}>
                        <h1
                            className="text-gradient-hero"
                            style={{
                                fontSize: "clamp(2rem, 4.5vw, 3rem)",
                                fontWeight: 800,
                                lineHeight: 1.15,
                                letterSpacing: "-0.03em",
                                marginBottom: "1rem",
                            }}
                        >
                            How BrandMind Works: Questions Answered
                        </h1>
                        <p
                            style={{
                                fontSize: "1.1rem",
                                color: "hsl(var(--text-secondary))",
                                lineHeight: 1.7,
                            }}
                        >
                            Everything you need to know about BrandMind&apos;s brand psychology
                            platform, experiments, and how it connects to your revenue KPIs.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── FAQ List ─────────────────────────────────────────────── */}
            <section className="section" style={{ paddingTop: "2rem" }}>
                <div className="container" style={{ maxWidth: 780 }}>
                    <div className="flex flex-col gap-3">
                        {faqItems.map((faq, i) => (
                            <details
                                key={i}
                                className="card group"
                                style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}
                            >
                                <summary
                                    className="flex items-center justify-between px-6 py-5 font-semibold"
                                    style={{ listStyle: "none", userSelect: "none", fontSize: "0.95rem" }}
                                >
                                    {faq.question}
                                    <ChevronRight
                                        size={18}
                                        style={{
                                            color: "hsl(var(--text-tertiary))",
                                            transition: "transform var(--transition-fast)",
                                            flexShrink: 0,
                                        }}
                                        className="group-open:rotate-90"
                                    />
                                </summary>
                                <div
                                    className="px-6 pb-5 text-sm leading-relaxed"
                                    style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.7 }}
                                >
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>

                    {/* ── Internal Cross-Links ────────────────────────── */}
                    <div className="mt-12 mb-8">
                        <h2
                            style={{
                                fontSize: "1.1rem",
                                fontWeight: 700,
                                marginBottom: "1rem",
                            }}
                        >
                            Learn More About BrandMind
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/pricing" className="btn-secondary text-sm">
                                View Pricing Plans
                            </Link>
                            <Link href="/about" className="btn-secondary text-sm">
                                About Our Mission
                            </Link>
                            <Link href="/blog" className="btn-secondary text-sm">
                                Read the Blog
                            </Link>
                        </div>
                    </div>

                    {/* CTA */}
                    <div
                        className="text-center mt-4 p-8 rounded-xl"
                        style={{
                            background:
                                "linear-gradient(135deg, hsl(var(--brand-primary) / 0.05), hsl(var(--brand-secondary) / 0.05))",
                            border: "1px solid hsl(var(--border-default))",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "1.5rem",
                                fontWeight: 700,
                                marginBottom: "0.75rem",
                            }}
                        >
                            Still have questions?
                        </h2>
                        <p
                            style={{
                                color: "hsl(var(--text-secondary))",
                                marginBottom: "1.5rem",
                                fontSize: "0.95rem",
                            }}
                        >
                            Our team is happy to help. Reach out and we&apos;ll get back to you
                            within 24 hours.
                        </p>
                        <Link href="/contact" className="btn-primary">
                            Contact Us
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
