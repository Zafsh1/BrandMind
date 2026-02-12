// components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { footerColumns } from "@/config/navigation";

export function Footer() {
    const pathname = usePathname();
    const currentYear = new Date().getFullYear();

    // Don't render footer on auth, onboarding, or app routes
    if (
        pathname.startsWith("/app") ||
        pathname.startsWith("/auth") ||
        pathname.startsWith("/onboarding")
    ) {
        return null;
    }

    return (
        <footer
            role="contentinfo"
            className="section"
            style={{
                background: "hsl(var(--neutral-950))",
                color: "hsl(var(--neutral-300))",
                paddingTop: "4rem",
                paddingBottom: "2rem",
            }}
        >
            <div className="container">
                <div
                    className="grid gap-8"
                    style={{
                        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    }}
                >
                    {/* Brand Column */}
                    <div className="flex flex-col gap-4" style={{ gridColumn: "span 1" }}>
                        <Link
                            href="/"
                            className="flex items-center gap-2 font-bold text-lg no-underline"
                            style={{ color: "hsl(var(--neutral-100))" }}
                            aria-label="BrandMind home"
                        >
                            <span
                                className="flex items-center justify-center rounded-lg"
                                style={{
                                    width: 28,
                                    height: 28,
                                    background:
                                        "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                                }}
                            >
                                <Sparkles size={16} color="white" />
                            </span>
                            BrandMind
                        </Link>
                        <p className="text-sm leading-relaxed" style={{ maxWidth: 280 }}>
                            The brand psychology platform that connects perception to profit.
                            Diagnose, optimize, experiment, and grow.
                        </p>
                    </div>

                    {/* Link Columns */}
                    {footerColumns.map((col) => (
                        <div key={col.title}>
                            <h3
                                className="text-sm font-semibold mb-4 uppercase tracking-wider"
                                style={{ color: "hsl(var(--neutral-100))", letterSpacing: "0.08em" }}
                            >
                                {col.title}
                            </h3>
                            <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
                                {col.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm no-underline transition-colors"
                                            style={{ color: "hsl(var(--neutral-400))" }}
                                            onMouseEnter={(e) =>
                                                (e.currentTarget.style.color = "hsl(var(--neutral-100))")
                                            }
                                            onMouseLeave={(e) =>
                                                (e.currentTarget.style.color = "hsl(var(--neutral-400))")
                                            }
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div
                    className="flex flex-col md:flex-row items-center justify-between gap-4 mt-12 pt-6"
                    style={{ borderTop: "1px solid hsl(var(--neutral-800))" }}
                >
                    <p className="text-xs" style={{ color: "hsl(var(--neutral-500))" }}>
                        © {currentYear} BrandMind. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/legal/privacy"
                            className="text-xs no-underline transition-colors"
                            style={{ color: "hsl(var(--neutral-500))" }}
                        >
                            Privacy
                        </Link>
                        <Link
                            href="/legal/terms"
                            className="text-xs no-underline transition-colors"
                            style={{ color: "hsl(var(--neutral-500))" }}
                        >
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
