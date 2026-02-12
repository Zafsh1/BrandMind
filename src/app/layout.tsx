// app/layout.tsx — Root layout with GEO/AEO meta, design system, AuthProvider, and shared chrome
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/lib/auth-context";
import {
  organizationSchema,
  softwareApplicationSchema,
  webSiteSchema,
} from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brandmind.ai"),
  title: {
    default: "BrandMind — Brand Psychology Platform for Conversion & Revenue",
    template: "%s | BrandMind",
  },
  description:
    "BrandMind diagnoses brand perception, generates psychologically-informed color, messaging, and pricing variants, runs A/B experiments, and connects every change to conversion, ARPA, and NRR.",
  keywords: [
    "brand psychology",
    "color psychology",
    "pricing psychology",
    "A/B testing",
    "brand diagnostic",
    "conversion optimization",
    "ARPA",
    "NRR",
    "brand perception",
    "messaging engine",
  ],
  authors: [{ name: "BrandMind" }],
  creator: "BrandMind",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brandmind.ai",
    siteName: "BrandMind",
    title: "BrandMind — Brand Psychology Platform",
    description:
      "Diagnose brand perception. Generate psychologically-informed variants. Run A/B experiments. Connect to real KPIs.",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "BrandMind — Brand Psychology Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandMind — Brand Psychology Platform",
    description:
      "Diagnose brand perception. Generate psychologically-informed variants. Run A/B experiments.",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* ── Global JSON-LD Schemas ─────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplicationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteSchema()),
          }}
        />
        {/* ── Preconnect for performance ─────────────────────────── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>
        <AuthProvider>
          <Header />
          <main
            id="main-content"
            style={{ paddingTop: "var(--nav-height)" }}
          >
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
