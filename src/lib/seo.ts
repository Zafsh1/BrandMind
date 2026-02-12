// lib/seo.ts — JSON-LD schema generators for GEO/AEO/LLM-O optimization

export const SITE_URL = "https://brandmind.ai";
export const SITE_NAME = "BrandMind";
export const SITE_DESCRIPTION =
    "BrandMind is the brand psychology platform that diagnoses brand perception, generates psychologically-informed variants, runs A/B experiments, and connects changes to real KPIs like conversion, ARPA, and NRR.";

// ── Organization Schema ─────────────────────────────────────────────
export function organizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.svg`,
        description: SITE_DESCRIPTION,
        sameAs: [
            "https://twitter.com/brandmind_ai",
            "https://linkedin.com/company/brandmind-ai",
        ],
        contactPoint: {
            "@type": "ContactPoint",
            email: "hello@brandmind.ai",
            contactType: "customer support",
        },
    };
}

// ── SoftwareApplication Schema ──────────────────────────────────────
export function softwareApplicationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        offers: {
            "@type": "AggregateOffer",
            priceCurrency: "USD",
            lowPrice: "0",
            highPrice: "499",
            offerCount: "3",
        },
        featureList: [
            "Brand Psychology Diagnostic",
            "Color & Shape Lab",
            "Messaging Engine",
            "Pricing Psychology Engine",
            "A/B Experimentation",
            "KPI & ROI Dashboard",
        ],
    };
}

// ── FAQPage Schema ──────────────────────────────────────────────────
export interface FAQItem {
    question: string;
    answer: string;
}

export function faqPageSchema(items: FAQItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };
}

// ── Product / Offer Schema (Pricing Page) ───────────────────────────
export interface PricingTier {
    name: string;
    description: string;
    price: string;
    priceCurrency: string;
    billingPeriod: string;
    features: string[];
}

export function productOfferSchema(tiers: PricingTier[]) {
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${SITE_NAME} Platform`,
        description: SITE_DESCRIPTION,
        brand: {
            "@type": "Brand",
            name: SITE_NAME,
        },
        offers: tiers.map((tier) => ({
            "@type": "Offer",
            name: tier.name,
            description: tier.description,
            price: tier.price,
            priceCurrency: tier.priceCurrency,
            priceValidUntil: "2027-12-31",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/pricing`,
        })),
    };
}

// ── Article Schema ──────────────────────────────────────────────────
export interface ArticleMeta {
    title: string;
    description: string;
    slug: string;
    datePublished: string;
    dateModified: string;
    authorName: string;
    imageUrl?: string;
}

export function articleSchema(meta: ArticleMeta) {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: meta.title,
        description: meta.description,
        url: `${SITE_URL}/blog/${meta.slug}`,
        datePublished: meta.datePublished,
        dateModified: meta.dateModified,
        author: {
            "@type": "Person",
            name: meta.authorName,
        },
        publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/logo.svg`,
            },
        },
        image: meta.imageUrl || `${SITE_URL}/og-default.png`,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${SITE_URL}/blog/${meta.slug}`,
        },
    };
}

// ── BreadcrumbList Schema ───────────────────────────────────────────
export interface BreadcrumbItem {
    name: string;
    href: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.href}`,
        })),
    };
}

// ── WebSite Schema (for sitelinks search) ───────────────────────────
export function webSiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
        },
    };
}

// ── JSON-LD Script Component Helper ─────────────────────────────────
export function jsonLdScript(schema: Record<string, unknown>): string {
    return JSON.stringify(schema);
}
