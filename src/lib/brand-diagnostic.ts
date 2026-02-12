// lib/brand-diagnostic.ts — Brand psychology diagnostic evaluation engine
// Pure TypeScript — no side effects, no React, no DOM
//
// TODO: LLM/RAG Integration Point — Enhance diagnostic scoring
// Future: Use an LLM to analyze the free-form text inputs (brandValues,
// targetAudience, toneOfVoice) against the selected industry and KPI.
// The LLM can provide a semantic density score and consistency check
// that heuristics cannot catch.


import type { Industry, PrimaryKPI } from "@/types";

// ═══════════════════════════════════════════════════════════════════════
//  Types
// ═══════════════════════════════════════════════════════════════════════

export type GapCategory = "visual" | "messaging" | "pricing" | "trust";

export type GapSeverity = "critical" | "high" | "medium" | "low";

export interface DiagnosticInput {
    // From onboarding
    brandName: string;
    industry: Industry | "";
    primaryKPI: PrimaryKPI | "";
    logoUrl?: string;
    websiteUrl?: string;

    // From diagnostic form
    brandValues: string;        // comma-separated or free text
    toneOfVoice: string;        // e.g. "Professional & approachable"
    targetAudience: string;     // main audience description
    competitors: string[];      // 2-3 competitor names
    hasTestimonials: boolean;
    hasPricingPage: boolean;
    hasSocialProof: boolean;
    hasCtaAboveFold: boolean;
    colorCount: number;         // how many brand colors are actively used
    messagingFramework: "pain_outcome_proof" | "feature_first" | "story_led" | "none";
    pricingTiers: number;       // e.g. 0, 1, 2, 3+
}

export interface DiagnosticGap {
    id: string;
    category: GapCategory;
    severity: GapSeverity;
    title: string;
    description: string;
    recommendation: string;
    impactEstimate: string;     // e.g. "+12-18% conversion lift"
    linkedModule: "visual-lab" | "messaging" | "pricing-lab" | "experiments";
}

export interface CategoryScore {
    category: GapCategory;
    label: string;
    score: number;              // 0-100
    maxScore: number;           // always 100
    insights: string[];
}

export interface DiagnosticResult {
    overallScore: number;       // 0-100
    scoreLabel: string;         // "Needs Work" | "Good Foundation" | "Strong" | "Exceptional"
    categoryScores: CategoryScore[];
    gaps: DiagnosticGap[];
    strengths: string[];
    generatedAt: string;
}

// ═══════════════════════════════════════════════════════════════════════
//  Label helpers
// ═══════════════════════════════════════════════════════════════════════

export const CATEGORY_LABELS: Record<GapCategory, string> = {
    visual: "Visual Identity",
    messaging: "Messaging",
    pricing: "Pricing Psychology",
    trust: "Social Proof & Trust",
};

export const CATEGORY_COLORS: Record<GapCategory, string> = {
    visual: "var(--brand-secondary)",
    messaging: "var(--brand-accent)",
    pricing: "var(--brand-primary)",
    trust: "var(--success)",
};

export const SEVERITY_COLORS: Record<GapSeverity, string> = {
    critical: "var(--error)",
    high: "var(--warning)",
    medium: "var(--info)",
    low: "var(--text-tertiary)",
};

const MODULE_FOR_CATEGORY: Record<GapCategory, DiagnosticGap["linkedModule"]> = {
    visual: "visual-lab",
    messaging: "messaging",
    pricing: "pricing-lab",
    trust: "experiments",
};

// ═══════════════════════════════════════════════════════════════════════
//  Industry benchmarks (simplified)
// ═══════════════════════════════════════════════════════════════════════

const INDUSTRY_BENCHMARKS: Record<string, { avgScore: number; topKPI: string }> = {
    saas: { avgScore: 58, topKPI: "conversion_rate" },
    ecommerce: { avgScore: 52, topKPI: "arpa" },
    fintech: { avgScore: 61, topKPI: "ltv" },
    healthtech: { avgScore: 48, topKPI: "signup_rate" },
    edtech: { avgScore: 45, topKPI: "conversion_rate" },
    marketplace: { avgScore: 50, topKPI: "nrr" },
    agency: { avgScore: 55, topKPI: "conversion_rate" },
    media: { avgScore: 47, topKPI: "churn" },
    consumer_apps: { avgScore: 44, topKPI: "signup_rate" },
    other: { avgScore: 50, topKPI: "conversion_rate" },
};

// ═══════════════════════════════════════════════════════════════════════
//  Evaluation Functions — each returns score 0-100 + insights
// ═══════════════════════════════════════════════════════════════════════

function evaluateVisualIdentity(input: DiagnosticInput): CategoryScore {
    let score = 0;
    const insights: string[] = [];

    // Logo presence (0-20)
    if (input.logoUrl) {
        score += 20;
        insights.push("Brand logo is present — strong identity anchor");
    } else {
        insights.push("No logo detected — visual identity lacks a core anchor");
    }

    // Website presence (0-15)
    if (input.websiteUrl) {
        score += 15;
        insights.push("Website URL provided for identity analysis");
    } else {
        insights.push("No website URL — unable to assess live visual execution");
    }

    // Color palette depth (0-25)
    if (input.colorCount >= 3) {
        score += 25;
        insights.push("Color palette follows the 60-30-10 rule (3+ colors)");
    } else if (input.colorCount === 2) {
        score += 15;
        insights.push("Only 2 brand colors — consider adding an accent for CTAs");
    } else if (input.colorCount === 1) {
        score += 8;
        insights.push("Single-color brand — limited emotional range in visual hierarchy");
    } else {
        insights.push("No defined brand colors — inconsistent visual identity likely");
    }

    // CTA above fold (0-20)
    if (input.hasCtaAboveFold) {
        score += 20;
        insights.push("CTA above the fold — good for conversion");
    } else {
        insights.push("No CTA above the fold — visitors may leave before seeing the action");
    }

    // Brand values defined (0-20) — values inform visual direction
    const valuesCount = input.brandValues
        .split(/[,;\n]+/)
        .filter((v) => v.trim().length > 0).length;
    if (valuesCount >= 3) {
        score += 20;
        insights.push(`${valuesCount} brand values defined — solid foundation for visual language`);
    } else if (valuesCount >= 1) {
        score += 10;
        insights.push("Few brand values — visual identity may lack intentional direction");
    } else {
        insights.push("No brand values defined — visual choices are likely arbitrary");
    }

    return { category: "visual", label: "Visual Identity", score: Math.min(score, 100), maxScore: 100, insights };
}

function evaluateMessaging(input: DiagnosticInput): CategoryScore {
    let score = 0;
    const insights: string[] = [];

    // Tone of voice defined (0-20)
    if (input.toneOfVoice.trim().length > 5) {
        score += 20;
        insights.push("Tone of voice is defined — messaging can be consistent across channels");
    } else {
        insights.push("Tone of voice not defined — messaging inconsistency is likely");
    }

    // Target audience defined (0-25)
    if (input.targetAudience.trim().length > 10) {
        score += 25;
        insights.push("Target audience is clearly described");
    } else if (input.targetAudience.trim().length > 0) {
        score += 10;
        insights.push("Target audience description is vague — refine for sharper messaging");
    } else {
        insights.push("No target audience defined — impossible to craft effective messaging");
    }

    // Messaging framework (0-30)
    switch (input.messagingFramework) {
        case "pain_outcome_proof":
            score += 30;
            insights.push("Using Pain → Outcome → Proof framework — strongest for conversion");
            break;
        case "story_led":
            score += 22;
            insights.push("Story-led messaging — good for brand affinity but test against POP framework");
            break;
        case "feature_first":
            score += 12;
            insights.push("Feature-first messaging — shift to outcome-first for 2-3× engagement lift");
            break;
        case "none":
            insights.push("No messaging framework — copy is likely inconsistent and untested");
            break;
    }

    // Competitor awareness (0-15)
    const validCompetitors = input.competitors.filter((c) => c.trim().length > 0);
    if (validCompetitors.length >= 2) {
        score += 15;
        insights.push(`${validCompetitors.length} competitors identified — enables differentiation analysis`);
    } else if (validCompetitors.length === 1) {
        score += 8;
        insights.push("Only 1 competitor identified — limited competitive positioning");
    } else {
        insights.push("No competitors listed — difficult to position brand uniquely");
    }

    // Brand values for messaging (0-10)
    const valuesCount = input.brandValues
        .split(/[,;\n]+/)
        .filter((v) => v.trim().length > 0).length;
    if (valuesCount >= 2) {
        score += 10;
        insights.push("Brand values available to anchor messaging pillars");
    }

    return { category: "messaging", label: "Messaging", score: Math.min(score, 100), maxScore: 100, insights };
}

function evaluatePricing(input: DiagnosticInput): CategoryScore {
    let score = 0;
    const insights: string[] = [];

    // Pricing page exists (0-25)
    if (input.hasPricingPage) {
        score += 25;
        insights.push("Pricing page exists — visitors can self-qualify");
    } else {
        insights.push("No pricing page — high-intent visitors can't assess fit, increasing bounce");
    }

    // Number of pricing tiers (0-35)
    if (input.pricingTiers >= 3) {
        score += 35;
        insights.push("3+ pricing tiers — Good/Better/Best anchoring enables decoy effects");
    } else if (input.pricingTiers === 2) {
        score += 20;
        insights.push("2 tiers — missing anchor/decoy. Add a third tier to lift ARPA 15-25%");
    } else if (input.pricingTiers === 1) {
        score += 10;
        insights.push("Single price point — no psychological anchoring. Multi-tier can lift revenue 20-35%");
    } else {
        insights.push("No defined pricing tiers — friction is likely high for conversion");
    }

    // KPI alignment (0-20)
    if (input.primaryKPI === "arpa" || input.primaryKPI === "ltv") {
        score += 20;
        insights.push("Primary KPI aligns with pricing optimization — maximum impact expected");
    } else if (input.primaryKPI === "conversion_rate" || input.primaryKPI === "signup_rate") {
        score += 14;
        insights.push("Conversion-focused KPI — pricing restructuring still has indirect lift");
    } else if (input.primaryKPI) {
        score += 10;
        insights.push("KPI is indirectly linked to pricing — monitor downstream revenue effects");
    }

    // Industry-specific (0-20)
    const benchmark = INDUSTRY_BENCHMARKS[input.industry] ?? INDUSTRY_BENCHMARKS.other;
    if (benchmark.topKPI === input.primaryKPI) {
        score += 20;
        insights.push(`KPI choice (${input.primaryKPI}) matches industry best practice for ${input.industry}`);
    } else if (input.industry) {
        score += 10;
        insights.push(`Consider tracking ${benchmark.topKPI} as a secondary KPI for ${input.industry}`);
    }

    return { category: "pricing", label: "Pricing Psychology", score: Math.min(score, 100), maxScore: 100, insights };
}

function evaluateTrust(input: DiagnosticInput): CategoryScore {
    let score = 0;
    const insights: string[] = [];

    // Testimonials (0-30)
    if (input.hasTestimonials) {
        score += 30;
        insights.push("Testimonials present — social proof reduces purchase anxiety by up to 35%");
    } else {
        insights.push("No testimonials — adding 3-5 customer quotes can lift conversion 15-25%");
    }

    // Social proof signals (0-25)
    if (input.hasSocialProof) {
        score += 25;
        insights.push("Social proof signals (logos, stats, badges) detected");
    } else {
        insights.push("No social proof signals — customers, partner logos, or trust badges are missing");
    }

    // Competitor list length as proxy for market understanding (0-15)
    const validCompetitors = input.competitors.filter((c) => c.trim().length > 0);
    if (validCompetitors.length >= 2) {
        score += 15;
        insights.push("Competitive awareness enables credible positioning claims");
    } else {
        insights.push("Weak competitive awareness — hard to create credible differentiation claims");
    }

    // Website (proxy for established trust) (0-15)
    if (input.websiteUrl) {
        score += 15;
        insights.push("Established web presence supports brand credibility");
    } else {
        insights.push("No web presence — trust signals cannot be verified");
    }

    // Brand name is defined (0-15)
    if (input.brandName.trim().length > 0) {
        score += 15;
        insights.push("Clear brand name — foundation for search & referral trust");
    }

    return { category: "trust", label: "Social Proof & Trust", score: Math.min(score, 100), maxScore: 100, insights };
}

// ═══════════════════════════════════════════════════════════════════════
//  Gap Generation
// ═══════════════════════════════════════════════════════════════════════

function generateGaps(input: DiagnosticInput, scores: CategoryScore[]): DiagnosticGap[] {
    const gaps: DiagnosticGap[] = [];
    let gapId = 0;

    const addGap = (
        category: GapCategory,
        severity: GapSeverity,
        title: string,
        description: string,
        recommendation: string,
        impactEstimate: string
    ) => {
        gaps.push({
            id: `gap-${++gapId}`,
            category,
            severity,
            title,
            description,
            recommendation,
            impactEstimate,
            linkedModule: MODULE_FOR_CATEGORY[category],
        });
    };

    // ── Visual gaps ─────────────────────────────────────────────────
    if (!input.logoUrl) {
        addGap(
            "visual", "high",
            "Missing brand logo",
            "No logo was uploaded during setup. A logo is the primary visual anchor for brand recognition and recall.",
            "Upload your logo in the Color & Shape Lab to extract your palette and generate a consistent visual system.",
            "+8-12% brand recall"
        );
    }

    if (input.colorCount < 3) {
        addGap(
            "visual",
            input.colorCount === 0 ? "critical" : "medium",
            "Incomplete color palette",
            `Your brand uses ${input.colorCount} color${input.colorCount !== 1 ? "s" : ""}. The 60-30-10 rule requires at least 3 (dominant, secondary, accent).`,
            "Use the Color & Shape Lab to generate a psychologically-informed palette with proper contrast for CTAs.",
            "+5-10% CTA click-through"
        );
    }

    if (!input.hasCtaAboveFold) {
        addGap(
            "visual", "high",
            "No CTA above the fold",
            "Visitors who don't see a clear action within the viewport are significantly more likely to bounce.",
            "Add a high-contrast primary CTA button in the hero section. Test copy variants with the Messaging Engine.",
            "+15-25% landing page conversion"
        );
    }

    // ── Messaging gaps ──────────────────────────────────────────────
    if (input.messagingFramework === "feature_first" || input.messagingFramework === "none") {
        addGap(
            "messaging",
            input.messagingFramework === "none" ? "critical" : "high",
            input.messagingFramework === "none"
                ? "No messaging framework"
                : "Feature-first messaging",
            input.messagingFramework === "none"
                ? "Your brand has no defined messaging framework. Copy is likely inconsistent across pages and channels."
                : "Feature-first copy tells people what the product does, not what outcome they'll achieve. This underperforms Pain → Outcome → Proof by 2-3×.",
            "Use the Messaging Engine to generate headlines, CTAs, and email subject lines using the Pain → Outcome → Proof framework.",
            "+2-3× engagement rate"
        );
    }

    if (input.toneOfVoice.trim().length <= 5) {
        addGap(
            "messaging", "medium",
            "Undefined tone of voice",
            "Without a defined tone, copy across touch-points (website, emails, in-app) will feel disjointed.",
            "Define 3-4 tone attributes (e.g., 'Professional but approachable, data-driven, empathetic') in the Messaging Engine.",
            "+10-15% brand consistency"
        );
    }

    if (input.targetAudience.trim().length <= 10) {
        addGap(
            "messaging", "high",
            "Vague target audience",
            "A vague audience description makes it impossible to craft resonant messaging. Copy that speaks to everyone converts nobody.",
            "Define your ICP with demographics, psychographics, and pain points in the Messaging Engine.",
            "+20-30% message resonance"
        );
    }

    // ── Pricing gaps ────────────────────────────────────────────────
    if (!input.hasPricingPage) {
        addGap(
            "pricing", "critical",
            "No pricing page",
            "High-intent visitors can't assess whether they can afford your product. This creates a conversion cliff — they leave to research competitors instead.",
            "Create a transparent pricing page using the Pricing Psychology Lab. Even 'Contact Us' pricing benefits from anchoring.",
            "+18-30% qualified lead conversion"
        );
    }

    if (input.pricingTiers < 3 && input.hasPricingPage) {
        addGap(
            "pricing", "high",
            input.pricingTiers === 1 ? "Single-price structure" : "Two-tier pricing",
            input.pricingTiers === 1
                ? "A single price point offers no anchoring. The absence of comparison options means customers can't self-select by perceived value."
                : "Two tiers miss the decoy effect. Adding a third option (the 'anchor') can shift 20-30% of buyers to the higher tier.",
            "Use the Pricing Psychology Lab to design Good/Better/Best tiers with anchoring and charm pricing.",
            `+${input.pricingTiers === 1 ? "20-35" : "15-25"}% ARPA improvement`
        );
    }

    // ── Trust gaps ──────────────────────────────────────────────────
    if (!input.hasTestimonials) {
        addGap(
            "trust", "high",
            "Missing testimonials",
            "No customer testimonials were identified. Social proof is the #1 factor in reducing purchase anxiety for new visitors.",
            "Collect and display 3-5 customer quotes. Position them near pricing and CTAs for maximum effect.",
            "+15-25% conversion lift"
        );
    }

    if (!input.hasSocialProof) {
        addGap(
            "trust", "medium",
            "No social proof signals",
            "Your brand lacks visible trust signals like customer logos, usage statistics, industry badges, or media mentions.",
            "Add a 'Trusted by' logo bar, customer count, or certification badges. Run an A/B experiment to measure impact.",
            "+10-18% trust perception"
        );
    }

    if (input.competitors.filter((c) => c.trim().length > 0).length < 2) {
        addGap(
            "trust", "low",
            "Limited competitive positioning",
            "With fewer than 2 competitors identified, your brand may be missing differentiation opportunities that build credibility.",
            "Map your competitive landscape to identify unique positioning angles. Test claims with the Experimentation module.",
            "+5-10% differentiation clarity"
        );
    }

    // Sort by severity priority
    const severityOrder: Record<GapSeverity, number> = { critical: 0, high: 1, medium: 2, low: 3 };
    gaps.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

    // Limit to top 5
    return gaps.slice(0, 5);
}

// ═══════════════════════════════════════════════════════════════════════
//  Strengths Detection
// ═══════════════════════════════════════════════════════════════════════

function detectStrengths(input: DiagnosticInput, scores: CategoryScore[]): string[] {
    const strengths: string[] = [];

    for (const cs of scores) {
        if (cs.score >= 75) {
            strengths.push(`Strong ${cs.label} score (${cs.score}/100) — above industry average`);
        }
    }

    if (input.messagingFramework === "pain_outcome_proof") {
        strengths.push("Your messaging uses Pain → Outcome → Proof — the most conversion-effective framework");
    }

    if (input.pricingTiers >= 3 && input.hasPricingPage) {
        strengths.push("Three-tier pricing with a pricing page enables anchoring and self-selection");
    }

    if (input.hasTestimonials && input.hasSocialProof) {
        strengths.push("Both testimonials and social proof signals are present — trust foundation is solid");
    }

    if (input.colorCount >= 3 && input.logoUrl) {
        strengths.push("Visual identity has a logo and 3+ brand colors — good palette depth for hierarchy");
    }

    if (input.competitors.filter((c) => c.trim()).length >= 2 && input.targetAudience.trim().length > 10) {
        strengths.push("Clear audience definition + competitive awareness enables precise positioning");
    }

    return strengths;
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Evaluation Function
// ═══════════════════════════════════════════════════════════════════════

export function runDiagnostic(input: DiagnosticInput): DiagnosticResult {
    const visual = evaluateVisualIdentity(input);
    const messaging = evaluateMessaging(input);
    const pricing = evaluatePricing(input);
    const trust = evaluateTrust(input);

    const categoryScores = [visual, messaging, pricing, trust];

    // Weighted average: visual 25%, messaging 30%, pricing 25%, trust 20%
    const weights = { visual: 0.25, messaging: 0.30, pricing: 0.25, trust: 0.20 };
    const overallScore = Math.round(
        visual.score * weights.visual +
        messaging.score * weights.messaging +
        pricing.score * weights.pricing +
        trust.score * weights.trust
    );

    let scoreLabel: DiagnosticResult["scoreLabel"];
    if (overallScore >= 80) scoreLabel = "Exceptional";
    else if (overallScore >= 60) scoreLabel = "Strong";
    else if (overallScore >= 40) scoreLabel = "Good Foundation";
    else scoreLabel = "Needs Work";

    const gaps = generateGaps(input, categoryScores);
    const strengths = detectStrengths(input, categoryScores);

    return {
        overallScore,
        scoreLabel,
        categoryScores,
        gaps,
        strengths,
        generatedAt: new Date().toISOString(),
    };
}

// ═══════════════════════════════════════════════════════════════════════
//  Default / empty input factory
// ═══════════════════════════════════════════════════════════════════════

export function createEmptyDiagnosticInput(overrides?: Partial<DiagnosticInput>): DiagnosticInput {
    return {
        brandName: "",
        industry: "",
        primaryKPI: "",
        logoUrl: undefined,
        websiteUrl: undefined,
        brandValues: "",
        toneOfVoice: "",
        targetAudience: "",
        competitors: ["", "", ""],
        hasTestimonials: false,
        hasPricingPage: false,
        hasSocialProof: false,
        hasCtaAboveFold: false,
        colorCount: 0,
        messagingFramework: "none",
        pricingTiers: 0,
        ...overrides,
    };
}
