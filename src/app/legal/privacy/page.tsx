// app/legal/privacy/page.tsx — Privacy Policy
import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "BrandMind Privacy Policy — how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        breadcrumbSchema([
                            { name: "Home", href: "/" },
                            { name: "Legal", href: "/legal" },
                            { name: "Privacy Policy", href: "/legal/privacy" },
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
                        Privacy Policy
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
                                1. Information We Collect
                            </h2>
                            <p>
                                When you create a BrandMind account, we collect your name, email address,
                                and organization details. When you use our brand diagnostic and experiment
                                tools, we process the brand data you provide (colors, messaging, pricing
                                configurations) to deliver our services.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                2. How We Use Your Data
                            </h2>
                            <p>
                                We use your data to provide, maintain, and improve BrandMind&apos;s
                                services. We do not sell your personal data. Brand experiment data is
                                used solely to generate your diagnostic reports and recommendations.
                                Aggregated, anonymized data may be used to improve our psychology models.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                3. Data Security
                            </h2>
                            <p>
                                We implement industry-standard security measures including encryption
                                in transit (TLS 1.3) and at rest (AES-256). Access to customer data
                                is limited to authorized personnel following the principle of least
                                privilege.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                4. Data Retention
                            </h2>
                            <p>
                                We retain your data for as long as your account is active. You can
                                request deletion of your data at any time by contacting
                                privacy@brandmind.ai. Upon account deletion, we remove your data
                                within 30 days.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                5. Your Rights (GDPR)
                            </h2>
                            <p>
                                If you are in the EEA, you have the right to access, rectify, erase,
                                restrict processing, data portability, and object to processing of
                                your personal data. Contact privacy@brandmind.ai to exercise these rights.
                            </p>
                        </section>

                        <section>
                            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "hsl(var(--text-primary))", marginBottom: "0.5rem" }}>
                                6. Contact
                            </h2>
                            <p>
                                For any privacy-related questions, contact us at{" "}
                                <a
                                    href="mailto:privacy@brandmind.ai"
                                    style={{ color: "hsl(var(--brand-primary))" }}
                                >
                                    privacy@brandmind.ai
                                </a>.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </>
    );
}
