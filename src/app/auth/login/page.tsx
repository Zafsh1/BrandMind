// app/auth/login/page.tsx — Sign-in page
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        const result = await login(email, password);

        if (!result.success) {
            setError(result.error ?? "Login failed");
            setIsLoading(false);
            return;
        }

        // Redirect based on onboarding status
        router.push("/app");
    }

    return (
        <div
            className="min-h-screen flex items-center justify-center relative"
            style={{ background: "hsl(var(--bg-secondary))" }}
        >
            <div className="bg-mesh" />

            <div
                className="relative z-10 w-full animate-scale-in"
                style={{ maxWidth: 440, padding: "1.5rem" }}
            >
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 font-bold text-xl no-underline mb-4"
                        style={{ color: "hsl(var(--text-primary))" }}
                    >
                        <span
                            className="flex items-center justify-center rounded-lg"
                            style={{
                                width: 36,
                                height: 36,
                                background:
                                    "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                            }}
                        >
                            <Sparkles size={20} color="white" />
                        </span>
                        Brand<span className="text-gradient">Mind</span>
                    </Link>
                    <h1
                        style={{
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                            marginBottom: "0.5rem",
                        }}
                    >
                        Welcome back
                    </h1>
                    <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                        Sign in to your BrandMind account
                    </p>
                </div>

                {/* Card */}
                <div
                    className="card"
                    style={{
                        padding: "2rem",
                        boxShadow: "var(--shadow-xl)",
                    }}
                >
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Error */}
                        {error && (
                            <div
                                className="text-sm px-4 py-3 rounded-lg animate-fade-in"
                                style={{
                                    background: "hsl(var(--error) / 0.08)",
                                    color: "hsl(var(--error))",
                                    border: "1px solid hsl(var(--error) / 0.2)",
                                }}
                            >
                                {error}
                            </div>
                        )}

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="login-email"
                                className="text-sm font-medium"
                                style={{ color: "hsl(var(--text-primary))" }}
                            >
                                Email
                            </label>
                            <input
                                id="login-email"
                                type="email"
                                required
                                autoComplete="email"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <label
                                    htmlFor="login-password"
                                    className="text-sm font-medium"
                                    style={{ color: "hsl(var(--text-primary))" }}
                                >
                                    Password
                                </label>
                                <Link
                                    href="/auth/forgot-password"
                                    className="text-xs no-underline"
                                    style={{ color: "hsl(var(--brand-primary))" }}
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field"
                                    style={{ paddingRight: "2.75rem" }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                    style={{
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        color: "hsl(var(--text-tertiary))",
                                        padding: 0,
                                    }}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn-primary mt-2"
                            disabled={isLoading}
                            style={{
                                width: "100%",
                                justifyContent: "center",
                                padding: "0.875rem",
                                opacity: isLoading ? 0.7 : 1,
                            }}
                        >
                            {isLoading ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <>
                                    Sign In
                                    <ArrowRight size={16} />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div
                        className="flex items-center gap-3 my-5"
                        style={{ color: "hsl(var(--text-tertiary))" }}
                    >
                        <div
                            className="flex-1"
                            style={{ height: 1, background: "hsl(var(--border-default))" }}
                        />
                        <span className="text-xs">or</span>
                        <div
                            className="flex-1"
                            style={{ height: 1, background: "hsl(var(--border-default))" }}
                        />
                    </div>

                    {/* Google stub */}
                    <button
                        type="button"
                        className="btn-secondary"
                        style={{
                            width: "100%",
                            justifyContent: "center",
                            gap: "0.5rem",
                        }}
                        onClick={() => alert("Google OAuth would be integrated here")}
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path
                                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
                                fill="#4285F4"
                            />
                            <path
                                d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
                                fill="#34A853"
                            />
                            <path
                                d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z"
                                fill="#FBBC05"
                            />
                            <path
                                d="M9 3.58c1.321 0 2.507.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.166 6.656 3.58 9 3.58z"
                                fill="#EA4335"
                            />
                        </svg>
                        Continue with Google
                    </button>
                </div>

                {/* Register link */}
                <p className="text-center mt-6 text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/auth/register"
                        className="font-semibold no-underline"
                        style={{ color: "hsl(var(--brand-primary))" }}
                    >
                        Get started free
                    </Link>
                </p>
            </div>
        </div>
    );
}
