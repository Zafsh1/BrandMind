// app/onboarding/layout.tsx — Onboarding wizard layout (no header/footer)
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Setup Your Brand | BrandMind",
    description: "Complete your BrandMind setup in 3 simple steps.",
};

export default function OnboardingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Onboarding is full-screen — no Header/Footer
    return <>{children}</>;
}
