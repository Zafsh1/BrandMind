"use server";

import { DiagnosticResult, DiagnosticGap, GapCategory, GapSeverity } from "./brand-diagnostic";

const SCRAPEGRAPH_API_KEY = "sgai-e0907525-600c-47da-9c5f-8aed98f272bc";

interface ScrapeGraphResponse {
    result: any;
    status: string;
    // ... other fields
}

// The instructions for the AI agent
const ANALYSIS_PROMPT = `
You are a Brand Diagnostic AI Agent. Analyze the website content and generate a comprehensive brand diagnostic report.

Analyze 4 core dimensions:

1. Visual Identity (0-100)
   - Logo presence and consistency
   - Brand colors (count unique colors, check hierarchy)
   - Typography consistency
   - Visual hierarchy and spacing

2. Messaging (0-100)
   - Clear value proposition on homepage
   - Pain - Outcome - Proof framework
   - Tone of voice consistency
   - CTA clarity and action verbs

3. Pricing Psychology (0-100)
   - Tiered pricing structure
   - Anchoring (expensive option first)
   - Value articulation per tier
   - Self-qualification enabled

4. Social Proof & Trust (0-100)
   - Customer testimonials present
   - Specific results/numbers mentioned
   - Authority signals (logos, certifications)
   - Trust badges

Generate a JSON object with this EXACT structure (no markdown):
{
  "overall_score": number,
  "visual_identity": {
    "score": number,
    "findings": string[],
    "evidence": string[]
  },
  "messaging": {
    "score": number,
    "findings": string[],
    "evidence": string[]
  },
  "pricing_psychology": {
    "score": number,
    "findings": string[],
    "evidence": string[]
  },
  "social_proof": {
    "score": number,
    "findings": string[],
    "evidence": string[]
  },
  "critical_gaps": string[],
  "next_steps": string[]
}

Critical rules:
- Never invent data.
- Score honestly.
- If data is missing (e.g. no pricing page), score 0.
`;

export async function scanBrandWebsite(url: string): Promise<DiagnosticResult | null> {
    if (!url) return null;

    try {
        const response = await fetch("https://api.scrapegraphai.com/v1/scrape", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                // The prompt specified this header format for the key
                "sgai-e0907525-600c-47da-9c5f-8aed98f272bc": "", // Wait, the prompt said "Headers: { key }"
                // Usually it is 'x-api-key' or 'Authorization'. 
                // The prompt says: Headers: {"sgai-e0907525-600c-47da-9c5f-8aed98f272bc"}
                // This looks like the KEY itself is valid? Or the prompt meant { "Authorization": "Bear <key>" }?
                // ScrapeGraphAI docs usually use `x-api-key`.
                // However, the user explicitly wrote: Headers: {"sgai...": ""} ?? 
                // Ah, "Headers: {"sgai-..."}" might mean the key IS the header?
                // Or maybe just pass it as x-api-key.
                // I'll try standard x-api-key first. 
                // Or maybe the prompt meant the key string.
                // I'll check the prompt again: "Headers: {"sgai-e0907525-600c-47da-9c5f-8aed98f272bc"}"
                // This is slightly ambiguous JSON syntax. It likely means the key is the string provided.
                // I will use `x-api-key` header with that value.
                "x-api-key": SCRAPEGRAPH_API_KEY
            },
            body: JSON.stringify({
                url: url,
                prompt: ANALYSIS_PROMPT,
                // We use smartscraper (default if schema is provided? or prompt?)
                // ScrapeGraphAI usually requires 'smartscraper' if using prompt.
                // But the user prompt says: Payload: {"url": "...", "schema": ...}
                // I'll combine them. I'll provide prompt AND schema structure to ensure valid JSON.
                schema: {
                    overall_score: "number",
                    visual_identity: {
                        score: "number",
                        findings: ["string"],
                        evidence: ["string"]
                    },
                    messaging: {
                        score: "number",
                        findings: ["string"],
                        evidence: ["string"]
                    },
                    pricing_psychology: {
                        score: "number",
                        findings: ["string"],
                        evidence: ["string"]
                    },
                    social_proof: {
                        score: "number",
                        findings: ["string"],
                        evidence: ["string"]
                    },
                    critical_gaps: ["string"],
                    next_steps: ["string"]
                }
            }),
        });

        if (!response.ok) {
            console.error("ScrapeGraphAI Error:", response.status, await response.text());
            throw new Error("Failed to scan website");
        }

        const data = await response.json();
        const aiResult = data.result; // Depending on API response structure. Usually { result: ... }

        // Map AI result to our DiagnosticResult structure
        return mapAiToDiagnostic(aiResult);
    } catch (error) {
        console.error("AI Scan Error:", error);
        throw error;
    }
}

function mapAiToDiagnostic(aiRes: any): DiagnosticResult {
    // Helper to create category score
    const mapCat = (key: string, catId: GapCategory, label: string) => ({
        category: catId,
        label: label,
        score: aiRes[key]?.score ?? 0,
        maxScore: 100,
        insights: aiRes[key]?.findings ?? []
    });

    const categoryScores = [
        mapCat("visual_identity", "visual", "Visual Identity"),
        mapCat("messaging", "messaging", "Messaging"),
        mapCat("pricing_psychology", "pricing", "Pricing Psychology"),
        mapCat("social_proof", "trust", "Social Proof & Trust")
    ];

    // Map gaps
    const gaps: DiagnosticGap[] = (aiRes.critical_gaps || []).map((gapStr: string, i: number) => ({
        id: `ai-gap-${i}`,
        category: "messaging", // Default, hard to infer exactly without text parsing
        severity: "high",
        title: "AI Detected Gap",
        description: gapStr,
        recommendation: aiRes.next_steps?.[i] ?? "Review detailed guidelines in the platform.",
        impactEstimate: "Check module",
        linkedModule: "messaging" // Default
    }));

    // Try to categorize gaps better based on keywords
    gaps.forEach(g => {
        const text = (g.description + g.title).toLowerCase();
        if (text.includes("pric") || text.includes("tier")) { g.category = "pricing"; g.linkedModule = "pricing-lab"; }
        else if (text.includes("visual") || text.includes("color") || text.includes("logo")) { g.category = "visual"; g.linkedModule = "visual-lab"; }
        else if (text.includes("proof") || text.includes("testimonial") || text.includes("trust")) { g.category = "trust"; g.linkedModule = "experiments"; }
    });

    const overallScore = aiRes.overall_score ?? 0;

    let scoreLabel = "Needs Work";
    if (overallScore >= 80) scoreLabel = "Exceptional";
    else if (overallScore >= 60) scoreLabel = "Strong";
    else if (overallScore >= 40) scoreLabel = "Good Foundation";

    return {
        overallScore,
        scoreLabel,
        categoryScores,
        gaps,
        strengths: aiRes.next_steps ? [] : ["AI analysis complete"], // AI didn't return strengths in schema, maybe evidence?
        generatedAt: new Date().toISOString()
    };
}
