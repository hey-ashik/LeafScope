"use client";

import { UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { SEVERITY_STYLES, type Severity } from "./types";

interface ConfidenceGaugeProps {
  confidence: number;
  severity: Severity;
}

export function ConfidenceGauge({ confidence, severity }: ConfidenceGaugeProps) {
  const { lang } = useAppContext();
  const t = UI_TEXT[lang];
  const clamped = Math.max(0, Math.min(100, confidence));
  const size = 96;
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const color = SEVERITY_STYLES[severity].ring;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5ebe7"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-semibold tabular-nums text-[var(--ink)]">
          {clamped.toFixed(1)}%
        </span>
        <span className="text-[10px] text-[var(--ink-muted)] font-medium">
          {t.confidence}
        </span>
      </div>
    </div>
  );
}
