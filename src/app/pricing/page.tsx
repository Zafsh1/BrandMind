// app/pricing/page.tsx — Pricing page with psychological structure and JSON-LD
import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, ArrowRight, Shield, Star } from "lucide-react";
import { productOfferSchema, breadcrumbSchema } from "@/lib/seo";
import { pricingTiers } from "@/config/pricing";

export const metadata: Metadata = {
    title: "Pricing — Plans for Every Brand Stage",
    description:
        "BrandMind offers a Free Starter plan, a Growth plan at $79/mo for scaling teams, and an Enterprise plan at $499/mo for portfolio optimization. Start with a free brand diagnostic today.",
};

export default function PricingPage() {
    const jsonLdOffers = productOfferSchema(
        pricingTiers.map((t) => ({
            name: t.name,
            description: t.tagline,
            price: String(t.price),
            priceCurrency: "USD",
            billingPeriod: t.period,
            features: t.features.filter((f) => f.included).map((f) => f.text),
        }))
    );

    const jsonLdBreadcrumb = breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: "Pricing", href: "/pricing" },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOffers) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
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
                    <div className="text-center" style={{ maxWidth: 640, margin: "0 auto" }}>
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
                            BrandMind Pricing: Free Starter, Growth at $79/mo, Enterprise at $499/mo
                        </h1>
                        <p
                            style={{
                                fontSize: "1.1rem",
                                lineHeight: 1.7,
                                color: "hsl(var(--text-secondary))",
                            }}
                        >
                            Start free. Upgrade when your brand is ready to scale.
                            All plans include the Brand Diagnostic and core psychology tools.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Pricing Cards ────────────────────────────────────────── */}
            <section className="section" style={{ paddingTop: "2rem" }}>
                <div className="container">
                    <div
                        className="grid gap-6 items-stretch"
                        style={{
                            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                            maxWidth: 1100,
                            margin: "0 auto",
                        }}
                    >
                        {pricingTiers.map((tier) => (
                            <div
                                key={tier.id}
                                className={`${tier.highlighted ? "card-highlighted" : "card"} relative flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10`}
                                style={{
                                    padding: "2.5rem 2rem",
                                    display: "flex",
                                    flexDirection: "column",
                                    position: "relative",
                                    ...(tier.highlighted
                                        ? { transform: "scale(1.03)" }
                                        : {}),
                                }}
                            >
                                {/* Badge */}
                                {tier.badge && (
                                    <div
                                        className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold"
                                        style={{
                                            position: "absolute",
                                            top: -12,
                                            left: "50%",
                                            transform: "translateX(-50%)",
                                            background: "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                                            color: "white",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        <Star size={12} />
                                        {tier.badge}
                                    </div>
                                )}

                                {/* Tier Info */}
                                <div className="mb-6">
                                    <h2
                                        style={{
                                            fontSize: "1.25rem",
                                            fontWeight: 700,
                                            marginBottom: "0.25rem",
                                        }}
                                    >
                                        {tier.name}
                                    </h2>
                                    <p
                                        className="text-sm"
                                        style={{ color: "hsl(var(--text-tertiary))" }}
                                    >
                                        {tier.tagline}
                                    </p>
                                </div>

                                {/* Price */}
                                <div className="mb-6">
                                    <div className="flex items-baseline gap-1">
                                        <span
                                            style={{
                                                fontSize: "3rem",
                                                fontWeight: 800,
                                                lineHeight: 1,
                                                letterSpacing: "-0.03em",
                                            }}
                                        >
                                            {tier.priceLabel}
                                        </span>
                                        {tier.period !== "forever" && (
                                            <span
                                                className="text-sm"
                                                style={{ color: "hsl(var(--text-tertiary))" }}
                                            >
                                                {tier.period}
                                            </span>
                                        )}
                                    </div>
                                    {tier.period === "forever" && (
                                        <span
                                            className="text-xs"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            Free forever
                                        </span>
                                    )}
                                </div>

                                {/* CTA */}
                                <Link
                                    href={tier.id === "enterprise" ? "/contact" : "/auth/register"}
                                    className={`${tier.highlighted ? "btn-primary shadow-indigo-500/25" : "btn-secondary hover:bg-white hover:text-black"} transition-all duration-300 hover:scale-105 shadow-lg`}
                                    style={{
                                        width: "100%",
                                        justifyContent: "center",
                                        marginBottom: "1.5rem",
                                    }}
                                >
                                    {tier.cta}
                                    <ArrowRight size={16} />
                                </Link>

                                {/* Features */}
                                <ul
                                    className="flex flex-col gap-2.5 flex-1"
                                    style={{ listStyle: "none", padding: 0, margin: 0 }}
                                >
                                    {tier.features.map((feat) => (
                                        <li
                                            key={feat.text}
                                            className="flex items-start gap-2 text-sm"
                                            style={{
                                                color: feat.included
                                                    ? "hsl(var(--text-secondary))"
                                                    : "hsl(var(--text-tertiary))",
                                                opacity: feat.included ? 1 : 0.5,
                                            }}
                                        >
                                            {feat.included ? (
                                                <Check
                                                    size={16}
                                                    style={{
                                                        color: "hsl(var(--success))",
                                                        flexShrink: 0,
                                                        marginTop: 2,
                                                    }}
                                                />
                                            ) : (
                                                <X
                                                    size={16}
                                                    style={{
                                                        color: "hsl(var(--text-tertiary))",
                                                        flexShrink: 0,
                                                        marginTop: 2,
                                                    }}
                                                />
                                            )}
                                            {feat.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Trust bar */}
                    <div className="text-center mt-10">
                        <p
                            className="flex items-center justify-center gap-2 text-sm"
                            style={{ color: "hsl(var(--text-tertiary))" }}
                        >
                            <Shield size={16} />
                            14-day free trial on Growth · Cancel anytime · No lock-in contracts
                        </p>
                    </div>

                    {/* ── Internal Cross-Links ────────────────────────── */}
                    <div className="text-center mt-8">
                        <p className="text-sm mb-3" style={{ color: "hsl(var(--text-tertiary))" }}>
                            Want to learn more before choosing a plan?
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <Link href="/about" className="btn-secondary text-sm">About BrandMind</Link>
                            <Link href="/blog" className="btn-secondary text-sm">Read the Blog</Link>
                            <Link href="/faq" className="btn-secondary text-sm">View FAQ</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ about Pricing ────────────────────────────────────── */}
            <section
                className="section"
                style={{ background: "hsl(var(--bg-secondary))" }}
            >
                <div className="container" style={{ maxWidth: 700 }}>
                    <h2
                        className="text-center mb-8"
                        style={{
                            fontSize: "1.75rem",
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Pricing Questions
                    </h2>
                    <div className="flex flex-col gap-3">
                        {[
                            {
                                q: "Can I start for free?",
                                a: "Yes. The Starter plan is free forever and includes 1 brand, basic diagnostics, color suggestions, 3 messaging templates, and 1 experiment per month.",
                            },
                            {
                                q: "What happens after my 14-day trial on Growth?",
                                a: "If you don't upgrade, you'll be moved to the Starter plan with no data loss. You can upgrade again at any time.",
                            },
                            {
                                q: "Do you offer discounts for annual billing?",
                                a: "Yes. Annual billing saves you 20%. Contact us for a custom quote on Enterprise plans.",
                            },
                            {
                                q: "Can I switch plans anytime?",
                                a: "Absolutely. Upgrade, downgrade, or cancel at any time. Changes take effect at the next billing cycle.",
                            },
                        ].map((faq, i) => (
                            <details
                                key={i}
                                className="card"
                                style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}
                            >
                                <summary
                                    className="flex items-center justify-between px-6 py-4 text-sm font-semibold"
                                    style={{ listStyle: "none", userSelect: "none" }}
                                >
                                    {faq.q}
                                </summary>
                                <div
                                    className="px-6 pb-4 text-sm"
                                    style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.65 }}
                                >
                                    {faq.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
