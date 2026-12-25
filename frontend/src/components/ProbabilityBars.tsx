"use client";

import { localizeClassShort } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { SEVERITY_STYLES, type ScoreItem } from "./types";

interface ProbabilityBarsProps {
  scores: ScoreItem[];
}

export function ProbabilityBars({ scores }: ProbabilityBarsProps) {
  const { lang } = useAppContext();

  return (
    <div className="space-y-3">
      {scores.map((item, idx) => {
        const style = SEVERITY_STYLES[item.severity] || SEVERITY_STYLES.medium;
        const fallback = item.short_name || item.label.replace(/___/g, " — ").replace(/_/g, " ");
        const displayName = localizeClassShort(item.label, fallback, lang);
        const width = Math.max(1.5, Math.min(100, item.probability));

        return (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                <span className={`truncate ${idx === 0 ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-muted)]"}`}>
                  {displayName}
                </span>
              </div>
              <span className={`tabular-nums shrink-0 ${idx === 0 ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-muted)]"}`}>
                {item.probability.toFixed(2)}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#eef2ef] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${idx === 0 ? style.bar : "bg-slate-300"}`}
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
