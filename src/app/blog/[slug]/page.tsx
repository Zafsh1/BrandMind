// app/blog/[slug]/page.tsx — Blog article template with Article JSON-LD
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, User, Calendar } from "lucide-react";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";

// In production, this would come from a CMS or database
const articles: Record<
    string,
    {
        title: string;
        excerpt: string;
        content: string[];
        author: string;
        date: string;
        readTime: string;
        category: string;
    }
> = {
    "color-psychology-conversion": {
        title:
            "How Color Psychology Drives a 23% Conversion Lift: The Science Behind Your Palette",
        excerpt:
            "Research shows color accounts for up to 90% of snap judgments about products.",
        content: [
            "Color is one of the most powerful yet underutilized levers in brand optimization. Research published in the Journal of the Academy of Marketing Science shows that color accounts for up to 90% of snap judgments consumers make about products — often within 90 seconds of first viewing.",
            "The 60-30-10 rule provides a framework for palette construction that balances familiarity with visual interest. 60% of your visual space uses your dominant (typically neutral) color, 30% uses your secondary color for brand identity reinforcement, and 10% uses an accent color for critical UI elements like CTAs and alerts.",
            "But which colors you choose matters as much as how you distribute them. Blue tones increase perceptions of trust and reliability — which is why 33% of the world's top 100 brands use blue as their primary color. Warm colors like orange and red create urgency and energy, but can reduce perceived trustworthiness if overused.",
            "At BrandMind, we've analyzed 12,000+ brand experiments to identify the palette configurations that drive the highest conversion lifts across different industries. SaaS brands see the strongest results with cool-dominant palettes (blue/purple primaries) paired with warm accent colors (amber/orange) for CTAs — averaging a 23% conversion improvement over unoptimized palettes.",
            "Critically, every palette must meet WCAG AA contrast requirements. A beautiful color that users can't read is a conversion killer. BrandMind automatically validates contrast ratios and flags accessibility issues before you run a single experiment.",
        ],
        author: "Dr. Maya Patel",
        date: "2026-02-01",
        readTime: "8 min read",
        category: "Color Psychology",
    },
};

// Fallback article for any slug not in our map
const fallbackArticle = {
    title: "Coming Soon",
    excerpt: "This article is being written.",
    content: [
        "This article is currently being written by our research team. Check back soon for evidence-based insights on brand psychology.",
    ],
    author: "BrandMind Team",
    date: "2026-02-01",
    readTime: "5 min read",
    category: "Brand Psychology",
};

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = articles[slug] || fallbackArticle;
    return {
        title: article.title,
        description: article.excerpt,
    };
}

export default async function BlogArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = articles[slug] || fallbackArticle;

    const jsonLdArticle = articleSchema({
        title: article.title,
        description: article.excerpt,
        slug,
        datePublished: article.date,
        dateModified: article.date,
        authorName: article.author,
    });

    const jsonLdBreadcrumb = breadcrumbSchema([
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: article.title, href: `/blog/${slug}` },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
            />

            <section className="section" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
                <div className="container" style={{ maxWidth: 760 }}>
                    {/* Back link */}
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1.5 text-sm font-medium no-underline mb-8"
                        style={{ color: "hsl(var(--brand-primary))" }}
                    >
                        <ArrowLeft size={16} />
                        Back to Blog
                    </Link>

                    {/* Article Header */}
                    <header className="mb-8">
                        <span
                            className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-4"
                            style={{
                                background: "hsl(var(--brand-primary) / 0.1)",
                                color: "hsl(var(--brand-primary))",
                            }}
                        >
                            {article.category}
                        </span>
                        <h1
                            style={{
                                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                                fontWeight: 800,
                                lineHeight: 1.2,
                                letterSpacing: "-0.02em",
                                marginBottom: "1rem",
                            }}
                        >
                            {article.title}
                        </h1>
                        <div
                            className="flex flex-wrap items-center gap-4 text-sm"
                            style={{ color: "hsl(var(--text-tertiary))" }}
                        >
                            <span className="flex items-center gap-1.5">
                                <User size={14} />
                                {article.author}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Calendar size={14} />
                                {article.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock size={14} />
                                {article.readTime}
                            </span>
                        </div>
                    </header>

                    {/* Article Content */}
                    <article>
                        {article.content.map((paragraph, i) => (
                            <p
                                key={i}
                                style={{
                                    fontSize: "1.05rem",
                                    lineHeight: 1.8,
                                    color: "hsl(var(--text-secondary))",
                                    marginBottom: "1.5rem",
                                }}
                            >
                                {paragraph}
                            </p>
                        ))}
                    </article>

                    {/* Bottom CTA */}
                    <div
                        className="mt-12 p-8 rounded-xl text-center"
                        style={{
                            background:
                                "linear-gradient(135deg, hsl(var(--brand-primary) / 0.05), hsl(var(--brand-secondary) / 0.05))",
                            border: "1px solid hsl(var(--border-default))",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "1.25rem",
                                fontWeight: 700,
                                marginBottom: "0.5rem",
                            }}
                        >
                            Ready to Apply These Insights?
                        </h2>
                        <p
                            className="text-sm mb-4"
                            style={{ color: "hsl(var(--text-secondary))" }}
                        >
                            Start a free brand diagnostic and see how BrandMind applies color
                            psychology, pricing behavioral economics, and messaging science to
                            your brand.
                        </p>
                        <Link href="/auth/register" className="btn-primary">
                            Start Free Diagnostic
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
