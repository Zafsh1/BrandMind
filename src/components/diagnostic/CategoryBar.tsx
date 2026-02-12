// components/diagnostic/CategoryBar.tsx — Horizontal score bar for a single category
"use client";

import { useEffect, useState } from "react";
import type { CategoryScore } from "@/lib/brand-diagnostic";
import { CATEGORY_COLORS } from "@/lib/brand-diagnostic";

interface CategoryBarProps {
    category: CategoryScore;
    delay?: number;
}

export function CategoryBar({ category, delay = 0 }: CategoryBarProps) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setWidth(category.score), delay + 200);
        return () => clearTimeout(timer);
    }, [category.score, delay]);

    const color = CATEGORY_COLORS[category.category];

    // Pick best insight
    const topInsight = category.insights[0] ?? "";

    return (
        <div className="animate-fade-in-up" style={{ animationDelay: `${delay}ms` }}>
            <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-semibold" style={{ color: "hsl(var(--text-primary))" }}>
                    {category.label}
                </span>
                <span className="text-sm font-bold" style={{ color: `hsl(${color})` }}>
                    {category.score}
                    <span className="font-normal text-xs" style={{ color: "hsl(var(--text-tertiary))" }}>
                        /100
                    </span>
                </span>
            </div>
            <div
                className="rounded-full overflow-hidden mb-1.5"
                style={{ height: 8, background: "hsl(var(--border-default))" }}
            >
                <div
                    className="h-full rounded-full"
                    style={{
                        width: `${width}%`,
                        background: `hsl(${color})`,
                        transition: "width 800ms cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                />
            </div>
            {topInsight && (
                <p
                    className="text-xs"
                    style={{ color: "hsl(var(--text-tertiary))", lineHeight: 1.5 }}
                >
                    {topInsight}
                </p>
            )}
        </div>
    );
}
