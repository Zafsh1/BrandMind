// app/auth/register/page.tsx — Registration page
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Sparkles,
    ArrowRight,
    Eye,
    EyeOff,
    Loader2,
    CheckCircle2,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const PASSWORD_MIN_LENGTH = 8;

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
    let score = 0;
    if (pw.length >= PASSWORD_MIN_LENGTH) score++;
    if (pw.length >= 12) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    if (score <= 1) return { score, label: "Weak", color: "var(--error)" };
    if (score <= 3) return { score, label: "Moderate", color: "var(--warning)" };
    return { score, label: "Strong", color: "var(--success)" };
}

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const strength = getPasswordStrength(password);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        if (password.length < PASSWORD_MIN_LENGTH) {
            setError(`Password must be at least ${PASSWORD_MIN_LENGTH} characters`);
            return;
        }
        if (!agreed) {
            setError("Please agree to the Terms and Privacy Policy");
            return;
        }

        setIsLoading(true);
        const result = await register(email, password, fullName);

        if (!result.success) {
            setError(result.error ?? "Registration failed");
            setIsLoading(false);
            return;
        }

        // After registration → onboarding wizard
        router.push("/onboarding");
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
                        Create your account
                    </h1>
                    <p className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                        Free forever on the Starter plan · No credit card required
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

                        {/* Full Name */}
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="register-name"
                                className="text-sm font-medium"
                                style={{ color: "hsl(var(--text-primary))" }}
                            >
                                Full name
                            </label>
                            <input
                                id="register-name"
                                type="text"
                                required
                                autoComplete="name"
                                placeholder="Jane Smith"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="input-field"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="register-email"
                                className="text-sm font-medium"
                                style={{ color: "hsl(var(--text-primary))" }}
                            >
                                Work email
                            </label>
                            <input
                                id="register-email"
                                type="email"
                                required
                                autoComplete="email"
                                placeholder="jane@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="register-password"
                                className="text-sm font-medium"
                                style={{ color: "hsl(var(--text-primary))" }}
                            >
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="register-password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    autoComplete="new-password"
                                    placeholder="8+ characters"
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
                            {/* Password Strength */}
                            {password.length > 0 && (
                                <div className="flex items-center gap-2 mt-1 animate-fade-in">
                                    <div
                                        className="flex-1 rounded-full overflow-hidden"
                                        style={{ height: 4, background: "hsl(var(--border-default))" }}
                                    >
                                        <div
                                            className="h-full rounded-full"
                                            style={{
                                                width: `${(strength.score / 5) * 100}%`,
                                                background: `hsl(${strength.color})`,
                                                transition: "width var(--transition-base), background var(--transition-base)",
                                            }}
                                        />
                                    </div>
                                    <span className="text-xs font-medium" style={{ color: `hsl(${strength.color})` }}>
                                        {strength.label}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Terms */}
                        <label
                            className="flex items-start gap-2.5 text-sm cursor-pointer"
                            style={{ color: "hsl(var(--text-secondary))" }}
                        >
                            <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                                className="mt-0.5"
                                style={{
                                    accentColor: "hsl(var(--brand-primary))",
                                    width: 16,
                                    height: 16,
                                }}
                            />
                            <span>
                                I agree to the{" "}
                                <Link
                                    href="/legal/terms"
                                    className="no-underline font-medium"
                                    style={{ color: "hsl(var(--brand-primary))" }}
                                >
                                    Terms of Service
                                </Link>{" "}
                                and{" "}
                                <Link
                                    href="/legal/privacy"
                                    className="no-underline font-medium"
                                    style={{ color: "hsl(var(--brand-primary))" }}
                                >
                                    Privacy Policy
                                </Link>
                            </span>
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn-primary mt-1"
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
                                    Create Account
                                    <ArrowRight size={16} />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Value props */}
                    <div
                        className="flex flex-col gap-2 mt-5 pt-5"
                        style={{ borderTop: "1px solid hsl(var(--border-default))" }}
                    >
                        {[
                            "Free brand diagnostic included",
                            "No credit card required",
                            "Upgrade or cancel anytime",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-2 text-xs"
                                style={{ color: "hsl(var(--text-tertiary))" }}
                            >
                                <CheckCircle2 size={14} style={{ color: "hsl(var(--success))", flexShrink: 0 }} />
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Login link */}
                <p className="text-center mt-6 text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                    Already have an account?{" "}
                    <Link
                        href="/auth/login"
                        className="font-semibold no-underline"
                        style={{ color: "hsl(var(--brand-primary))" }}
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
