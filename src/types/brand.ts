// types/brand.ts — Brand data model (central entity for diagnostics & experiments)

export type Industry =
    | "saas"
    | "ecommerce"
    | "fintech"
    | "healthtech"
    | "edtech"
    | "marketplace"
    | "agency"
    | "media"
    | "consumer_apps"
    | "other";

export type PrimaryKPI =
    | "conversion_rate"
    | "arpa"
    | "churn"
    | "nrr"
    | "signup_rate"
    | "ltv"
    | "cac_ratio";

export interface BrandAssets {
    logoUrl?: string;
    websiteUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
}

export interface Brand {
    id: string;
    organizationId: string;
    name: string;
    industry: Industry;
    primaryKPI: PrimaryKPI;
    assets: BrandAssets;
    diagnosticScore?: number;
    createdAt: string;
    updatedAt: string;
}
