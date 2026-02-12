// components/layout/Header.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, ArrowRight } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { useAuth } from "@/lib/auth-context";

export function Header() {
    const pathname = usePathname();
    const { isAuthenticated, isLoading, user } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Don't render header on auth, onboarding, or app routes
    const isAppRoute = pathname.startsWith("/app");
    const isAuthRoute = pathname.startsWith("/auth");
    const isOnboardingRoute = pathname.startsWith("/onboarding");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    // Suppress header on non-public routes
    if (isAppRoute || isAuthRoute || isOnboardingRoute) return null;

    return (
        <header
            role="banner"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "glass-strong shadow-md"
                : "bg-transparent"
                }`}
            style={{ height: "var(--nav-height)" }}
        >
            <nav
                className="container flex items-center justify-between h-full"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2 font-bold text-lg tracking-tight no-underline"
                    style={{ color: "hsl(var(--text-primary))" }}
                    aria-label="BrandMind home"
                >
                    <span
                        className="flex items-center justify-center rounded-lg"
                        style={{
                            width: 32,
                            height: 32,
                            background: "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                        }}
                    >
                        <Sparkles size={18} color="white" />
                    </span>
                    <span>
                        Brand<span className="text-gradient">Mind</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
                    {mainNav.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="px-3 py-2 text-sm font-medium rounded-md no-underline transition-colors"
                                style={{
                                    color: pathname === item.href
                                        ? "hsl(var(--brand-primary))"
                                        : "hsl(var(--text-secondary))",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = "hsl(var(--text-primary))";
                                    e.currentTarget.style.background = "hsl(var(--bg-tertiary))";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = pathname === item.href
                                        ? "hsl(var(--brand-primary))"
                                        : "hsl(var(--text-secondary))";
                                    e.currentTarget.style.background = "transparent";
                                }}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* CTA Buttons — auth-aware */}
                <div className="hidden md:flex items-center gap-3" suppressHydrationWarning>
                    {!isLoading && isAuthenticated ? (
                        <>
                            <Link
                                href="/app"
                                className="btn-primary text-sm"
                                style={{ padding: "0.5rem 1.25rem" }}
                            >
                                Go to Dashboard
                                <ArrowRight size={14} />
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/auth/login"
                                className="btn-secondary text-sm"
                                style={{ padding: "0.5rem 1rem" }}
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/auth/register"
                                className="btn-primary text-sm"
                                style={{ padding: "0.5rem 1.25rem" }}
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden flex items-center justify-center rounded-md p-2"
                    style={{
                        background: "transparent",
                        border: "1px solid hsl(var(--border-default))",
                        color: "hsl(var(--text-primary))",
                    }}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div
                    className="md:hidden glass-strong animate-fade-in"
                    style={{
                        borderTop: "1px solid hsl(var(--border-default))",
                        padding: "1rem",
                    }}
                >
                    <ul className="flex flex-col gap-1 list-none m-0 p-0">
                        {mainNav.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="block px-4 py-3 text-sm font-medium rounded-md no-underline"
                                    style={{
                                        color: pathname === item.href
                                            ? "hsl(var(--brand-primary))"
                                            : "hsl(var(--text-secondary))",
                                    }}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li
                            className="pt-3 mt-2 flex flex-col gap-2"
                            style={{ borderTop: "1px solid hsl(var(--border-default))" }}
                        >
                            {!isLoading && isAuthenticated ? (
                                <Link
                                    href="/app"
                                    className="btn-primary text-sm text-center"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/auth/login"
                                        className="btn-secondary text-sm text-center"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/auth/register"
                                        className="btn-primary text-sm text-center"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
}
