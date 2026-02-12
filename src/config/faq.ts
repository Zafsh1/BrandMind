// config/faq.ts — FAQ data for FAQPage schema and /faq page

import type { FAQItem } from "@/lib/seo";

export const faqItems: FAQItem[] = [
    {
        question: "What is BrandMind?",
        answer:
            "BrandMind is a brand psychology platform that diagnoses your brand's perception across visual identity, messaging, and pricing—then generates psychologically‑informed variants and runs trustworthy A/B experiments to connect changes to real KPIs like conversion rate, ARPA, churn, and NRR.",
    },
    {
        question: "How does BrandMind use color psychology?",
        answer:
            "BrandMind's Color & Shape Lab analyzes your current palette against psychological principles (warmth, trust, urgency) and generates WCAG‑AA accessible palettes using the 60‑30‑10 rule. It outputs exportable design tokens as Tailwind config snippets so your team can implement instantly.",
    },
    {
        question: "What kind of experiments can I run?",
        answer:
            "You can run A/B experiments on any brand element—headlines, pricing structures, color palettes, CTAs. Each experiment includes automatic sample ratio mismatch (SRM) detection, minimum detectable effect (MDE) calculations, and statistical confidence intervals so you can make reliable ship/rollback decisions.",
    },
    {
        question: "How does BrandMind's pricing psychology engine work?",
        answer:
            "The Pricing Psychology Engine helps you build three‑tier pricing tables using anchoring, decoy, and price ending strategies backed by behavioral economics research. It suggests optimal Good/Better/Best structures and generates visual pricing layouts with psychological highlight cues.",
    },
    {
        question: "Is BrandMind suitable for agencies managing multiple brands?",
        answer:
            "Yes. BrandMind is multi‑tenant by design. On the Growth plan you can manage 5 brands and on Enterprise you get unlimited brands, each with its own diagnostic history, experiment log, and KPI dashboard. Team collaboration features let multiple stakeholders participate.",
    },
    {
        question: "What KPIs does BrandMind track?",
        answer:
            "BrandMind tracks conversion rate (signup and checkout), average revenue per account (ARPA), churn rate, net revenue retention (NRR), and computes incremental profit approximations for each experiment so you can tie brand changes to bottom‑line impact.",
    },
    {
        question: "Do I need a developer to use BrandMind?",
        answer:
            "No. BrandMind is designed for marketing, brand, and product teams. The onboarding wizard, visual labs, and messaging engine use intuitive interfaces. When you're ready to implement, BrandMind exports design tokens and code snippets your dev team can drop into any codebase.",
    },
    {
        question: "How is BrandMind different from generic A/B testing tools?",
        answer:
            "Generic A/B testing tools tell you which variant won. BrandMind tells you why—by grounding experiments in brand psychology principles (color psychology, messaging frameworks, pricing behavioral economics) and connecting each change to the full KPI funnel from perception to revenue.",
    },
];
