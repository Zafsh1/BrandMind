// app/blog/page.tsx — Blog index page
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Blog — Brand Psychology Insights & Research",
    description:
        "Explore articles on brand psychology, color psychology, pricing behavioral economics, A/B testing methodology, and how to connect brand changes to measurable revenue growth.",
};

// Placeholder blog posts — in production these would come from a CMS
const posts = [
    {
        slug: "color-psychology-conversion",
        title: "How Color Psychology Drives a 23% Conversion Lift: The Science Behind Your Palette",
        excerpt:
            "Research shows color accounts for up to 90% of snap judgments about products. Learn how to apply the 60-30-10 rule with psychologically-informed palettes that drive measurable conversion improvements.",
        author: "Dr. Maya Patel",
        date: "2026-02-01",
        readTime: "8 min read",
        category: "Color Psychology",
    },
    {
        slug: "pricing-anchoring-arpa",
        title: "Price Anchoring Strategies That Increased ARPA by 34%: A Data-Driven Guide",
        excerpt:
            "Behavioral economics research on anchoring bias shows that the first price a buyer sees fundamentally shapes their willingness to pay. Here's how to structure three-tier pricing for maximum ARPA.",
        author: "James Chen",
        date: "2026-01-25",
        readTime: "10 min read",
        category: "Pricing Psychology",
    },
    {
        slug: "ab-testing-brand-experiments",
        title: "Beyond Basic A/B Testing: How to Run Brand Experiments You Can Trust",
        excerpt:
            "Most A/B tests on brand elements fail because of underpowered samples, SRM issues, or wrong KPIs. Learn the experimental design principles that make brand experiments reliable and actionable.",
        author: "Sarah Kim",
        date: "2026-01-18",
        readTime: "12 min read",
        category: "Experimentation",
    },
    {
        slug: "messaging-frameworks-saas",
        title: "Pain → Outcome → Proof: The Messaging Framework That Triples Landing Page Engagement",
        excerpt:
            "Customer-centric messaging outperforms feature-centric messaging by 3x. This guide breaks down the pain → outcome → proof framework with templates you can deploy today.",
        author: "Dr. Maya Patel",
        date: "2026-01-10",
        readTime: "7 min read",
        category: "Messaging",
    },
];

export default function BlogIndexPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        breadcrumbSchema([
                            { name: "Home", href: "/" },
                            { name: "Blog", href: "/blog" },
                        ])
                    ),
                }}
            />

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
                            Brand Psychology Insights
                        </h1>
                        <p
                            style={{
                                fontSize: "1.1rem",
                                color: "hsl(var(--text-secondary))",
                                lineHeight: 1.7,
                            }}
                        >
                            Research-backed strategies for color, pricing, messaging, and experimentation
                            — all aimed at connecting brand decisions to revenue.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section" style={{ paddingTop: "2rem" }}>
                <div className="container" style={{ maxWidth: 860 }}>
                    <div className="flex flex-col gap-6">
                        {posts.map((post) => (
                            <article key={post.slug} className="card" style={{ padding: "2rem" }}>
                                <div className="flex items-center gap-3 mb-3">
                                    <span
                                        className="text-xs font-semibold px-2.5 py-1 rounded-full"
                                        style={{
                                            background: "hsl(var(--brand-primary) / 0.1)",
                                            color: "hsl(var(--brand-primary))",
                                        }}
                                    >
                                        {post.category}
                                    </span>
                                    <span
                                        className="flex items-center gap-1 text-xs"
                                        style={{ color: "hsl(var(--text-tertiary))" }}
                                    >
                                        <Clock size={12} />
                                        {post.readTime}
                                    </span>
                                </div>
                                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem", lineHeight: 1.35 }}>
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="no-underline"
                                        style={{ color: "inherit" }}
                                    >
                                        {post.title}
                                    </Link>
                                </h2>
                                <p
                                    className="text-sm mb-4"
                                    style={{ color: "hsl(var(--text-secondary))", lineHeight: 1.65 }}
                                >
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span
                                        className="flex items-center gap-1.5 text-xs"
                                        style={{ color: "hsl(var(--text-tertiary))" }}
                                    >
                                        <User size={12} />
                                        {post.author} · {post.date}
                                    </span>
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="flex items-center gap-1 text-sm font-semibold no-underline"
                                        style={{ color: "hsl(var(--brand-primary))" }}
                                    >
                                        Read more
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
