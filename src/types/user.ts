// types/user.ts — User data model

export type UserRole = "owner" | "admin" | "member" | "viewer";

export interface User {
    id: string;
    email: string;
    fullName: string;
    avatarUrl?: string;
    role: UserRole;
    organizationId: string | null;
    onboardingComplete: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AuthCredentials {
    email: string;
    password: string;
}

export interface RegisterPayload extends AuthCredentials {
    fullName: string;
}
