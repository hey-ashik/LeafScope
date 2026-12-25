"use client";

import { useState } from "react";
import { DISEASE_GUIDE_ITEMS } from "@/data/diseases";
import { CLASS_LABELS_BN, localizeCropName, UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { SEVERITY_STYLES } from "./types";

const CROPS = ["All", "Bell Pepper", "Potato", "Tomato"] as const;

export function DiseaseGuide() {
  const { lang } = useAppContext();
  const t = UI_TEXT[lang];
  const [selectedCrop, setSelectedCrop] = useState<(typeof CROPS)[number]>("All");

  const filtered =
    selectedCrop === "All"
      ? DISEASE_GUIDE_ITEMS
      : DISEASE_GUIDE_ITEMS.filter((item) => item.crop === selectedCrop);

  const cropBtnLabel = (crop: (typeof CROPS)[number]) => {
    if (crop === "All") return t.filterAll;
    if (crop === "Bell Pepper") return t.filterPepper;
    if (crop === "Potato") return t.filterPotato;
    return t.filterTomato;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
            {t.guideTitle}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            {t.guideSub}{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
              emmarex/plantdisease
            </code>{" "}
            {t.guideSubEnd}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CROPS.map((crop) => (
            <button
              key={crop}
              type="button"
              onClick={() => setSelectedCrop(crop)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                selectedCrop === crop
                  ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                  : "bg-white text-[var(--ink-muted)] border-[var(--border)] hover:border-[var(--accent)]/50"
              }`}
            >
              {cropBtnLabel(crop)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const style = SEVERITY_STYLES[item.severity];
          const bn = CLASS_LABELS_BN[item.label];
          const title = lang === "bn" && bn ? bn.disease : item.name;
          const cropLabel = localizeCropName(item.crop, lang);
          const sevLabel = t.severityLabels[item.severity] ?? item.severity_label;

          return (
            <article
              key={item.label}
              className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-xs flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                    {cropLabel}
                  </span>
                  <h2 className="text-sm font-semibold text-[var(--ink)] mt-0.5">
                    {title}
                  </h2>
                </div>
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-md border shrink-0 ${style.badge}`}>
                  {sevLabel}
                </span>
              </div>

              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                {item.summary}
              </p>

              <div className="text-[11px] text-[var(--ink-muted)]">
                <span className="font-medium text-[var(--ink)]">{t.pathogen}:</span>{" "}
                {item.pathogen}
              </div>

              <ul className="space-y-1 text-xs text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]">
                {item.symptoms.map((sym) => (
                  <li key={sym} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] text-[#214533] bg-[var(--accent-soft)]/50 rounded-lg p-2.5 mt-auto">
                <span className="font-semibold">{t.guideAction}:</span> {item.management}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
