// types/organization.ts — Multi-tenant organization model

export type PlanTier = "starter" | "growth" | "enterprise";

export interface Organization {
    id: string;
    name: string;
    slug: string;
    plan: PlanTier;
    ownerId: string;
    memberIds: string[];
    brandIds: string[];
    createdAt: string;
    updatedAt: string;
}
