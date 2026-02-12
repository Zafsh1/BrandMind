// app/page.tsx — Landing page (GEO/AEO-first, answer-first content)
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Palette,
  MessageSquare,
  DollarSign,
  FlaskConical,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  TrendingUp,
  Brain,
  Target,
  ChevronRight,
} from "lucide-react";
import { faqPageSchema } from "@/lib/seo";
import { faqItems } from "@/config/faq";
import TrustedBy from "@/components/home/TrustedBy";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "BrandMind — Brand Psychology Platform for Conversion & Revenue",
  description:
    "BrandMind diagnoses brand perception, generates psychologically-informed color, messaging, and pricing variants, runs A/B experiments, and connects every change to conversion rate, ARPA, churn, and NRR. Used by 2,400+ brands to drive measurable revenue growth.",
};

// ── Feature Cards Data ──────────────────────────────────────────────
const features = [
  {
    icon: Brain,
    title: "Brand Diagnostic",
    description:
      "Score your brand's psychological impact (0–100) across visual identity, messaging, and pricing. Identify the 3–5 gaps that cost you the most conversions.",
    color: "var(--brand-primary)",
  },
  {
    icon: Palette,
    title: "Color & Shape Lab",
    description:
      "Generate WCAG-AA accessible palettes using the 60-30-10 rule and psychological color principles. Export as Tailwind design tokens in one click.",
    color: "var(--brand-secondary)",
  },
  {
    icon: MessageSquare,
    title: "Messaging Engine",
    description:
      "Create customer-centric copy using pain → outcome → proof frameworks. Generate hero headlines, pricing sections, and email subject lines for different personas.",
    color: "var(--brand-accent)",
  },
  {
    icon: DollarSign,
    title: "Pricing Psychology",
    description:
      "Build three-tier pricing with anchoring, decoy, and price ending strategies. Increase ARPA by structuring Good/Better/Best tiers backed by behavioral economics.",
    color: "var(--success)",
  },
  {
    icon: FlaskConical,
    title: "A/B Experimentation",
    description:
      "Run trustworthy experiments with automatic SRM detection, MDE calculations, and confidence intervals. Make ship/rollback decisions you can trust.",
    color: "var(--info)",
  },
  {
    icon: BarChart3,
    title: "KPI & ROI Dashboard",
    description:
      "Track conversion, ARPA, churn, and NRR in one view. See per-experiment lift and incremental profit so you connect every brand change to bottom-line impact.",
    color: "var(--error)",
  },
];

// ── Social Proof Data ───────────────────────────────────────────────
const stats = [
  { value: "2,400+", label: "Brands diagnosed" },
  { value: "18%", label: "Avg. conversion lift" },
  { value: "34%", label: "ARPA improvement" },
  { value: "12,000+", label: "Experiments run" },
];

// ── How It Works Steps ──────────────────────────────────────────────
const steps = [
  {
    step: "01",
    title: "Diagnose",
    description:
      "Connect your brand assets. BrandMind analyzes your visual identity, messaging, and pricing against psychological benchmarks and scores your brand 0–100.",
  },
  {
    step: "02",
    title: "Generate Variants",
    description:
      "Get psychologically-informed recommendations for colors, copy, and pricing structures. Each suggestion is grounded in behavioral science, not guesswork.",
  },
  {
    step: "03",
    title: "Experiment",
    description:
      "Launch A/B tests with statistical rigor. BrandMind monitors for sample ratio mismatch, calculates minimum detectable effects, and reports confidence intervals.",
  },
  {
    step: "04",
    title: "Connect to Revenue",
    description:
      "See exactly how each brand change impacts conversion, ARPA, churn, and NRR. Make decisions based on incremental profit, not opinions.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── JSON-LD: FAQ Schema ──────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(faqItems.slice(0, 4))),
        }}
      />

      {/* ══════════════════════════════════════════════════════════════
          HERO SECTION — Answer-first: first 2–3 sentences = value prop
          ══════════════════════════════════════════════════════════════ */}
      <section
        className="section bg-grain"
        style={{
          paddingTop: "6rem",
          paddingBottom: "5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="bg-mesh" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div
            className="flex flex-col items-center text-center"
            style={{ maxWidth: 800, margin: "0 auto" }}
          >
            {/* Badge */}
            <div
              className="animate-fade-in inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: "hsl(var(--brand-primary) / 0.1)",
                color: "hsl(var(--brand-primary))",
                border: "1px solid hsl(var(--brand-primary) / 0.2)",
              }}
            >
              <Sparkles size={14} />
              Brand Psychology ×  Behavioral Science ×  Revenue
            </div>

            {/* H1 — Answer-first: direct statement of what BrandMind does */}
            {/* H1 — Answer-first: direct statement of what BrandMind does */}
            <h1
              className="animate-fade-in-up text-gradient-hero text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6"
            >
              Turn Brand Psychology Into
              <br />
              Measurable Revenue Growth
            </h1>

            {/* Answer-first paragraph */}
            <p
              className="animate-fade-in-up delay-100"
              style={{
                fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
                lineHeight: 1.7,
                color: "hsl(var(--text-secondary))",
                maxWidth: 640,
                marginBottom: "2rem",
              }}
            >
              BrandMind diagnoses your brand&apos;s perception across visual identity,
              messaging, and pricing—then generates psychologically-informed variants
              and runs A/B experiments that connect every change to conversion rate,
              ARPA, and NRR. <strong style={{ color: "hsl(var(--text-primary))" }}>
                Brands using BrandMind see an average 18% conversion lift and 34%
                ARPA improvement.</strong>
            </p>

            {/* CTAs */}
            <div
              className="animate-fade-in-up delay-200 flex flex-wrap items-center justify-center gap-4"
            >
              <Link href="/auth/register" className="btn-primary hover:scale-105 transition-transform duration-300 shadow-lg shadow-indigo-500/25" style={{ padding: "1rem 2.5rem", fontSize: "1.125rem" }}>
                Start Free Diagnostic
                <ArrowRight size={18} />
              </Link>
              <Link href="/pricing" className="btn-secondary hover:scale-105 transition-transform duration-300 backdrop-blur-md" style={{ padding: "1rem 2.5rem", fontSize: "1.125rem" }}>
                View Pricing
              </Link>
            </div>

            {/* Trust Signal */}
            <p
              className="animate-fade-in delay-300 mt-6 text-xs flex items-center gap-1.5"
              style={{ color: "hsl(var(--text-tertiary))" }}
            >
              <Shield size={14} />
              No credit card required · Free plan forever · GDPR compliant
            </p>
          </div>
        </div>
      </section>
      <TrustedBy />
      {/* ══════════════════════════════════════════════════════════════
          SOCIAL PROOF — Stats Bar
          ══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          background: "hsl(var(--bg-secondary))",
          borderTop: "1px solid hsl(var(--border-default))",
          borderBottom: "1px solid hsl(var(--border-default))",
          padding: "2.5rem 0",
        }}
      >
        <div className="container">
          <div
            className="grid gap-6"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              textAlign: "center",
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <div
                  className="text-gradient"
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.2,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="mt-1 text-sm"
                  style={{ color: "hsl(var(--text-tertiary))" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FEATURES — The 6 Core Modules
          ══════════════════════════════════════════════════════════════ */}
      <section className="section" id="features">
        <div className="container">
          <div className="text-center mb-12">
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "1rem",
              }}
            >
              Six Modules. One <span className="text-gradient">Brand OS.</span>
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "hsl(var(--text-secondary))",
                maxWidth: 560,
                margin: "0 auto",
              }}
            >
              Everything you need to diagnose, optimize, experiment, and prove
              the revenue impact of every brand decision.
            </p>
          </div>

          <div
            className="grid gap-6"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            }}
          >
            {features.map((feat, i) => (
              <article
                key={feat.title}
                className={`card animate-fade-in-up delay-${(i + 1) * 100} hover:-translate-y-1 transition-transform duration-300 shadow-2xl hover:shadow-indigo-500/10 backdrop-blur-md`}
                style={{ padding: "2rem", border: "1px solid hsl(var(--border-default) / 0.5)" }}
              >
                <div
                  className="flex items-center justify-center rounded-lg mb-4"
                  style={{
                    width: 48,
                    height: 48,
                    background: `hsl(${feat.color} / 0.1)`,
                  }}
                >
                  <feat.icon
                    size={24}
                    style={{ color: `hsl(${feat.color})` }}
                  />
                </div>
                <h3
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                  }}
                >
                  {feat.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.925rem",
                    lineHeight: 1.65,
                    color: "hsl(var(--text-secondary))",
                  }}
                >
                  {feat.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          HOW IT WORKS — 4 Steps
          ══════════════════════════════════════════════════════════════ */}
      <section
        className="section"
        id="how-it-works"
        style={{ background: "hsl(var(--bg-secondary))" }}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "1rem",
              }}
            >
              How <span className="text-gradient">BrandMind</span> Works
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "hsl(var(--text-secondary))",
                maxWidth: 520,
                margin: "0 auto",
              }}
            >
              From diagnosis to revenue impact in four clear steps.
            </p>
          </div>

          <div className="flex flex-col gap-20">
            {[
              {
                step: "01",
                title: "Diagnose",
                description: "Connect your brand assets. BrandMind analyzes your visual identity, messaging, and pricing against psychological benchmarks and scores your brand 0–100.",
                image: "/screenshots/diagnostic-report.svg",
                alt: "Brand Diagnostic Report"
              },
              {
                step: "02",
                title: "Generate Variants",
                description: "Get psychologically-informed recommendations for colors, copy, and pricing structures. Each suggestion is grounded in behavioral science, not guesswork.",
                image: "/screenshots/color-lab.svg",
                alt: "Color & Shape Lab"
              },
              {
                step: "03",
                title: "Experiment",
                description: "Launch A/B tests with statistical rigor. BrandMind monitors for sample ratio mismatch, calculates minimum detectable effects, and reports confidence intervals.",
                image: "/screenshots/experiments.svg",
                alt: "A/B Experimentation Dashboard"
              },
              {
                step: "04",
                title: "Connect to Revenue",
                description: "See exactly how each brand change impacts conversion, ARPA, churn, and NRR. Make decisions based on incremental profit, not opinions.",
                image: "/screenshots/kpi-dashboard.svg",
                alt: "ROI Dashboard"
              }
            ].map((s, i) => (
              <div
                key={s.step}
                className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${i % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
              >
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="text-gradient font-bold text-lg mb-2 opacity-50">{s.step}</div>
                  <h3 className="text-3xl font-bold mb-4">{s.title}</h3>
                  <p className="text-lg text-secondary leading-relaxed mb-6">
                    {s.description}
                  </p>
                </div>
                <div className={`relative ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-2xl -z-10 rounded-full" />
                  <img
                    src={s.image}
                    alt={s.alt}
                    className="rounded-lg shadow-xl border border-border w-full bg-white/5 backdrop-blur-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Testimonials />

      {/* ══════════════════════════════════════════════════════════════
          WHY BRANDMIND — Differentiators
          ══════════════════════════════════════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div
            className="grid gap-12 items-center"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}
          >
            <div>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  marginBottom: "1.5rem",
                }}
              >
                Not Just <em>What</em> Won.
                <br />
                <span className="text-gradient">Why</span> It Won.
              </h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.7,
                  color: "hsl(var(--text-secondary))",
                  marginBottom: "2rem",
                }}
              >
                Generic A/B testing tools show you which variant performed better.
                BrandMind explains <em>why</em>—by grounding every experiment in
                brand psychology, behavioral economics, and a full-funnel KPI
                framework from perception to profit.
              </p>
              <ul className="flex flex-col gap-3" style={{ listStyle: "none", padding: 0 }}>
                {[
                  "Psychology-grounded hypotheses, not random guesses",
                  "Full KPI funnel: Conversion → ARPA → Churn → NRR → Profit",
                  "Automatic SRM detection and statistical confidence",
                  "Exportable design tokens for immediate implementation",
                  "Multi-tenant: manage portfolios of brands",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: "hsl(var(--text-secondary))" }}
                  >
                    <CheckCircle2
                      size={18}
                      style={{
                        color: "hsl(var(--success))",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Dashboard Hero Screenshot */}
            <div className="relative mt-8 md:mt-0">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-teal-500/20 blur-3xl -z-10" />
              <img
                src="/screenshots/dashboard-hero.svg"
                alt="BrandMind KPI Dashboard showing real-time experiment results"
                className="relative rounded-xl shadow-2xl border border-white/20 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FAQ SECTION (Answer-first, FAQ schema on page load)
          ══════════════════════════════════════════════════════════════ */}
      <section
        className="section"
        id="faq"
        style={{ background: "hsl(var(--bg-secondary))" }}
      >
        <div className="container" style={{ maxWidth: 780 }}>
          <div className="text-center mb-10">
            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "0.75rem",
              }}
            >
              Frequently Asked Questions
            </h2>
            <p style={{ color: "hsl(var(--text-secondary))" }}>
              Quick answers about brand psychology, experiments, and BrandMind.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {faqItems.slice(0, 5).map((faq, i) => (
              <details
                key={i}
                className="card group"
                style={{
                  padding: 0,
                  overflow: "hidden",
                  cursor: "pointer",
                }}
              >
                <summary
                  className="flex items-center justify-between px-6 py-4 text-sm font-semibold"
                  style={{
                    listStyle: "none",
                    userSelect: "none",
                  }}
                >
                  {faq.question}
                  <ChevronRight
                    size={18}
                    style={{
                      color: "hsl(var(--text-tertiary))",
                      transition: "transform var(--transition-fast)",
                      flexShrink: 0,
                    }}
                    className="group-open:rotate-90"
                  />
                </summary>
                <div
                  className="px-6 pb-4 text-sm leading-relaxed"
                  style={{ color: "hsl(var(--text-secondary))" }}
                >
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="btn-secondary text-sm"
            >
              View All FAQs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          CTA SECTION
          ══════════════════════════════════════════════════════════════ */}
      <section className="section" style={{ position: "relative", overflow: "hidden" }}>
        <div className="bg-mesh" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div
            className="text-center"
            style={{
              maxWidth: 640,
              margin: "0 auto",
              padding: "3rem 2rem",
              borderRadius: "var(--radius-xl)",
              background: "linear-gradient(135deg, hsl(var(--brand-primary) / 0.05), hsl(var(--brand-secondary) / 0.05))",
              border: "1px solid hsl(var(--border-default))",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "1rem",
              }}
            >
              Ready to Turn Brand Psychology Into{" "}
              <span className="text-gradient">Revenue?</span>
            </h2>
            <p
              style={{
                color: "hsl(var(--text-secondary))",
                marginBottom: "1.5rem",
                maxWidth: 480,
                margin: "0 auto 1.5rem",
              }}
            >
              Start with a free brand diagnostic. No credit card required.
              See your Brand Psychology Score in under 5 minutes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/auth/register"
                className="btn-accent"
                style={{ padding: "0.875rem 2rem", fontSize: "1rem" }}
              >
                Start Free Diagnostic
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
