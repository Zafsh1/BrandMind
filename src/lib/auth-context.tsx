// lib/auth-context.tsx — Client-side auth state management
"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    useEffect,
    type ReactNode,
} from "react";
import type { User } from "@/types";

// ── Auth State ──────────────────────────────────────────────────────
interface AuthState {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    register: (email: string, password: string, fullName: string) => Promise<{ success: boolean; error?: string; user?: User }>;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ── Storage Keys ────────────────────────────────────────────────────
const STORAGE_KEY = "brandmind_auth";

// ── In-memory user store (client-side mock) ─────────────────────────
// In production this would be JWT/session-based via API calls
interface StoredUser extends User {
    _password: string;
}

function getStore(): Map<string, StoredUser> {
    if (typeof window === "undefined") return new Map();
    try {
        const data = localStorage.getItem("brandmind_users");
        if (!data) return new Map();
        const entries: [string, StoredUser][] = JSON.parse(data);
        return new Map(entries);
    } catch {
        return new Map();
    }
}

function saveStore(store: Map<string, StoredUser>) {
    if (typeof window === "undefined") return;
    localStorage.setItem("brandmind_users", JSON.stringify(Array.from(store.entries())));
}

function generateId(): string {
    return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// ── AuthProvider ────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AuthState>({
        user: null,
        isLoading: true,
        isAuthenticated: false,
    });

    // Hydrate from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const user: User = JSON.parse(stored);
                setState({ user, isLoading: false, isAuthenticated: true });
            } else {
                setState((prev) => ({ ...prev, isLoading: false }));
            }
        } catch {
            setState((prev) => ({ ...prev, isLoading: false }));
        }
    }, []);

    const persistSession = useCallback((user: User | null) => {
        if (user) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, []);

    const login = useCallback(
        async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
            // Simulate network delay
            await new Promise((r) => setTimeout(r, 500));

            const store = getStore();
            const entry = Array.from(store.values()).find((u) => u.email === email);

            if (!entry || entry._password !== password) {
                return { success: false, error: "Invalid email or password" };
            }

            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { _password, ...user } = entry;
            setState({ user, isLoading: false, isAuthenticated: true });
            persistSession(user);
            return { success: true };
        },
        [persistSession]
    );

    const register = useCallback(
        async (
            email: string,
            password: string,
            fullName: string
        ): Promise<{ success: boolean; error?: string; user?: User }> => {
            await new Promise((r) => setTimeout(r, 600));

            const store = getStore();
            const existing = Array.from(store.values()).find((u) => u.email === email);
            if (existing) {
                return { success: false, error: "An account with this email already exists" };
            }

            const now = new Date().toISOString();
            const user: User = {
                id: generateId(),
                email,
                fullName,
                role: "owner",
                organizationId: null,
                onboardingComplete: false,
                createdAt: now,
                updatedAt: now,
            };

            const stored: StoredUser = { ...user, _password: password };
            store.set(user.id, stored);
            saveStore(store);

            setState({ user, isLoading: false, isAuthenticated: true });
            persistSession(user);
            return { success: true, user };
        },
        [persistSession]
    );

    const logout = useCallback(() => {
        setState({ user: null, isLoading: false, isAuthenticated: false });
        persistSession(null);
    }, [persistSession]);

    const updateUser = useCallback(
        (updates: Partial<User>) => {
            setState((prev) => {
                if (!prev.user) return prev;
                const updated = { ...prev.user, ...updates, updatedAt: new Date().toISOString() };

                // Also update in the "database"
                const store = getStore();
                const existing = store.get(updated.id);
                if (existing) {
                    store.set(updated.id, { ...existing, ...updated });
                    saveStore(store);
                }

                persistSession(updated);
                return { ...prev, user: updated };
            });
        },
        [persistSession]
    );

    return (
        <AuthContext.Provider
            value={{
                ...state,
                login,
                register,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// ── Hook ────────────────────────────────────────────────────────────
export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return ctx;
}
