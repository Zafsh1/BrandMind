// config/industries.ts — Industry + KPI options for onboarding

import type { Industry, PrimaryKPI } from "@/types";

export interface IndustryOption {
    value: Industry;
    label: string;
    description: string;
    icon: string; // emoji for simplicity, replace with lucide icons if desired
}

export const industryOptions: IndustryOption[] = [
    { value: "saas", label: "SaaS / Software", description: "B2B or B2C software products", icon: "💻" },
    { value: "ecommerce", label: "E-commerce", description: "DTC or marketplace retail", icon: "🛍️" },
    { value: "fintech", label: "FinTech", description: "Financial services & payments", icon: "🏦" },
    { value: "healthtech", label: "HealthTech", description: "Digital health & wellness", icon: "🏥" },
    { value: "edtech", label: "EdTech", description: "Education & learning platforms", icon: "📚" },
    { value: "marketplace", label: "Marketplace", description: "Two-sided platforms", icon: "🔄" },
    { value: "agency", label: "Agency / Consultancy", description: "Brand, design, or marketing agencies", icon: "🎯" },
    { value: "media", label: "Media & Content", description: "Publishing, streaming, content", icon: "📰" },
    { value: "consumer_apps", label: "Consumer Apps", description: "Mobile-first consumer products", icon: "📱" },
    { value: "other", label: "Other", description: "Something else entirely", icon: "✨" },
];

export interface KPIOption {
    value: PrimaryKPI;
    label: string;
    description: string;
}

export const kpiOptions: KPIOption[] = [
    { value: "conversion_rate", label: "Conversion Rate", description: "Visitor-to-signup or checkout conversion" },
    { value: "arpa", label: "ARPA", description: "Average revenue per account" },
    { value: "churn", label: "Churn Rate", description: "Monthly or annual customer churn" },
    { value: "nrr", label: "Net Revenue Retention", description: "Expansion minus contraction revenue" },
    { value: "signup_rate", label: "Signup Rate", description: "Landing page to activation rate" },
    { value: "ltv", label: "Customer LTV", description: "Lifetime value per customer" },
    { value: "cac_ratio", label: "LTV:CAC Ratio", description: "Return on acquisition spend" },
];
