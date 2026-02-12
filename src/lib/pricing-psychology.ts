// lib/pricing-psychology.ts — Pricing tier generator with behavioral pricing psychology
// Pure TypeScript — no React, no external deps

// ═══════════════════════════════════════════════════════════════════════
//  Types
// ═══════════════════════════════════════════════════════════════════════

export type BusinessType = "b2b_saas" | "b2c" | "ecommerce";

export type TierRole = "decoy" | "target" | "anchor";

export interface PricingFeature {
    name: string;
    included: boolean;
    highlight?: boolean; // visually emphasise this row
}

export interface PricingTier {
    name: string;        // Good / Better / Best
    role: TierRole;      // behavioral role
    badge: string | null; // "Most popular", "Best value", null
    price: number;
    priceDisplay: string; // formatted string — "$49" or "$49.99"
    billingNote: string;  // "/mo", "/mo billed annually"
    positioning: string;  // one-liner
    features: PricingFeature[];
    recommended: boolean;
}

export interface PriceEndingAdvice {
    style: "round" | "charm"; // round = $49, charm = $49.99
    reasoning: string;
}

export interface PricingResult {
    tiers: [PricingTier, PricingTier, PricingTier]; // Good, Better, Best
    priceEnding: PriceEndingAdvice;
    businessType: BusinessType;
    targetARPA: number;
    psychologyNotes: string[];
    publicPageSnippet: string;
}

export interface PricingInput {
    targetARPA: number;
    businessType: BusinessType;
}

// ═══════════════════════════════════════════════════════════════════════
//  Constants
// ═══════════════════════════════════════════════════════════════════════

export const BUSINESS_TYPES: { value: BusinessType; label: string; icon: string }[] = [
    { value: "b2b_saas", label: "B2B SaaS", icon: "💻" },
    { value: "b2c", label: "B2C Subscription", icon: "👤" },
    { value: "ecommerce", label: "E-commerce", icon: "🛍️" },
];

const BUSINESS_TYPE_LABELS: Record<BusinessType, string> = {
    b2b_saas: "B2B SaaS",
    b2c: "B2C Subscription",
    ecommerce: "E-commerce",
};

// Tier-specific multipliers relative to ARPA
const TIER_MULTIPLIERS: Record<TierRole, number> = {
    decoy: 0.55,   // deliberately under-featured
    target: 1.0,   // the ARPA itself
    anchor: 1.85,  // anchors perception high
};

// ═══════════════════════════════════════════════════════════════════════
//  Price Formatting
// ═══════════════════════════════════════════════════════════════════════

function priceEndingAdvice(biz: BusinessType): PriceEndingAdvice {
    switch (biz) {
        case "b2b_saas":
            return {
                style: "round",
                reasoning:
                    "B2B buyers evaluate total cost of ownership, not sticker price. Round numbers ($49, $199) signal transparency and reduce cognitive friction during procurement. Charm pricing can feel 'gimmicky' to enterprise buyers.",
            };
        case "b2c":
            return {
                style: "charm",
                reasoning:
                    "Consumers anchor on the left digit — $9.99 is perceived closer to $9 than $10. Charm pricing boosts conversion 8-12% in consumer contexts by exploiting the left-digit anchoring bias.",
            };
        case "ecommerce":
            return {
                style: "charm",
                reasoning:
                    "E-commerce shoppers compare prices rapidly. Charm endings (.99, .95) leverage left-digit anchoring and signal a 'deal' — particularly effective for products under $100. For premium goods above $500, consider rounding up.",
            };
    }
}

function formatPrice(raw: number, ending: "round" | "charm"): { numeric: number; display: string } {
    if (ending === "round") {
        // Round to nearest clean number
        let rounded: number;
        if (raw < 15) rounded = Math.round(raw);
        else if (raw < 100) rounded = Math.round(raw / 5) * 5;
        else if (raw < 500) rounded = Math.round(raw / 10) * 10;
        else rounded = Math.round(raw / 50) * 50;
        rounded = Math.max(1, rounded);
        return { numeric: rounded, display: `$${rounded}` };
    } else {
        // Charm pricing — .99 ending
        let base: number;
        if (raw < 15) base = Math.floor(raw);
        else if (raw < 100) base = Math.round(raw / 5) * 5 - 1;
        else if (raw < 500) base = Math.round(raw / 10) * 10 - 1;
        else base = Math.round(raw / 50) * 50 - 1;
        base = Math.max(0, base);
        const final = base + 0.99;
        return {
            numeric: final,
            display: final < 1 ? "$0.99" : `$${base}.99`,
        };
    }
}

// ═══════════════════════════════════════════════════════════════════════
//  Feature Matrix
// ═══════════════════════════════════════════════════════════════════════

interface FeatureTemplate {
    name: string;
    good: boolean;
    better: boolean;
    best: boolean;
    highlightOn?: TierRole; // highlight this row on a specific tier
}

function featureMatrix(biz: BusinessType): FeatureTemplate[] {
    switch (biz) {
        case "b2b_saas":
            return [
                { name: "Core platform access", good: true, better: true, best: true },
                { name: "Up to 3 team members", good: true, better: true, best: true },
                { name: "Email support", good: true, better: true, best: true },
                { name: "Up to 10 team members", good: false, better: true, best: true, highlightOn: "target" },
                { name: "Advanced analytics", good: false, better: true, best: true },
                { name: "Custom integrations", good: false, better: true, best: true, highlightOn: "target" },
                { name: "Priority support (4h SLA)", good: false, better: false, best: true, highlightOn: "anchor" },
                { name: "Unlimited team members", good: false, better: false, best: true },
                { name: "Dedicated account manager", good: false, better: false, best: true, highlightOn: "anchor" },
                { name: "SSO & audit log", good: false, better: false, best: true },
            ];
        case "b2c":
            return [
                { name: "Basic features", good: true, better: true, best: true },
                { name: "Ad-supported experience", good: true, better: false, best: false },
                { name: "Ad-free experience", good: false, better: true, best: true, highlightOn: "target" },
                { name: "Standard quality", good: true, better: true, best: true },
                { name: "HD / Premium quality", good: false, better: true, best: true, highlightOn: "target" },
                { name: "Offline access", good: false, better: true, best: true },
                { name: "Family sharing (up to 5)", good: false, better: false, best: true, highlightOn: "anchor" },
                { name: "Early access to new features", good: false, better: false, best: true },
                { name: "Exclusive content", good: false, better: false, best: true, highlightOn: "anchor" },
            ];
        case "ecommerce":
            return [
                { name: "Standard shipping", good: true, better: true, best: true },
                { name: "Basic customer support", good: true, better: true, best: true },
                { name: "Free express shipping", good: false, better: true, best: true, highlightOn: "target" },
                { name: "Extended warranty", good: false, better: true, best: true },
                { name: "Priority order processing", good: false, better: true, best: true, highlightOn: "target" },
                { name: "VIP customer support", good: false, better: false, best: true, highlightOn: "anchor" },
                { name: "Free returns (365 days)", good: false, better: false, best: true },
                { name: "Exclusive member pricing", good: false, better: false, best: true, highlightOn: "anchor" },
                { name: "Early access to drops", good: false, better: false, best: true },
            ];
    }
}

// ═══════════════════════════════════════════════════════════════════════
//  Positioning Copy
// ═══════════════════════════════════════════════════════════════════════

function tierPositioning(biz: BusinessType): Record<TierRole, string> {
    switch (biz) {
        case "b2b_saas":
            return {
                decoy: "Everything you need to get started — ideal for small teams validating the platform.",
                target: "The complete toolkit for growing teams that need real analytics and integrations.",
                anchor: "Enterprise-grade with unlimited scale, dedicated support, and full security suite.",
            };
        case "b2c":
            return {
                decoy: "Access the basics for free (or nearly free) — perfect for casual users.",
                target: "The full experience without interruptions — the plan most members choose.",
                anchor: "Share with your whole family and get exclusive perks that make it truly yours.",
            };
        case "ecommerce":
            return {
                decoy: "Standard membership with the essentials — great for occasional shoppers.",
                target: "Free express shipping and extended protection — designed for regular buyers.",
                anchor: "The VIP experience with exclusive pricing and priority everything.",
            };
    }
}

// ═══════════════════════════════════════════════════════════════════════
//  Tier Name Overrides (context-appropriate)
// ═══════════════════════════════════════════════════════════════════════

function tierNames(biz: BusinessType): [string, string, string] {
    switch (biz) {
        case "b2b_saas":
            return ["Starter", "Growth", "Enterprise"];
        case "b2c":
            return ["Basic", "Pro", "Family"];
        case "ecommerce":
            return ["Essential", "Plus", "VIP"];
    }
}

// ═══════════════════════════════════════════════════════════════════════
//  Main Generator
// ═══════════════════════════════════════════════════════════════════════

export function generatePricing(input: PricingInput): PricingResult {
    const { targetARPA, businessType } = input;
    const ending = priceEndingAdvice(businessType);
    const features = featureMatrix(businessType);
    const positioning = tierPositioning(businessType);
    const names = tierNames(businessType);

    const roles: TierRole[] = ["decoy", "target", "anchor"];

    const tiers = roles.map((role, i) => {
        const rawPrice = targetARPA * TIER_MULTIPLIERS[role];
        const { numeric, display } = formatPrice(rawPrice, ending.style);

        const tierFeatures: PricingFeature[] = features.map((f) => {
            const included =
                role === "decoy" ? f.good :
                    role === "target" ? f.better :
                        f.best;
            return {
                name: f.name,
                included,
                highlight: f.highlightOn === role,
            };
        });

        const tier: PricingTier = {
            name: names[i],
            role,
            badge: role === "target" ? "Most popular" : role === "anchor" ? "Best value" : null,
            price: numeric,
            priceDisplay: display,
            billingNote: businessType === "b2b_saas" ? "/mo billed annually" : "/mo",
            positioning: positioning[role],
            features: tierFeatures,
            recommended: role === "target",
        };
        return tier;
    }) as [PricingTier, PricingTier, PricingTier];

    // Psychology notes
    const psychologyNotes = buildPsychologyNotes(tiers, ending, businessType);

    const publicPageSnippet = generatePublicSnippet(tiers);

    return {
        tiers,
        priceEnding: ending,
        businessType,
        targetARPA,
        psychologyNotes,
        publicPageSnippet,
    };
}

// ═══════════════════════════════════════════════════════════════════════
//  Psychology Notes
// ═══════════════════════════════════════════════════════════════════════

function buildPsychologyNotes(
    tiers: [PricingTier, PricingTier, PricingTier],
    ending: PriceEndingAdvice,
    biz: BusinessType,
): string[] {
    const [good, better, best] = tiers;
    const ratio = best.price / better.price;

    return [
        `**Anchoring effect:** The "${best.name}" tier at ${best.priceDisplay} makes "${better.name}" at ${better.priceDisplay} feel like a reasonable middle ground — even though it's your actual target ARPA.`,
        `**Decoy positioning:** "${good.name}" at ${good.priceDisplay} deliberately omits high-value features (like ${good.features.filter(f => !f.included && tiers[1].features.find(tf => tf.name === f.name)?.included).slice(0, 2).map(f => f.name.toLowerCase()).join(" and ") || "key integrations"}), making the upgrade to "${better.name}" feel obvious.`,
        `**Price ending:** Using ${ending.style === "charm" ? "charm pricing (.99)" : "round numbers"} — ${ending.reasoning.split(".")[0]}.`,
        `**Price-to-anchor ratio:** "${best.name}" is ${ratio.toFixed(1)}× the "${better.name}" price. The ideal ratio is 1.5–2.0× to create strong anchoring without seeming unreasonable.`,
        `**Badge psychology:** "Most popular" leverages social proof (bandwagon bias). "Best value" reframes the highest price as a smart investment per-feature.`,
    ];
}

// ═══════════════════════════════════════════════════════════════════════
//  Public-Page Snippet Generator
// ═══════════════════════════════════════════════════════════════════════

function generatePublicSnippet(tiers: [PricingTier, PricingTier, PricingTier]): string {
    const tierBlocks = tiers.map((t) => {
        const featList = t.features
            .filter((f) => f.included)
            .map((f) => `      <li>${f.name}</li>`)
            .join("\n");

        return `  <!-- ${t.name} ${t.role === "target" ? "(Recommended)" : `(${t.role})`} -->
  <div class="${t.recommended ? "pricing-card pricing-card--highlighted" : "pricing-card"}">
    ${t.badge ? `<span class="pricing-badge">${t.badge}</span>` : ""}
    <h3>${t.name}</h3>
    <div class="pricing-price">
      <span class="pricing-amount">${t.priceDisplay}</span>
      <span class="pricing-period">${t.billingNote}</span>
    </div>
    <p class="pricing-description">${t.positioning}</p>
    <ul class="pricing-features">
${featList}
    </ul>
    <a href="/auth/register" class="${t.recommended ? "btn-primary" : "btn-secondary"}">
      ${t.recommended ? "Start free trial" : "Get started"}
    </a>
  </div>`;
    });

    return `<!-- Pricing Section — Generated by BrandMind Pricing Lab -->
<section class="pricing-section">
  <h2>Simple, transparent pricing</h2>
  <p>Start free. Upgrade when the data speaks for itself.</p>
  <div class="pricing-grid">
${tierBlocks.join("\n\n")}
  </div>
</section>`;
}
