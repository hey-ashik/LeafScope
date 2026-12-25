"use client";

import { AlertTriangle, CheckCircle2, Cpu, ShieldCheck, Stethoscope } from "lucide-react";
import { CLASS_LABELS_BN, localizeCropName, UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { ConfidenceGauge } from "./ConfidenceGauge";
import { ProbabilityBars } from "./ProbabilityBars";
import { SEVERITY_STYLES, type PredictionResult } from "./types";

interface ResultPanelProps {
  result: PredictionResult;
}

export function ResultPanel({ result }: ResultPanelProps) {
  const { lang } = useAppContext();
  const t = UI_TEXT[lang];
  const { prediction, details, confidence, scores, low_confidence, meta } = result;
  const style = SEVERITY_STYLES[details.severity] || SEVERITY_STYLES.medium;

  const bnEntry = CLASS_LABELS_BN[prediction];
  const cropLabel = lang === "bn" && bnEntry ? bnEntry.crop : localizeCropName(details.crop, lang);
  const diseaseLabel = lang === "bn" && bnEntry ? bnEntry.disease : details.disease;
  const severityLabel = t.severityLabels[details.severity] ?? details.severity_label;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-xs space-y-6">
      {/* Top diagnosis header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--ink-muted)] bg-[#f1f4f2] px-2 py-0.5 rounded-md">
              {cropLabel}
            </span>
            <span className={`text-xs font-medium border px-2 py-0.5 rounded-md ${style.badge}`}>
              {severityLabel}
            </span>
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
            {diseaseLabel}
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            {t.pathogen}:{" "}
            <span className="font-medium text-[var(--ink)]">{details.pathogen}</span>
          </p>
        </div>

        <ConfidenceGauge confidence={confidence} severity={details.severity} />
      </div>

      {low_confidence && (
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <p>{t.lowConfMsg}</p>
        </div>
      )}

      {/* Summary */}
      <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{details.summary}</p>

      {/* Top 5 probabilities */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-[var(--ink)]">{t.top5Title}</h3>
        <ProbabilityBars scores={scores} />
      </div>

      {/* Guidance columns */}
      {(details.symptoms.length > 0 || details.actions.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--border)]">
          {details.symptoms.length > 0 && (
            <div className="rounded-lg bg-[#f9faf9] border border-[var(--border)] p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
                <Stethoscope className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{t.symptomsTitle}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--ink-muted)]">
                {details.symptoms.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {details.actions.length > 0 && (
            <div className="rounded-lg bg-[#f9faf9] border border-[var(--border)] p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink)]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{t.actionsTitle}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[var(--ink-muted)]">
                {details.actions.map((a) => (
                  <li key={a} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {details.prevention.length > 0 && (
        <div className="rounded-lg bg-[var(--accent-soft)]/50 border border-[#cfe3d8] p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.preventionTitle}</span>
          </div>
          <ul className="space-y-1 text-xs text-[#214533]">
            {details.prevention.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Clean diagnosis summary log */}
      <div className="rounded-lg border border-[var(--border)] bg-[#f9faf9] p-3 text-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Cpu className="w-3.5 h-3.5 text-[var(--accent)]" />
            {meta.architecture}
          </span>
          <span className="font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full text-[11px]">
            Prediction Complete · {meta.inference_ms} ms
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-[11px] text-[var(--ink-muted)]">
          <div>
            <span className="font-medium text-[var(--ink)]">{t.metaInput}:</span>{" "}
            {meta.model_input_size}×{meta.model_input_size} RGB
          </div>
          <div>
            <span className="font-medium text-[var(--ink)]">{t.metaOriginal}:</span>{" "}
            {meta.original_size.width}×{meta.original_size.height}
          </div>
          <div>
            <span className="font-medium text-[var(--ink)]">{t.metaTime}:</span>{" "}
            {meta.inference_ms} ms
          </div>
        </div>
      </div>
    </div>
  );
}
