// lib/messaging-engine.ts — Deterministic template‑based messaging generator
// Pure TypeScript — no LLM, no external APIs
//
// TODO: LLM/RAG Integration Point — Replace deterministic templates below
// with calls to an LLM (e.g. GPT-4, Claude) using RAG context from the
// brand diagnostic results, competitor analysis, and industry benchmarks.
// Persona + brand context → system prompt; copy block type → user prompt.
// See: generateHero(), generateWhyUs(), generatePricingIntro()

import type { Industry, PrimaryKPI } from "@/types";

// ═══════════════════════════════════════════════════════════════════════
//  Types
// ═══════════════════════════════════════════════════════════════════════

export type Persona = "founder" | "cmo" | "cfo";

export interface PersonaProfile {
    label: string;
    icon: string;
    focus: string;
    tone: string;
    description: string;
    emotionalRatio: number; // 0 = fully rational, 1 = fully emotional
}

export interface HeroBlock {
    headline: string;
    subheadline: string;
    cta: string;
}

export interface WhyUsBlock {
    intro: string;
    bullets: [string, string, string];
}

export interface PricingIntroBlock {
    headline: string;
    body: string;
}

export interface MessagingOutput {
    persona: Persona;
    hero: HeroBlock;
    whyUs: WhyUsBlock;
    pricingIntro: PricingIntroBlock;
    generatedAt: string;
}

export interface MessagingInput {
    brandName: string;
    industry: Industry | "";
    primaryKPI: PrimaryKPI | "";
    brandValues: string;
    toneOfVoice: string;
    targetAudience: string;
}

// ═══════════════════════════════════════════════════════════════════════
//  Persona Definitions
// ═══════════════════════════════════════════════════════════════════════

export const PERSONAS: Record<Persona, PersonaProfile> = {
    founder: {
        label: "Founder / CEO",
        icon: "🚀",
        focus: "Vision & mission",
        tone: "Inspirational, bold, story-driven",
        description: "Speaks to the big picture — why this matters, what future they're building. Emotionally compelling with conviction.",
        emotionalRatio: 0.75,
    },
    cmo: {
        label: "CMO / Marketing",
        icon: "📣",
        focus: "Pipeline & brand awareness",
        tone: "Benefit-led, persona-specific, engaging",
        description: "Focused on audience resonance, differentiation, and pipeline acceleration. Balances emotion with proof points.",
        emotionalRatio: 0.55,
    },
    cfo: {
        label: "CFO / Finance",
        icon: "📊",
        focus: "Unit economics & ROI",
        tone: "Data-driven, precise, risk-aware",
        description: "Cares about measurable outcomes, payback period, and risk reduction. Rational tone with financial specificity.",
        emotionalRatio: 0.2,
    },
};

export const ALL_PERSONAS: Persona[] = ["founder", "cmo", "cfo"];

// ═══════════════════════════════════════════════════════════════════════
//  Industry Context
// ═══════════════════════════════════════════════════════════════════════

const INDUSTRY_NOUNS: Record<string, { audience: string; product: string; outcome: string }> = {
    saas: { audience: "software teams", product: "platform", outcome: "ship faster" },
    ecommerce: { audience: "online shoppers", product: "store", outcome: "buy more" },
    fintech: { audience: "financial professionals", product: "solution", outcome: "move money smarter" },
    healthtech: { audience: "care providers", product: "platform", outcome: "improve patient outcomes" },
    edtech: { audience: "learners", product: "learning platform", outcome: "master new skills" },
    marketplace: { audience: "buyers and sellers", product: "marketplace", outcome: "find the perfect match" },
    agency: { audience: "growing brands", product: "agency", outcome: "scale their presence" },
    media: { audience: "audiences", product: "content platform", outcome: "stay informed" },
    consumer_apps: { audience: "everyday users", product: "app", outcome: "simplify their lives" },
    other: { audience: "your customers", product: "solution", outcome: "achieve their goals" },
};

const KPI_PHRASES: Record<string, { metric: string; verb: string; stat: string }> = {
    conversion_rate: { metric: "conversion rate", verb: "convert", stat: "34% higher conversion" },
    arpa: { metric: "average revenue per account", verb: "grow ARPA", stat: "28% ARPA increase" },
    churn: { metric: "churn rate", verb: "reduce churn", stat: "41% lower churn" },
    nrr: { metric: "net revenue retention", verb: "expand NRR", stat: "118% NRR benchmark" },
    signup_rate: { metric: "signup rate", verb: "accelerate signups", stat: "2.3× more signups" },
    ltv: { metric: "customer lifetime value", verb: "maximize LTV", stat: "52% higher LTV" },
    cac_ratio: { metric: "LTV:CAC ratio", verb: "improve unit economics", stat: "3.8× LTV:CAC" },
};

// ═══════════════════════════════════════════════════════════════════════
//  Value Extraction
// ═══════════════════════════════════════════════════════════════════════

function extractFirstValue(values: string): string {
    const parts = values.split(/[,;\n]+/).map((v) => v.trim()).filter(Boolean);
    return parts[0] ?? "excellence";
}

function extractTopValues(values: string, count = 3): string[] {
    const parts = values.split(/[,;\n]+/).map((v) => v.trim()).filter(Boolean);
    const defaults = ["transparency", "innovation", "reliability"];
    return Array.from({ length: count }, (_, i) => parts[i] ?? defaults[i]);
}

function toneAdjective(tone: string): string {
    const lower = tone.toLowerCase();
    if (lower.includes("professional")) return "trusted";
    if (lower.includes("bold")) return "bold";
    if (lower.includes("friendly") || lower.includes("approachable")) return "refreshingly simple";
    if (lower.includes("data")) return "data-backed";
    if (lower.includes("playful")) return "delightfully easy";
    return "purpose-built";
}

// ═══════════════════════════════════════════════════════════════════════
//  Template Engine
// ═══════════════════════════════════════════════════════════════════════

function generateHero(input: MessagingInput, persona: Persona): HeroBlock {
    const brand = input.brandName || "Your Brand";
    const ind = INDUSTRY_NOUNS[input.industry || "other"] ?? INDUSTRY_NOUNS.other;
    const kpi = KPI_PHRASES[input.primaryKPI || "conversion_rate"] ?? KPI_PHRASES.conversion_rate;
    const value = extractFirstValue(input.brandValues);
    const adj = toneAdjective(input.toneOfVoice);

    switch (persona) {
        case "founder":
            return {
                headline: `We built ${brand} because ${ind.audience} deserve to ${ind.outcome} — without the guesswork`,
                subheadline: `${brand} is the ${adj} ${ind.product} that turns brand psychology into measurable revenue growth. Founded on the belief that ${value} should drive every brand decision.`,
                cta: `Start your free brand diagnostic →`,
            };

        case "cmo":
            return {
                headline: `${kpi.stat} starts with understanding how your brand makes people feel`,
                subheadline: `${brand} diagnoses your brand's psychological impact, generates proven variants, and connects every change to ${kpi.metric}. Built for ${ind.audience} who refuse to guess.`,
                cta: `Diagnose your brand in 5 minutes →`,
            };

        case "cfo":
            return {
                headline: `Turn brand psychology into predictable ${kpi.metric} improvement`,
                subheadline: `${brand} replaces subjective brand decisions with tested, measurable interventions. Teams using our ${ind.product} see ${kpi.stat} within 90 days — with full attribution.`,
                cta: `See the ROI model →`,
            };
    }
}

function generateWhyUs(input: MessagingInput, persona: Persona): WhyUsBlock {
    const brand = input.brandName || "Your Brand";
    const ind = INDUSTRY_NOUNS[input.industry || "other"] ?? INDUSTRY_NOUNS.other;
    const kpi = KPI_PHRASES[input.primaryKPI || "conversion_rate"] ?? KPI_PHRASES.conversion_rate;
    const values = extractTopValues(input.brandValues);
    const adj = toneAdjective(input.toneOfVoice);

    switch (persona) {
        case "founder":
            return {
                intro: `${brand} exists to prove that great brands aren't built on taste — they're built on psychology.`,
                bullets: [
                    `Rooted in ${values[0]}: Every recommendation is backed by peer-reviewed behavioral science, not subjective opinion`,
                    `Built for speed: Go from brand diagnostic to tested variant in days, not quarters. Because ${ind.audience} can't wait`,
                    `${values[1]}-first approach: We show our work. Every score, every suggestion, every experiment — fully transparent`,
                ],
            };

        case "cmo":
            return {
                intro: `Your pipeline shouldn't depend on brand guesswork. ${brand} gives marketing teams the ${adj} toolkit to turn perception into performance.`,
                bullets: [
                    `Diagnose before you design: Score your brand's psychological impact across color, messaging, pricing, and trust — then fix what matters most`,
                    `Persona-aware copy generation: Create headlines, CTAs, and pricing copy tailored to how ${ind.audience} actually make decisions`,
                    `A/B test everything: Run statistically valid experiments on brand changes and attribute results directly to ${kpi.metric}`,
                ],
            };

        case "cfo":
            return {
                intro: `Brand spend is the largest unattributed line item in most P&Ls. ${brand} changes that with full-funnel measurement.`,
                bullets: [
                    `Measurable ROI: Every brand change is tied to ${kpi.metric} with statistical confidence. No more "trust us" reporting`,
                    `Faster payback: Teams see ${kpi.stat} within 90 days. Average payback period is 6 weeks across ${ind.audience}`,
                    `Risk reduction: Test brand changes with controlled experiments before committing. Minimize downside, maximize signal`,
                ],
            };
    }
}

function generatePricingIntro(input: MessagingInput, persona: Persona): PricingIntroBlock {
    const brand = input.brandName || "Your Brand";
    const kpi = KPI_PHRASES[input.primaryKPI || "conversion_rate"] ?? KPI_PHRASES.conversion_rate;
    const ind = INDUSTRY_NOUNS[input.industry || "other"] ?? INDUSTRY_NOUNS.other;

    switch (persona) {
        case "founder":
            return {
                headline: "Simple pricing. No surprises. Start free.",
                body: `We believe ${ind.audience} should be able to prove ${brand}'s value before paying a cent. Start with a free brand diagnostic, then upgrade when the data speaks for itself.`,
            };

        case "cmo":
            return {
                headline: "Plans that scale with your brand ambitions",
                body: `Whether you're optimizing a single landing page or running multi-channel brand experiments, there's a ${brand} plan built for your stage. Every plan includes the full diagnostic suite — because you can't improve what you don't measure.`,
            };

        case "cfo":
            return {
                headline: `Pricing designed for positive unit economics from day one`,
                body: `${brand} pays for itself. At ${kpi.stat} within 90 days, even our entry plan delivers 3–5× ROI. Annual billing saves 20%, and we offer custom enterprise contracts with SLA guarantees.`,
            };
    }
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Generator
// ═══════════════════════════════════════════════════════════════════════

export function generateMessaging(input: MessagingInput, persona: Persona): MessagingOutput {
    return {
        persona,
        hero: generateHero(input, persona),
        whyUs: generateWhyUs(input, persona),
        pricingIntro: generatePricingIntro(input, persona),
        generatedAt: new Date().toISOString(),
    };
}

/** Generate all 3 personas at once */
export function generateAllPersonas(input: MessagingInput): Record<Persona, MessagingOutput> {
    return {
        founder: generateMessaging(input, "founder"),
        cmo: generateMessaging(input, "cmo"),
        cfo: generateMessaging(input, "cfo"),
    };
}
