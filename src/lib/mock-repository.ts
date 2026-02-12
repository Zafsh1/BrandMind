// lib/mock-repository.ts — In-memory data store for development
// Replace with Supabase/Prisma adapter in production

import type { User, Organization, Brand } from "@/types";

// ── UUID helper ─────────────────────────────────────────────────────
function generateId(): string {
    return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function now(): string {
    return new Date().toISOString();
}

// ── In-memory stores ────────────────────────────────────────────────
const users: Map<string, User> = new Map();
const organizations: Map<string, Organization> = new Map();
const brands: Map<string, Brand> = new Map();

// Email → userId index for login lookups
const emailIndex: Map<string, string> = new Map();
// Email → password (plaintext in mock only — NEVER in production)
const passwordStore: Map<string, string> = new Map();

// ── User Repository ─────────────────────────────────────────────────
export const userRepo = {
    create(payload: { email: string; fullName: string; password: string }): User {
        if (emailIndex.has(payload.email)) {
            throw new Error("Email already registered");
        }
        const user: User = {
            id: generateId(),
            email: payload.email,
            fullName: payload.fullName,
            role: "owner",
            organizationId: null,
            onboardingComplete: false,
            createdAt: now(),
            updatedAt: now(),
        };
        users.set(user.id, user);
        emailIndex.set(payload.email, user.id);
        passwordStore.set(payload.email, payload.password);
        return user;
    },

    authenticate(email: string, password: string): User | null {
        const storedPassword = passwordStore.get(email);
        if (!storedPassword || storedPassword !== password) return null;
        const userId = emailIndex.get(email);
        if (!userId) return null;
        return users.get(userId) ?? null;
    },

    getById(id: string): User | null {
        return users.get(id) ?? null;
    },

    update(id: string, updates: Partial<User>): User | null {
        const user = users.get(id);
        if (!user) return null;
        const updated = { ...user, ...updates, updatedAt: now() };
        users.set(id, updated);
        return updated;
    },
};

// ── Organization Repository ─────────────────────────────────────────
export const orgRepo = {
    create(payload: { name: string; ownerId: string }): Organization {
        const slug = payload.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        const org: Organization = {
            id: generateId(),
            name: payload.name,
            slug,
            plan: "starter",
            ownerId: payload.ownerId,
            memberIds: [payload.ownerId],
            brandIds: [],
            createdAt: now(),
            updatedAt: now(),
        };
        organizations.set(org.id, org);

        // Link user to org
        userRepo.update(payload.ownerId, { organizationId: org.id });

        return org;
    },

    getById(id: string): Organization | null {
        return organizations.get(id) ?? null;
    },

    getByOwnerId(ownerId: string): Organization | null {
        for (const org of organizations.values()) {
            if (org.ownerId === ownerId) return org;
        }
        return null;
    },

    update(id: string, updates: Partial<Organization>): Organization | null {
        const org = organizations.get(id);
        if (!org) return null;
        const updated = { ...org, ...updates, updatedAt: now() };
        organizations.set(id, updated);
        return updated;
    },
};

// ── Brand Repository ────────────────────────────────────────────────
export const brandRepo = {
    create(payload: {
        organizationId: string;
        name: string;
        industry: Brand["industry"];
        primaryKPI: Brand["primaryKPI"];
        assets?: Brand["assets"];
    }): Brand {
        const brand: Brand = {
            id: generateId(),
            organizationId: payload.organizationId,
            name: payload.name,
            industry: payload.industry,
            primaryKPI: payload.primaryKPI,
            assets: payload.assets ?? {},
            createdAt: now(),
            updatedAt: now(),
        };
        brands.set(brand.id, brand);

        // Add brand to org
        const org = organizations.get(payload.organizationId);
        if (org) {
            orgRepo.update(org.id, {
                brandIds: [...org.brandIds, brand.id],
            });
        }

        return brand;
    },

    getById(id: string): Brand | null {
        return brands.get(id) ?? null;
    },

    getByOrganizationId(orgId: string): Brand[] {
        return Array.from(brands.values()).filter((b) => b.organizationId === orgId);
    },

    update(id: string, updates: Partial<Brand>): Brand | null {
        const brand = brands.get(id);
        if (!brand) return null;
        const updated = { ...brand, ...updates, updatedAt: now() };
        brands.set(id, updated);
        return updated;
    },
};
