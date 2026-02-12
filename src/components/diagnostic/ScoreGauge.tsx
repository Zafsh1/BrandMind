// components/diagnostic/ScoreGauge.tsx — Animated circular score gauge
"use client";

import { useEffect, useState } from "react";

interface ScoreGaugeProps {
    score: number;
    label: string;
    size?: number;
}

export function ScoreGauge({ score, label, size = 180 }: ScoreGaugeProps) {
    const [animatedScore, setAnimatedScore] = useState(0);

    useEffect(() => {
        let frame: number;
        const duration = 1200;
        const start = performance.now();

        function animate(now: number) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setAnimatedScore(Math.round(score * eased));
            if (progress < 1) frame = requestAnimationFrame(animate);
        }

        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [score]);

    const strokeWidth = 10;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (animatedScore / 100) * circumference;

    // Color based on score
    let scoreColor: string;
    if (score >= 80) scoreColor = "hsl(var(--success))";
    else if (score >= 60) scoreColor = "hsl(var(--brand-primary))";
    else if (score >= 40) scoreColor = "hsl(var(--warning))";
    else scoreColor = "hsl(var(--error))";

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative" style={{ width: size, height: size }}>
                <svg
                    width={size}
                    height={size}
                    className="transform -rotate-90"
                    aria-hidden="true"
                >
                    {/* Background track */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="hsl(var(--border-default))"
                        strokeWidth={strokeWidth}
                    />
                    {/* Score arc */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={scoreColor}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        style={{ transition: "stroke-dashoffset 100ms ease-out" }}
                    />
                </svg>
                {/* Center text */}
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center"
                    role="img"
                    aria-label={`Brand Psychology Score: ${score} out of 100. ${label}`}
                >
                    <span
                        style={{
                            fontSize: size * 0.26,
                            fontWeight: 800,
                            letterSpacing: "-0.04em",
                            lineHeight: 1,
                            color: scoreColor,
                        }}
                    >
                        {animatedScore}
                    </span>
                    <span
                        className="text-xs font-medium"
                        style={{ color: "hsl(var(--text-tertiary))", marginTop: 2 }}
                    >
                        / 100
                    </span>
                </div>
            </div>
            <span
                className="text-sm font-semibold px-3 py-1 rounded-full"
                style={{
                    background: `${scoreColor}15`,
                    color: scoreColor,
                }}
            >
                {label}
            </span>
        </div>
    );
}
