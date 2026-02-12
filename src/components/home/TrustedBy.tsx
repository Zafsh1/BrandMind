export default function TrustedBy() {
    const logos = [
        { name: "Stripe", width: 100 },
        { name: "Notion", width: 110 },
        { name: "Linear", width: 100 },
        { name: "Vercel", width: 110 },
        { name: "Figma", width: 100 },
        { name: "Framer", width: 110 },
    ];

    return (
        <section
            style={{
                borderBottom: "1px solid hsl(var(--border-default))",
                padding: "2.5rem 0",
                background: "hsl(var(--bg-primary))"
            }}
        >
            <div className="container" style={{ textAlign: "center" }}>
                <p
                    style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: "hsl(var(--text-tertiary))",
                        marginBottom: "1.5rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em"
                    }}
                >
                    Trusted by leading product teams
                </p>
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "3rem",
                        opacity: 0.6,
                        filter: "grayscale(100%)",
                    }}
                >
                    {logos.map((logo) => (
                        <svg
                            key={logo.name}
                            width={logo.width}
                            height={32}
                            viewBox={`0 0 ${logo.width} 32`}
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ height: "2rem", width: "auto" }}
                        >
                            <text
                                x="50%"
                                y="50%"
                                dominantBaseline="middle"
                                textAnchor="middle"
                                fill="currentColor"
                                style={{
                                    fontFamily: "system-ui, sans-serif",
                                    fontSize: "24px",
                                    fontWeight: 800,
                                    letterSpacing: "-0.03em",
                                }}
                            >
                                {logo.name}
                            </text>
                        </svg>
                    ))}
                </div>
            </div>
        </section>
    );
}
