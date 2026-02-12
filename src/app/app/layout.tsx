// app/app/layout.tsx — Authenticated app layout with app navigation
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Sparkles,
    LayoutDashboard,
    Palette,
    MessageSquare,
    FlaskConical,
    BarChart3,
    Settings,
    LogOut,
    ChevronDown,
    Bell,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const appNav = [
    { label: "Dashboard", href: "/app", icon: LayoutDashboard },
    { label: "Color Lab", href: "/app/visual-lab", icon: Palette },
    { label: "Messaging", href: "/app/messaging", icon: MessageSquare },
    { label: "Experiments", href: "/app/experiments", icon: FlaskConical },
    { label: "KPI Dashboard", href: "/app/kpis", icon: BarChart3 },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const { user, isLoading, isAuthenticated, logout } = useAuth();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push("/auth/login");
        }
    }, [isLoading, isAuthenticated, router]);

    useEffect(() => {
        if (user && !user.onboardingComplete) {
            router.push("/onboarding");
        }
    }, [user, router]);

    if (isLoading || !isAuthenticated) {
        return (
            <div
                className="min-h-screen flex items-center justify-center"
                style={{ background: "hsl(var(--bg-primary))" }}
            >
                <div className="animate-pulse flex items-center gap-2">
                    <Sparkles
                        size={24}
                        style={{ color: "hsl(var(--brand-primary))" }}
                    />
                    <span
                        className="font-semibold"
                        style={{ color: "hsl(var(--text-tertiary))" }}
                    >
                        Loading...
                    </span>
                </div>
            </div>
        );
    }

    function handleLogout() {
        logout();
        router.push("/");
    }

    return (
        <div className="flex min-h-screen" style={{ background: "hsl(var(--bg-primary))" }}>
            {/* ── Sidebar ───────────────────────────────────────────────── */}
            <aside
                className="hidden lg:flex flex-col glass-strong"
                style={{
                    width: 260,
                    borderRight: "1px solid hsl(var(--border-default))",
                    position: "fixed",
                    top: 0,
                    bottom: 0,
                    left: 0,
                    zIndex: 40,
                }}
            >
                {/* Logo */}
                <div
                    className="flex items-center gap-2 px-5 font-bold text-lg"
                    style={{
                        height: "var(--nav-height)",
                        borderBottom: "1px solid hsl(var(--border-default))",
                        color: "hsl(var(--text-primary))",
                    }}
                >
                    <span
                        className="flex items-center justify-center rounded-lg"
                        style={{
                            width: 30,
                            height: 30,
                            background:
                                "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                        }}
                    >
                        <Sparkles size={16} color="white" />
                    </span>
                    Brand<span className="text-gradient">Mind</span>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4" aria-label="Application navigation">
                    <ul className="flex flex-col gap-1 list-none m-0 p-0">
                        {appNav.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg no-underline transition-colors"
                                    style={{ color: "hsl(var(--text-secondary))" }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = "hsl(var(--text-primary))";
                                        e.currentTarget.style.background = "hsl(var(--bg-tertiary))";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = "hsl(var(--text-secondary))";
                                        e.currentTarget.style.background = "transparent";
                                    }}
                                >
                                    <item.icon size={18} />
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Bottom */}
                <div
                    className="px-3 py-3"
                    style={{ borderTop: "1px solid hsl(var(--border-default))" }}
                >
                    <Link
                        href="/app/settings"
                        className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg no-underline transition-colors"
                        style={{ color: "hsl(var(--text-tertiary))" }}
                    >
                        <Settings size={18} />
                        Settings
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg w-full transition-colors"
                        style={{
                            color: "hsl(var(--text-tertiary))",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            textAlign: "left",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = "hsl(var(--error))";
                            e.currentTarget.style.background = "hsl(var(--error) / 0.05)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = "hsl(var(--text-tertiary))";
                            e.currentTarget.style.background = "transparent";
                        }}
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* ── Main Content Area ─────────────────────────────────────── */}
            <div className="flex-1 flex flex-col" style={{ marginLeft: "260px" }}>
                {/* Top bar */}
                <header
                    className="flex items-center justify-between px-6 glass-strong"
                    style={{
                        height: "var(--nav-height)",
                        borderBottom: "1px solid hsl(var(--border-default))",
                        position: "sticky",
                        top: 0,
                        zIndex: 30,
                    }}
                >
                    <div />

                    <div className="flex items-center gap-4">
                        {/* Notifications */}
                        <button
                            className="flex items-center justify-center rounded-lg relative"
                            style={{
                                width: 36,
                                height: 36,
                                background: "hsl(var(--bg-tertiary))",
                                border: "1px solid hsl(var(--border-default))",
                                cursor: "pointer",
                                color: "hsl(var(--text-secondary))",
                            }}
                            aria-label="Notifications"
                        >
                            <Bell size={18} />
                            <div
                                className="absolute -top-0.5 -right-0.5 rounded-full"
                                style={{
                                    width: 8,
                                    height: 8,
                                    background: "hsl(var(--brand-accent))",
                                }}
                            />
                        </button>

                        {/* User avatar */}
                        <button
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5"
                            style={{
                                background: "transparent",
                                border: "1px solid hsl(var(--border-default))",
                                cursor: "pointer",
                                color: "hsl(var(--text-primary))",
                            }}
                        >
                            <div
                                className="flex items-center justify-center rounded-full text-xs font-bold"
                                style={{
                                    width: 28,
                                    height: 28,
                                    background:
                                        "linear-gradient(135deg, hsl(var(--brand-primary) / 0.15), hsl(var(--brand-secondary) / 0.15))",
                                    color: "hsl(var(--brand-primary))",
                                }}
                            >
                                {user?.fullName
                                    ?.split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()
                                    .slice(0, 2) ?? "?"}
                            </div>
                            <span className="text-sm font-medium hidden sm:block">
                                {user?.fullName?.split(" ")[0] ?? "User"}
                            </span>
                            <ChevronDown size={14} style={{ color: "hsl(var(--text-tertiary))" }} />
                        </button>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
