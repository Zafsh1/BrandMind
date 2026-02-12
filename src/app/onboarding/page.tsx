// app/onboarding/page.tsx — 3-step onboarding wizard
"use client";

import { useState, useCallback, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Sparkles,
    ArrowRight,
    ArrowLeft,
    Building2,
    BarChart3,
    ImageIcon,
    Globe,
    Upload,
    Check,
    Loader2,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { industryOptions, kpiOptions } from "@/config/industries";
import type { Industry, PrimaryKPI } from "@/types";

// ── Wizard State ────────────────────────────────────────────────────
interface WizardData {
    // Step 1
    organizationName: string;
    brandName: string;
    // Step 2
    industry: Industry | "";
    primaryKPI: PrimaryKPI | "";
    // Step 3
    logoFile: File | null;
    logoPreview: string;
    websiteUrl: string;
}

const INITIAL_DATA: WizardData = {
    organizationName: "",
    brandName: "",
    industry: "",
    primaryKPI: "",
    logoFile: null,
    logoPreview: "",
    websiteUrl: "",
};

const STEPS = [
    { number: 1, label: "Organization", icon: Building2 },
    { number: 2, label: "Industry & KPI", icon: BarChart3 },
    { number: 3, label: "Brand Assets", icon: ImageIcon },
] as const;

export default function OnboardingPage() {
    const router = useRouter();
    const { user, isLoading: authLoading, isAuthenticated, updateUser } = useAuth();
    const [step, setStep] = useState(1);
    const [data, setData] = useState<WizardData>(INITIAL_DATA);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Redirect if not authenticated
    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            router.push("/auth/login");
        }
    }, [authLoading, isAuthenticated, router]);

    // Redirect if onboarding already complete
    useEffect(() => {
        if (user?.onboardingComplete && user?.organizationId) {
            router.push("/app");
        }
    }, [user, router]);

    const updateData = useCallback(
        <K extends keyof WizardData>(key: K, value: WizardData[K]) => {
            setData((prev) => ({ ...prev, [key]: value }));
            setError("");
        },
        []
    );

    // ── Step Validation ─────────────────────────────────────────────
    function validateStep(): boolean {
        switch (step) {
            case 1:
                if (!data.organizationName.trim()) {
                    setError("Organization name is required");
                    return false;
                }
                if (!data.brandName.trim()) {
                    setError("Brand name is required");
                    return false;
                }
                return true;
            case 2:
                if (!data.industry) {
                    setError("Please select an industry");
                    return false;
                }
                if (!data.primaryKPI) {
                    setError("Please select a primary KPI");
                    return false;
                }
                return true;
            case 3:
                // Step 3 is optional — logo or URL
                return true;
            default:
                return true;
        }
    }

    function handleNext(e: FormEvent) {
        e.preventDefault();
        if (!validateStep()) return;

        if (step < 3) {
            setStep(step + 1);
            setError("");
        } else {
            handleComplete();
        }
    }

    function handleBack() {
        if (step > 1) {
            setStep(step - 1);
            setError("");
        }
    }

    // ── Logo Upload Handler ─────────────────────────────────────────
    function handleLogoChange(file: File | null) {
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setError("Please upload an image file (PNG, JPG, SVG)");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setError("File size must be under 5MB");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            setData((prev) => ({
                ...prev,
                logoFile: file,
                logoPreview: e.target?.result as string,
            }));
        };
        reader.readAsDataURL(file);
        setError("");
    }

    // ── Complete Onboarding ─────────────────────────────────────────
    async function handleComplete() {
        setIsSubmitting(true);

        // Simulate saving to backend
        await new Promise((r) => setTimeout(r, 1000));

        // Generate a mock brand ID
        const brandId =
            data.brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") +
            "-" +
            Date.now().toString(36);

        // Save onboarding state to the user
        const orgId = "org-" + Date.now().toString(36);

        // Store the brand/org data in localStorage for the app
        if (typeof window !== "undefined") {
            const brandData = {
                id: brandId,
                organizationId: orgId,
                name: data.brandName,
                industry: data.industry,
                primaryKPI: data.primaryKPI,
                assets: {
                    logoUrl: data.logoPreview || undefined,
                    websiteUrl: data.websiteUrl || undefined,
                },
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
            const orgData = {
                id: orgId,
                name: data.organizationName,
                slug: data.organizationName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                plan: "starter",
                brandIds: [brandId],
                createdAt: new Date().toISOString(),
            };
            localStorage.setItem("brandmind_current_brand", JSON.stringify(brandData));
            localStorage.setItem("brandmind_current_org", JSON.stringify(orgData));
        }

        // Mark onboarding complete
        updateUser({
            onboardingComplete: true,
            organizationId: orgId,
        });

        // Redirect to diagnostic
        router.push(`/app/brands/${brandId}/diagnostic`);
    }

    // ── Loading state ───────────────────────────────────────────────
    if (authLoading) {
        return (
            <div
                className="min-h-screen flex items-center justify-center"
                style={{ background: "hsl(var(--bg-secondary))" }}
            >
                <Loader2
                    size={32}
                    className="animate-spin"
                    style={{ color: "hsl(var(--brand-primary))" }}
                />
            </div>
        );
    }

    return (
        <div
            className="min-h-screen flex flex-col relative"
            style={{ background: "hsl(var(--bg-secondary))" }}
        >
            <div className="bg-mesh" />

            {/* ── Top Bar ──────────────────────────────────────────────── */}
            <div
                className="flex items-center justify-between px-6 py-4 relative z-10"
                style={{ borderBottom: "1px solid hsl(var(--border-default))" }}
            >
                <Link
                    href="/"
                    className="flex items-center gap-2 font-bold text-lg no-underline"
                    style={{ color: "hsl(var(--text-primary))" }}
                >
                    <span
                        className="flex items-center justify-center rounded-lg"
                        style={{
                            width: 32,
                            height: 32,
                            background:
                                "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                        }}
                    >
                        <Sparkles size={18} color="white" />
                    </span>
                    Brand<span className="text-gradient">Mind</span>
                </Link>
                <span className="text-sm" style={{ color: "hsl(var(--text-tertiary))" }}>
                    Step {step} of 3
                </span>
            </div>

            {/* ── Progress Bar ─────────────────────────────────────────── */}
            <div className="relative z-10" style={{ height: 3, background: "hsl(var(--border-default))" }}>
                <div
                    style={{
                        height: "100%",
                        width: `${(step / 3) * 100}%`,
                        background: "linear-gradient(90deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))",
                        transition: "width var(--transition-slow)",
                        borderRadius: "0 var(--radius-full) var(--radius-full) 0",
                    }}
                />
            </div>

            {/* ── Step Indicators ──────────────────────────────────────── */}
            <div className="container relative z-10 pt-8">
                <div
                    className="flex items-center justify-center gap-8 mb-8"
                    role="progressbar"
                    aria-valuenow={step}
                    aria-valuemin={1}
                    aria-valuemax={3}
                >
                    {STEPS.map((s) => (
                        <div key={s.number} className="flex items-center gap-2.5">
                            <div
                                className="flex items-center justify-center rounded-full"
                                style={{
                                    width: 36,
                                    height: 36,
                                    background:
                                        step >= s.number
                                            ? "linear-gradient(135deg, hsl(var(--brand-primary)), hsl(var(--brand-secondary)))"
                                            : "hsl(var(--bg-tertiary))",
                                    color:
                                        step >= s.number
                                            ? "white"
                                            : "hsl(var(--text-tertiary))",
                                    transition: "all var(--transition-base)",
                                    fontWeight: 700,
                                    fontSize: "0.8rem",
                                }}
                            >
                                {step > s.number ? (
                                    <Check size={18} />
                                ) : (
                                    <s.icon size={16} />
                                )}
                            </div>
                            <span
                                className="text-sm font-medium hidden sm:block"
                                style={{
                                    color:
                                        step >= s.number
                                            ? "hsl(var(--text-primary))"
                                            : "hsl(var(--text-tertiary))",
                                    transition: "color var(--transition-base)",
                                }}
                            >
                                {s.label}
                            </span>
                            {s.number < 3 && (
                                <div
                                    className="hidden sm:block"
                                    style={{
                                        width: 40,
                                        height: 2,
                                        background:
                                            step > s.number
                                                ? "hsl(var(--brand-primary))"
                                                : "hsl(var(--border-default))",
                                        transition: "background var(--transition-base)",
                                    }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Form Content ─────────────────────────────────────────── */}
            <div className="flex-1 flex items-start justify-center relative z-10 pb-8">
                <div style={{ width: "100%", maxWidth: 560, padding: "0 1.5rem" }}>
                    <div
                        className="card animate-fade-in-up"
                        key={step}
                        style={{ padding: "2.5rem 2rem", boxShadow: "var(--shadow-xl)" }}
                    >
                        <form onSubmit={handleNext} className="flex flex-col gap-5">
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

                            {/* ────── STEP 1: Organization & Brand ────── */}
                            {step === 1 && (
                                <>
                                    <div className="text-center mb-2">
                                        <h2
                                            style={{
                                                fontSize: "1.35rem",
                                                fontWeight: 700,
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Name your organization & brand
                                        </h2>
                                        <p
                                            className="text-sm"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            Your organization can hold multiple brands. Start with the
                                            brand you want to diagnose first.
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            htmlFor="org-name"
                                            className="text-sm font-medium"
                                            style={{ color: "hsl(var(--text-primary))" }}
                                        >
                                            Organization name
                                        </label>
                                        <input
                                            id="org-name"
                                            type="text"
                                            required
                                            placeholder="Acme Inc."
                                            value={data.organizationName}
                                            onChange={(e) =>
                                                updateData("organizationName", e.target.value)
                                            }
                                            className="input-field"
                                            autoFocus
                                        />
                                        <span
                                            className="text-xs"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            Your company or team name
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            htmlFor="brand-name"
                                            className="text-sm font-medium"
                                            style={{ color: "hsl(var(--text-primary))" }}
                                        >
                                            Brand name
                                        </label>
                                        <input
                                            id="brand-name"
                                            type="text"
                                            required
                                            placeholder="Acme Cloud"
                                            value={data.brandName}
                                            onChange={(e) => updateData("brandName", e.target.value)}
                                            className="input-field"
                                        />
                                        <span
                                            className="text-xs"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            The brand you want to diagnose and optimize
                                        </span>
                                    </div>
                                </>
                            )}

                            {/* ────── STEP 2: Industry & KPI ────── */}
                            {step === 2 && (
                                <>
                                    <div className="text-center mb-2">
                                        <h2
                                            style={{
                                                fontSize: "1.35rem",
                                                fontWeight: 700,
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Tell us about{" "}
                                            <span className="text-gradient">{data.brandName}</span>
                                        </h2>
                                        <p
                                            className="text-sm"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            We&apos;ll tailor psychology benchmarks to your industry and
                                            focus your dashboard on the KPI that matters most.
                                        </p>
                                    </div>

                                    {/* Industry Grid */}
                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            className="text-sm font-medium"
                                            style={{ color: "hsl(var(--text-primary))" }}
                                        >
                                            Industry
                                        </label>
                                        <div
                                            className="grid gap-2"
                                            style={{
                                                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                                            }}
                                        >
                                            {industryOptions.map((opt) => (
                                                <button
                                                    key={opt.value}
                                                    type="button"
                                                    onClick={() => updateData("industry", opt.value)}
                                                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-sm"
                                                    style={{
                                                        background:
                                                            data.industry === opt.value
                                                                ? "hsl(var(--brand-primary) / 0.08)"
                                                                : "hsl(var(--bg-secondary))",
                                                        border: `1.5px solid ${data.industry === opt.value
                                                                ? "hsl(var(--brand-primary))"
                                                                : "hsl(var(--border-default))"
                                                            }`,
                                                        color:
                                                            data.industry === opt.value
                                                                ? "hsl(var(--brand-primary))"
                                                                : "hsl(var(--text-secondary))",
                                                        cursor: "pointer",
                                                        transition: "all var(--transition-fast)",
                                                        fontWeight: data.industry === opt.value ? 600 : 400,
                                                    }}
                                                >
                                                    <span style={{ fontSize: "1.1rem" }}>{opt.icon}</span>
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* KPI Selection */}
                                    <div className="flex flex-col gap-1.5 mt-2">
                                        <label
                                            className="text-sm font-medium"
                                            style={{ color: "hsl(var(--text-primary))" }}
                                        >
                                            Primary KPI to optimize
                                        </label>
                                        <div className="flex flex-col gap-2">
                                            {kpiOptions.map((kpi) => (
                                                <button
                                                    key={kpi.value}
                                                    type="button"
                                                    onClick={() => updateData("primaryKPI", kpi.value)}
                                                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-left"
                                                    style={{
                                                        background:
                                                            data.primaryKPI === kpi.value
                                                                ? "hsl(var(--brand-primary) / 0.08)"
                                                                : "hsl(var(--bg-secondary))",
                                                        border: `1.5px solid ${data.primaryKPI === kpi.value
                                                                ? "hsl(var(--brand-primary))"
                                                                : "hsl(var(--border-default))"
                                                            }`,
                                                        cursor: "pointer",
                                                        transition: "all var(--transition-fast)",
                                                    }}
                                                >
                                                    <div
                                                        className="flex items-center justify-center rounded-full"
                                                        style={{
                                                            width: 20,
                                                            height: 20,
                                                            border: `2px solid ${data.primaryKPI === kpi.value
                                                                    ? "hsl(var(--brand-primary))"
                                                                    : "hsl(var(--border-hover))"
                                                                }`,
                                                            background:
                                                                data.primaryKPI === kpi.value
                                                                    ? "hsl(var(--brand-primary))"
                                                                    : "transparent",
                                                            transition: "all var(--transition-fast)",
                                                            flexShrink: 0,
                                                        }}
                                                    >
                                                        {data.primaryKPI === kpi.value && (
                                                            <Check size={12} color="white" />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div
                                                            className="text-sm font-medium"
                                                            style={{
                                                                color:
                                                                    data.primaryKPI === kpi.value
                                                                        ? "hsl(var(--brand-primary))"
                                                                        : "hsl(var(--text-primary))",
                                                            }}
                                                        >
                                                            {kpi.label}
                                                        </div>
                                                        <div
                                                            className="text-xs"
                                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                                        >
                                                            {kpi.description}
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* ────── STEP 3: Logo & Website ────── */}
                            {step === 3 && (
                                <>
                                    <div className="text-center mb-2">
                                        <h2
                                            style={{
                                                fontSize: "1.35rem",
                                                fontWeight: 700,
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Add brand assets{" "}
                                            <span
                                                className="text-xs font-normal px-2 py-0.5 rounded-full"
                                                style={{
                                                    background: "hsl(var(--bg-tertiary))",
                                                    color: "hsl(var(--text-tertiary))",
                                                    verticalAlign: "middle",
                                                }}
                                            >
                                                Optional
                                            </span>
                                        </h2>
                                        <p
                                            className="text-sm"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            Upload a logo or paste your website URL so BrandMind can
                                            extract your current visual identity for the diagnostic.
                                        </p>
                                    </div>

                                    {/* Logo Upload */}
                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            className="text-sm font-medium"
                                            style={{ color: "hsl(var(--text-primary))" }}
                                        >
                                            Logo
                                        </label>
                                        <div
                                            className="flex flex-col items-center justify-center gap-3 rounded-xl cursor-pointer"
                                            style={{
                                                border: "2px dashed hsl(var(--border-default))",
                                                padding: "2rem",
                                                background: "hsl(var(--bg-secondary))",
                                                transition: "all var(--transition-fast)",
                                            }}
                                            onDragOver={(e) => {
                                                e.preventDefault();
                                                e.currentTarget.style.borderColor = "hsl(var(--brand-primary))";
                                            }}
                                            onDragLeave={(e) => {
                                                e.currentTarget.style.borderColor = "hsl(var(--border-default))";
                                            }}
                                            onDrop={(e) => {
                                                e.preventDefault();
                                                e.currentTarget.style.borderColor = "hsl(var(--border-default))";
                                                handleLogoChange(e.dataTransfer.files[0] ?? null);
                                            }}
                                            onClick={() => {
                                                const input = document.getElementById("logo-upload") as HTMLInputElement;
                                                input?.click();
                                            }}
                                        >
                                            {data.logoPreview ? (
                                                <div className="flex flex-col items-center gap-2">
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img
                                                        src={data.logoPreview}
                                                        alt="Logo preview"
                                                        style={{
                                                            maxWidth: 120,
                                                            maxHeight: 80,
                                                            objectFit: "contain",
                                                            borderRadius: "var(--radius-sm)",
                                                        }}
                                                    />
                                                    <span
                                                        className="text-xs"
                                                        style={{ color: "hsl(var(--success))" }}
                                                    >
                                                        Logo uploaded ✓
                                                    </span>
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload
                                                        size={28}
                                                        style={{ color: "hsl(var(--text-tertiary))" }}
                                                    />
                                                    <div className="text-center">
                                                        <span
                                                            className="text-sm font-medium"
                                                            style={{ color: "hsl(var(--brand-primary))" }}
                                                        >
                                                            Upload logo
                                                        </span>
                                                        <span
                                                            className="text-sm"
                                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                                        >
                                                            {" "}
                                                            or drag and drop
                                                        </span>
                                                    </div>
                                                    <span
                                                        className="text-xs"
                                                        style={{ color: "hsl(var(--text-tertiary))" }}
                                                    >
                                                        PNG, JPG, or SVG up to 5MB
                                                    </span>
                                                </>
                                            )}
                                            <input
                                                id="logo-upload"
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                style={{ display: "none" }}
                                                onChange={(e) =>
                                                    handleLogoChange(e.target.files?.[0] ?? null)
                                                }
                                            />
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div
                                        className="flex items-center gap-3"
                                        style={{ color: "hsl(var(--text-tertiary))" }}
                                    >
                                        <div
                                            className="flex-1"
                                            style={{
                                                height: 1,
                                                background: "hsl(var(--border-default))",
                                            }}
                                        />
                                        <span className="text-xs">or</span>
                                        <div
                                            className="flex-1"
                                            style={{
                                                height: 1,
                                                background: "hsl(var(--border-default))",
                                            }}
                                        />
                                    </div>

                                    {/* Website URL */}
                                    <div className="flex flex-col gap-1.5">
                                        <label
                                            htmlFor="website-url"
                                            className="text-sm font-medium"
                                            style={{ color: "hsl(var(--text-primary))" }}
                                        >
                                            Website URL
                                        </label>
                                        <div className="relative">
                                            <Globe
                                                size={18}
                                                className="absolute left-3 top-1/2 -translate-y-1/2"
                                                style={{ color: "hsl(var(--text-tertiary))" }}
                                            />
                                            <input
                                                id="website-url"
                                                type="url"
                                                placeholder="https://yourcompany.com"
                                                value={data.websiteUrl}
                                                onChange={(e) =>
                                                    updateData("websiteUrl", e.target.value)
                                                }
                                                className="input-field"
                                                style={{ paddingLeft: "2.5rem" }}
                                            />
                                        </div>
                                        <span
                                            className="text-xs"
                                            style={{ color: "hsl(var(--text-tertiary))" }}
                                        >
                                            We&apos;ll extract colors, fonts, and messaging from your
                                            current site
                                        </span>
                                    </div>
                                </>
                            )}

                            {/* ── Navigation Buttons ───────────────────────────── */}
                            <div
                                className="flex items-center gap-3 mt-4"
                                style={{
                                    justifyContent: step === 1 ? "flex-end" : "space-between",
                                }}
                            >
                                {step > 1 && (
                                    <button
                                        type="button"
                                        onClick={handleBack}
                                        className="btn-secondary"
                                        style={{ gap: "0.375rem" }}
                                    >
                                        <ArrowLeft size={16} />
                                        Back
                                    </button>
                                )}
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    disabled={isSubmitting}
                                    style={{
                                        opacity: isSubmitting ? 0.7 : 1,
                                        gap: "0.375rem",
                                    }}
                                >
                                    {isSubmitting ? (
                                        <Loader2 size={18} className="animate-spin" />
                                    ) : step === 3 ? (
                                        <>
                                            Launch Diagnostic
                                            <Sparkles size={16} />
                                        </>
                                    ) : (
                                        <>
                                            Continue
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Skip link (step 3 only) */}
                    {step === 3 && !isSubmitting && (
                        <div className="text-center mt-4">
                            <button
                                type="button"
                                onClick={handleComplete}
                                className="text-sm no-underline font-medium"
                                style={{
                                    color: "hsl(var(--text-tertiary))",
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                }}
                            >
                                Skip for now →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
