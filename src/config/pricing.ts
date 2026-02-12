// config/pricing.ts — Psychological pricing configuration (Good/Better/Best + Anchor)

export interface PricingFeature {
    text: string;
    included: boolean;
}

export interface PricingTierConfig {
    id: string;
    name: string;
    tagline: string;
    price: number;
    priceLabel: string;
    period: string;
    features: PricingFeature[];
    cta: string;
    highlighted: boolean;
    badge?: string;
    /** Psychological role: anchor = sets high reference, value = best deal, starter = foot-in-door */
    psychRole: "starter" | "value" | "anchor";
}

export const pricingTiers: PricingTierConfig[] = [
    {
        id: "starter",
        name: "Starter",
        tagline: "For solo founders validating brand-market fit",
        price: 0,
        priceLabel: "Free",
        period: "forever",
        cta: "Start Free",
        highlighted: false,
        psychRole: "starter",
        features: [
            { text: "1 brand", included: true },
            { text: "Brand Diagnostic (basic)", included: true },
            { text: "Color palette suggestions", included: true },
            { text: "3 messaging templates", included: true },
            { text: "1 experiment / month", included: true },
            { text: "Community support", included: true },
            { text: "Pricing Psychology Engine", included: false },
            { text: "Custom design tokens export", included: false },
            { text: "Advanced KPI dashboard", included: false },
            { text: "Team collaboration", included: false },
        ],
    },
    {
        id: "growth",
        name: "Growth",
        tagline: "For teams scaling conversion & revenue",
        price: 79,
        priceLabel: "$79",
        period: "/mo",
        cta: "Start 14-Day Trial",
        highlighted: true,
        badge: "Most Popular",
        psychRole: "value",
        features: [
            { text: "5 brands", included: true },
            { text: "Brand Diagnostic (full)", included: true },
            { text: "Color & Shape Lab", included: true },
            { text: "Unlimited messaging templates", included: true },
            { text: "Unlimited experiments", included: true },
            { text: "Priority support", included: true },
            { text: "Pricing Psychology Engine", included: true },
            { text: "Custom design tokens export", included: true },
            { text: "Advanced KPI dashboard", included: true },
            { text: "Up to 5 team members", included: true },
        ],
    },
    {
        id: "enterprise",
        name: "Enterprise",
        tagline: "For organizations optimizing entire brand portfolios",
        price: 499,
        priceLabel: "$499",
        period: "/mo",
        cta: "Contact Sales",
        highlighted: false,
        psychRole: "anchor",
        features: [
            { text: "Unlimited brands", included: true },
            { text: "Brand Diagnostic (full + custom)", included: true },
            { text: "Color & Shape Lab + API", included: true },
            { text: "Unlimited messaging + personas", included: true },
            { text: "Unlimited experiments + SRM alerts", included: true },
            { text: "Dedicated success manager", included: true },
            { text: "Pricing Psychology Engine + simulations", included: true },
            { text: "White-label design tokens", included: true },
            { text: "Executive KPI dashboard + export", included: true },
            { text: "Unlimited team members + SSO", included: true },
        ],
    },
];
