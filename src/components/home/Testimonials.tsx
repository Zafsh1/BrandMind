import Image from "next/image";

const testimonials = [
    {
        quote: "BrandMind helped us redesign our entire brand identity in 2 weeks. The psychology-backed approach increased our conversion rate by 28%.",
        name: "Sarah Chen",
        title: "VP Marketing",
        company: "CloudSync",
        metric: "+28% conversion",
        photo: "https://i.pravatar.cc/96?u=sarah",
    },
    {
        quote: "We used to guess at color choices. Now we use BrandMind's Color Lab and see measurable results. Our CTA clicks increased 21%.",
        name: "Michael Rodriguez",
        title: "Head of Growth",
        company: "DataFlow",
        metric: "+21% CTA clicks",
        photo: "https://i.pravatar.cc/96?u=michael",
    },
    {
        quote: "The pricing psychology tool alone paid for itself. We restructured our tiers and ARPA jumped $34 in the first month.",
        name: "Emily Watson",
        title: "CEO",
        company: "MetricHQ",
        metric: "+$34 ARPA",
        photo: "https://i.pravatar.cc/96?u=emily",
    },
];

export default function Testimonials() {
    return (
        <section className="section" style={{ background: "hsl(var(--bg-secondary))" }}>
            <div className="container">
                <div className="text-center mb-12">
                    <h2
                        style={{
                            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                            fontWeight: 700,
                            lineHeight: 1.15,
                            marginBottom: "1rem",
                        }}
                    >
                        Loved by <span className="text-gradient">Growth Leaders</span>
                    </h2>
                    <p
                        style={{
                            fontSize: "1.1rem",
                            color: "hsl(var(--text-secondary))",
                            maxWidth: 560,
                            margin: "0 auto",
                        }}
                    >
                        Join 2,400+ brands using psychology to drive revenue.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            className="card animate-fade-in-up"
                            style={{
                                padding: "2rem",
                                display: "flex",
                                flexDirection: "column",
                                animationDelay: `${i * 100}ms`,
                            }}
                        >
                            {/* Metric Badge */}
                            <div
                                className="inline-flex self-start px-3 py-1 rounded-full text-xs font-bold mb-4"
                                style={{
                                    background: "hsl(var(--success) / 0.1)",
                                    color: "hsl(var(--success))",
                                    border: "1px solid hsl(var(--success) / 0.2)",
                                }}
                            >
                                {t.metric}
                            </div>

                            {/* Quote */}
                            <blockquote
                                style={{
                                    fontSize: "1rem",
                                    lineHeight: 1.6,
                                    color: "hsl(var(--text-primary))",
                                    flex: 1,
                                    marginBottom: "1.5rem",
                                }}
                            >
                                &quot;{t.quote}&quot;
                            </blockquote>

                            {/* Author */}
                            <div className="flex items-center gap-3 mt-auto">
                                <div
                                    style={{
                                        width: 48,
                                        height: 48,
                                        position: "relative",
                                        borderRadius: "50%",
                                        overflow: "hidden",
                                        background: "hsl(var(--neutral-200))",
                                    }}
                                >
                                    <Image
                                        src={t.photo}
                                        alt={t.name}
                                        fill
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-sm" style={{ color: "hsl(var(--text-primary))" }}>
                                        {t.name}
                                    </div>
                                    <div className="text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                                        {t.title}, {t.company}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
