// app/auth/layout.tsx — Auth pages layout (no header/footer)
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        template: "%s | BrandMind",
        default: "Sign In | BrandMind",
    },
};

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Auth pages render standalone — no Header/Footer
    return <>{children}</>;
}
