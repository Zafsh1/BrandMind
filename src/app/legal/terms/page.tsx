// app/legal/terms/page.tsx — Terms of Service
import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Terms of Service",
    description:
        "BrandMind Terms of Service — the agreement governing your use of the BrandMind platform.",
};

export default function TermsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        breadcrumbSchema([
                            { name: "Home", href: "/" },
                            { name: "Legal", href: "/legal" },
                            { name: "Terms of Service", href: "/legal/terms" },
                        ])
                    ),
                }}
            />

            <section className="section" style={{ paddingTop: "3rem" }}>
                <div className="container" style={{ maxWidth: 720 }}>
                    <h1
                        style={{
                            fontSize: "2rem",
                            fontWeight: 800,
                            letterSpacing: "-0.02em",
                            marginBottom: "0.5rem",
                        }}
                    >
                        Terms of Service
                    </h1>
                    <p
                        className="text-sm mb-8"
                        style={{ color: "hsl(var(--text-tertiary))" }}
                    >
                        Last updated: February 1, 2026
                    </p>

                    <div
                        className="flex flex-col gap-6"
                        style={{
                            color: "hsl(var(--text-secondary))",
                            lineHeight: 1.8,
                            fontSize: "0.95rem",
                        }}
                    >
                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                1. Acceptance of Terms
                            </h2>
                            <p>
                                By accessing or using BrandMind (&quot;the Service&quot;), you agree to
                                be bound by these Terms of Service. If you do not agree, do not
                                use the Service. These terms apply to all users, including
                                individual users and organization administrators.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                2. Service Description
                            </h2>
                            <p>
                                BrandMind is a brand psychology platform that provides brand
                                diagnostics, visual identity tools, messaging engines, pricing
                                psychology engines, A/B experimentation, and KPI dashboards.
                                Features may vary by plan (Starter, Growth, Enterprise).
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                3. User Accounts
                            </h2>
                            <p>
                                You are responsible for maintaining the confidentiality of your
                                account credentials. You must notify us immediately of any
                                unauthorized use. Each organization account may have multiple
                                users as permitted by their plan tier.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                4. Intellectual Property
                            </h2>
                            <p>
                                You retain ownership of all brand data, assets, and content you
                                provide to BrandMind. We retain ownership of the BrandMind
                                platform, algorithms, and generated recommendations. Design
                                tokens and exported configurations are licensed to you for
                                unrestricted commercial use.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                5. Billing & Cancellation
                            </h2>
                            <p>
                                Paid plans are billed monthly or annually. You may cancel at any
                                time; cancellation takes effect at the end of the current billing
                                period. Refunds are not provided for partial billing periods.
                                The Starter plan is free and requires no payment information.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                6. Limitation of Liability
                            </h2>
                            <p>
                                BrandMind provides psychological insights and recommendations
                                based on established research but does not guarantee specific
                                business outcomes. Our liability is limited to the amount you
                                paid for the Service in the 12 months preceding any claim.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                7. Contact
                            </h2>
                            <p>
                                For questions about these terms, contact us at{" "}
                                <a
                                    href="mailto:legal@brandmind.ai"
                                    style={{ color: "hsl(var(--brand-primary))" }}
                                >
                                    legal@brandmind.ai
                                </a>.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </>
    );
}
