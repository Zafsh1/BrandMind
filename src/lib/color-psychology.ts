// lib/color-psychology.ts — Color science, psychology mappings, and contrast utilities
// Pure TypeScript — no React, no DOM, no external deps

import type { Industry } from "@/types";

// ═══════════════════════════════════════════════════════════════════════
//  Core Types
// ═══════════════════════════════════════════════════════════════════════

export type Emotion = "trust" | "excitement" | "luxury" | "calm" | "innovation";

export interface HSL {
    h: number; // 0-360
    s: number; // 0-100
    l: number; // 0-100
}

export interface RGB {
    r: number; // 0-255
    g: number; // 0-255
    b: number; // 0-255
}

export interface BrandColor {
    hex: string;
    hsl: HSL;
    rgb: RGB;
    label: string;         // "Primary 60%", "Secondary 30%", "Accent 10%"
    role: "base" | "secondary" | "accent";
    percentage: number;    // 60 | 30 | 10
    psychNote: string;     // e.g. "Blue evokes trust and reliability"
}

export interface ContrastCheck {
    foregroundHex: string;
    backgroundHex: string;
    ratio: number;
    wcagAA: boolean;       // ≥ 4.5:1 normal text
    wcagAALarge: boolean;  // ≥ 3:1 large text / UI components
    wcagAAA: boolean;      // ≥ 7:1 normal text
    grade: "Pass" | "AA" | "AAA" | "Fail";
}

export type ShapeBias = "rounded" | "sharp" | "mixed";

export interface ShapeGuidance {
    bias: ShapeBias;
    radiusToken: string;   // e.g. "12px" or "2px"
    reasoning: string;
    tips: string[];
}

export interface PaletteResult {
    colors: [BrandColor, BrandColor, BrandColor]; // [base, secondary, accent]
    contrasts: ContrastCheck[];
    shapeGuidance: ShapeGuidance;
    emotion: Emotion;
    industry: Industry | "";
    tailwindSnippet: string;
}

// ═══════════════════════════════════════════════════════════════════════
//  Color Conversion Utilities
// ═══════════════════════════════════════════════════════════════════════

export function hslToRgb(hsl: HSL): RGB {
    const h = hsl.h / 360;
    const s = hsl.s / 100;
    const l = hsl.l / 100;

    if (s === 0) {
        const v = Math.round(l * 255);
        return { r: v, g: v, b: v };
    }

    const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    return {
        r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
        g: Math.round(hue2rgb(p, q, h) * 255),
        b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
    };
}

export function rgbToHex(rgb: RGB): string {
    const toHex = (n: number) => n.toString(16).padStart(2, "0");
    return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function hexToRgb(hex: string): RGB {
    const clean = hex.replace("#", "");
    return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16),
    };
}

export function hslToHex(hsl: HSL): string {
    return rgbToHex(hslToRgb(hsl));
}

export function hslToString(hsl: HSL): string {
    return `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`;
}

// ═══════════════════════════════════════════════════════════════════════
//  WCAG Contrast Ratio (WCAG 2.1 algorithm)
// ═══════════════════════════════════════════════════════════════════════

/** Relative luminance per WCAG 2.1 */
export function relativeLuminance(rgb: RGB): number {
    const [rs, gs, bs] = [rgb.r / 255, rgb.g / 255, rgb.b / 255].map((c) =>
        c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    );
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/** Contrast ratio between two hex colors */
export function contrastRatio(hex1: string, hex2: string): number {
    const l1 = relativeLuminance(hexToRgb(hex1));
    const l2 = relativeLuminance(hexToRgb(hex2));
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
}

/** Full contrast check with WCAG grading */
export function checkContrast(foreground: string, background: string): ContrastCheck {
    const ratio = contrastRatio(foreground, background);
    const wcagAALarge = ratio >= 3;
    const wcagAA = ratio >= 4.5;
    const wcagAAA = ratio >= 7;

    let grade: ContrastCheck["grade"] = "Fail";
    if (wcagAAA) grade = "AAA";
    else if (wcagAA) grade = "AA";
    else if (wcagAALarge) grade = "Pass";

    return {
        foregroundHex: foreground,
        backgroundHex: background,
        ratio: Math.round(ratio * 100) / 100,
        wcagAA,
        wcagAALarge,
        wcagAAA,
        grade,
    };
}

// ═══════════════════════════════════════════════════════════════════════
//  Emotion → Color Psychology Mapping
// ═══════════════════════════════════════════════════════════════════════

interface EmotionColorProfile {
    hueRanges: [number, number][];   // Suitable hue windows
    saturation: [number, number];    // min-max saturation
    lightness: [number, number];     // min-max for base
    psychDescription: string;
    accentHueShift: number;          // How far to shift for accent
    secondaryHueShift: number;       // How far to shift for secondary
}

const EMOTION_PROFILES: Record<Emotion, EmotionColorProfile> = {
    trust: {
        hueRanges: [[200, 230], [190, 210]],
        saturation: [55, 78],
        lightness: [38, 52],
        psychDescription: "Blue tones signal reliability, security, and professional competence",
        accentHueShift: 150,
        secondaryHueShift: 30,
    },
    excitement: {
        hueRanges: [[0, 20], [345, 360]],
        saturation: [72, 90],
        lightness: [45, 56],
        psychDescription: "Warm reds and oranges trigger urgency, energy, and emotional arousal",
        accentHueShift: 45,
        secondaryHueShift: 25,
    },
    luxury: {
        hueRanges: [[265, 290], [38, 48]],
        saturation: [35, 65],
        lightness: [22, 40],
        psychDescription: "Deep purples and gold tones create perceptions of exclusivity and premium quality",
        accentHueShift: -225,
        secondaryHueShift: 180,
    },
    calm: {
        hueRanges: [[140, 175], [200, 220]],
        saturation: [35, 58],
        lightness: [48, 62],
        psychDescription: "Cool greens and soft blues reduce cognitive load and evoke natural tranquility",
        accentHueShift: 60,
        secondaryHueShift: 40,
    },
    innovation: {
        hueRanges: [[250, 275], [175, 200]],
        saturation: [65, 88],
        lightness: [50, 62],
        psychDescription: "Electric indigos and teals signal forward-thinking technology and disruption",
        accentHueShift: -80,
        secondaryHueShift: 140,
    },
};

const EMOTION_LABELS: Record<Emotion, string> = {
    trust: "Trust & Reliability",
    excitement: "Excitement & Energy",
    luxury: "Luxury & Premium",
    calm: "Calm & Serenity",
    innovation: "Innovation & Future",
};

export { EMOTION_LABELS };

// Industry-specific hue adjustments
const INDUSTRY_HUE_BIAS: Partial<Record<Industry, number>> = {
    fintech: 210,
    healthtech: 155,
    edtech: 225,
    saas: 245,
    ecommerce: 15,
    agency: 280,
    media: 340,
    consumer_apps: 190,
    marketplace: 165,
};

// ═══════════════════════════════════════════════════════════════════════
//  Palette Generation
// ═══════════════════════════════════════════════════════════════════════

function pickHue(emotion: Emotion, industry: Industry | ""): number {
    const profile = EMOTION_PROFILES[emotion];
    const range = profile.hueRanges[0];
    // Base hue from emotion range midpoint
    let hue = (range[0] + range[1]) / 2;

    // Nudge toward industry's natural hue (30% influence)
    if (industry && INDUSTRY_HUE_BIAS[industry] !== undefined) {
        const bias = INDUSTRY_HUE_BIAS[industry]!;
        // Smallest angular difference
        let diff = bias - hue;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        hue += diff * 0.3;
    }

    // Normalize to 0-360
    return ((hue % 360) + 360) % 360;
}

function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

// Ensure text on a color has good enough contrast by lightening/darkening
function ensureReadable(bg: HSL): HSL {
    // Return a text color (white or dark) that works on this background
    const bgHex = hslToHex(bg);
    const whiteRatio = contrastRatio("#ffffff", bgHex);
    const darkRatio = contrastRatio("#1a1a2e", bgHex);
    return whiteRatio > darkRatio ? { h: 0, s: 0, l: 100 } : { h: 220, s: 22, l: 8 };
}

function psychNoteForHue(h: number): string {
    const normalized = ((h % 360) + 360) % 360;
    if (normalized < 30 || normalized >= 345) return "Red evokes urgency, passion, and appetite — powerful for CTAs";
    if (normalized < 60) return "Orange blends energy with approachability — great for conversion triggers";
    if (normalized < 75) return "Yellow signals optimism and attention — use sparingly for contrast";
    if (normalized < 150) return "Green conveys growth, health, and harmony — natural trust builder";
    if (normalized < 195) return "Teal combines calm with innovation — modern and distinctive";
    if (normalized < 250) return "Blue evokes trust, stability, and professionalism — the most universally safe";
    if (normalized < 290) return "Purple signals creativity, luxury, and wisdom — premium positioning";
    if (normalized < 345) return "Magenta/pink triggers playfulness and boldness — distinct in B2B";
    return "Neutral hue — versatile but may lack emotional punch";
}

export function generatePalette(emotion: Emotion, industry: Industry | ""): PaletteResult {
    const profile = EMOTION_PROFILES[emotion];
    const baseHue = pickHue(emotion, industry);

    // ── Base color (60%) ─────────────────────────────────────────
    const baseSat = (profile.saturation[0] + profile.saturation[1]) / 2;
    const baseLit = (profile.lightness[0] + profile.lightness[1]) / 2;
    const baseHSL: HSL = {
        h: Math.round(baseHue),
        s: Math.round(baseSat),
        l: Math.round(baseLit),
    };

    // ── Secondary color (30%) — analogous shift ──────────────────
    const secHue = ((baseHue + profile.secondaryHueShift) % 360 + 360) % 360;
    const secondaryHSL: HSL = {
        h: Math.round(secHue),
        s: Math.round(clamp(baseSat - 8, 30, 85)),
        l: Math.round(clamp(baseLit + 12, 40, 72)),
    };

    // ── Accent color (10%) — complementary-ish shift ─────────────
    const accHue = ((baseHue + profile.accentHueShift) % 360 + 360) % 360;
    const accentHSL: HSL = {
        h: Math.round(accHue),
        s: Math.round(clamp(baseSat + 12, 55, 95)),
        l: Math.round(clamp(baseLit + 5, 42, 60)),
    };

    const colors: [BrandColor, BrandColor, BrandColor] = [
        {
            hex: hslToHex(baseHSL),
            hsl: baseHSL,
            rgb: hslToRgb(baseHSL),
            label: "Primary (60%)",
            role: "base",
            percentage: 60,
            psychNote: profile.psychDescription,
        },
        {
            hex: hslToHex(secondaryHSL),
            hsl: secondaryHSL,
            rgb: hslToRgb(secondaryHSL),
            label: "Secondary (30%)",
            role: "secondary",
            percentage: 30,
            psychNote: psychNoteForHue(secHue),
        },
        {
            hex: hslToHex(accentHSL),
            hsl: accentHSL,
            rgb: hslToRgb(accentHSL),
            label: "Accent (10%)",
            role: "accent",
            percentage: 10,
            psychNote: psychNoteForHue(accHue),
        },
    ];

    // ── Contrast Checks ─────────────────────────────────────────
    const whiteBg = "#ffffff";
    const darkBg = "#111827";

    const contrasts: ContrastCheck[] = [
        // Each palette color on white
        checkContrast(colors[0].hex, whiteBg),
        checkContrast(colors[1].hex, whiteBg),
        checkContrast(colors[2].hex, whiteBg),
        // Each palette color on dark
        checkContrast(colors[0].hex, darkBg),
        checkContrast(colors[1].hex, darkBg),
        checkContrast(colors[2].hex, darkBg),
        // White text on each palette color
        checkContrast(whiteBg, colors[0].hex),
        checkContrast(whiteBg, colors[1].hex),
        checkContrast(whiteBg, colors[2].hex),
        // Dark text on each palette color
        checkContrast(darkBg, colors[0].hex),
        checkContrast(darkBg, colors[1].hex),
        checkContrast(darkBg, colors[2].hex),
    ];

    // ── Shape Guidance ──────────────────────────────────────────
    const shapeGuidance = getShapeGuidance(emotion, industry);

    // ── Tailwind Snippet ────────────────────────────────────────
    const tailwindSnippet = generateTailwindSnippet(colors);

    return {
        colors,
        contrasts,
        shapeGuidance,
        emotion,
        industry,
        tailwindSnippet,
    };
}

// ═══════════════════════════════════════════════════════════════════════
//  Shape Psychology
// ═══════════════════════════════════════════════════════════════════════

export function getShapeGuidance(emotion: Emotion, industry: Industry | ""): ShapeGuidance {
    // Emotion tendencies
    const emotionBias: Record<Emotion, ShapeBias> = {
        trust: "rounded",
        excitement: "sharp",
        luxury: "sharp",
        calm: "rounded",
        innovation: "mixed",
    };

    // Industry tendencies
    const industryBias: Partial<Record<Industry, ShapeBias>> = {
        fintech: "sharp",
        healthtech: "rounded",
        edtech: "rounded",
        saas: "mixed",
        ecommerce: "rounded",
        agency: "mixed",
        media: "sharp",
        consumer_apps: "rounded",
        marketplace: "rounded",
    };

    const eBias = emotionBias[emotion];
    const iBias = industry ? (industryBias[industry] ?? "mixed") : "mixed";

    // Resolve
    let bias: ShapeBias;
    if (eBias === iBias) bias = eBias;
    else if (eBias === "mixed" || iBias === "mixed") bias = eBias === "mixed" ? iBias : eBias;
    else bias = "mixed";

    const configs: Record<ShapeBias, Omit<ShapeGuidance, "bias">> = {
        rounded: {
            radiusToken: "12px",
            reasoning:
                "Rounded shapes activate approach motivation in the brain. Curves feel safe, friendly, and organic — they lower perceived risk and make interfaces feel more inviting.",
            tips: [
                "Use border-radius of 12–16px for cards and containers",
                "Round button corners fully (pill shape) for primary CTAs",
                "Prefer circular avatars and soft icon styles",
                "Avoid sharp 90° corners — they subconsciously signal danger",
            ],
        },
        sharp: {
            radiusToken: "4px",
            reasoning:
                "Angular shapes convey precision, authority, and sophistication. Straight lines and minimal radii signal professionalism and high-end craftsmanship.",
            tips: [
                "Use border-radius of 2–4px for a precise, editorial feel",
                "Prefer rectangular buttons with minimal radius",
                "Use geometric icon styles (outlined, not filled)",
                "Sharp dividers and grid lines reinforce structure",
            ],
        },
        mixed: {
            radiusToken: "8px",
            reasoning:
                "Blending rounded and angular elements creates a modern, balanced aesthetic — approachable yet professional. This works well for brands bridging consumer warmth with B2B credibility.",
            tips: [
                "Use 8px radius for cards — rounded enough for warmth, sharp enough for credibility",
                "Round primary CTAs (pill) but keep secondary actions squared",
                "Mix filled and outlined icons to create visual hierarchy",
                "Use sharp section dividers with rounded content containers",
            ],
        },
    };

    return { bias, ...configs[bias] };
}

// ═══════════════════════════════════════════════════════════════════════
//  Tailwind Config Export
// ═══════════════════════════════════════════════════════════════════════

function generateTailwindSnippet(colors: [BrandColor, BrandColor, BrandColor]): string {
    const [base, secondary, accent] = colors;
    return `// tailwind.config.ts — extend theme.colors
{
  theme: {
    extend: {
      colors: {
        brand: {
          base: "${base.hex}",
          "base-light": "${hslToHex({ ...base.hsl, l: Math.min(base.hsl.l + 15, 90) })}",
          "base-dark": "${hslToHex({ ...base.hsl, l: Math.max(base.hsl.l - 12, 10) })}",
          secondary: "${secondary.hex}",
          "secondary-light": "${hslToHex({ ...secondary.hsl, l: Math.min(secondary.hsl.l + 15, 90) })}",
          accent: "${accent.hex}",
          "accent-light": "${hslToHex({ ...accent.hsl, l: Math.min(accent.hsl.l + 12, 85) })}",
        },
      },
    },
  },
}`;
}

// ═══════════════════════════════════════════════════════════════════════
//  Exports for external use
// ═══════════════════════════════════════════════════════════════════════

export const ALL_EMOTIONS: { value: Emotion; label: string; icon: string }[] = [
    { value: "trust", label: "Trust & Reliability", icon: "🛡️" },
    { value: "excitement", label: "Excitement & Energy", icon: "⚡" },
    { value: "luxury", label: "Luxury & Premium", icon: "💎" },
    { value: "calm", label: "Calm & Serenity", icon: "🌿" },
    { value: "innovation", label: "Innovation & Future", icon: "🚀" },
];
