"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, ArrowRight, Cpu, FlaskConical, Layers, Leaf } from "lucide-react";
import Link from "next/link";
import { useAppContext } from "@/components/AppContext";
import { ImageUploader } from "@/components/ImageUploader";
import { ResultPanel } from "@/components/ResultPanel";
import { API_URL, type HistoryEntry, type PredictionResult } from "@/components/types";
import { UI_TEXT } from "@/data/translations";

const STORAGE_KEY = "leafscope_history_v1";

function saveToHistory(result: PredictionResult) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const prev: HistoryEntry[] = raw ? JSON.parse(raw) : [];
    const next: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      filename: result.meta.filename,
      prediction: result.prediction,
      short_name: result.details.short_name,
      crop: result.details.crop,
      confidence: result.confidence,
      severity: result.details.severity,
      inference_ms: result.meta.inference_ms,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([next, ...prev].slice(0, 30)));
  } catch {
    // ignore storage errors
  }
}

export default function HomePage() {
  const { lang, pendingSampleFile, setPendingSampleFile } = useAppContext();
  const t = UI_TEXT[lang];

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const runPredict = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        body: formData,
      });
      const rawText = await res.text();
      let payload: PredictionResult & { detail?: string };
      try {
        payload = JSON.parse(rawText);
      } catch {
        throw new Error(
          rawText?.trim() || `Server returned HTTP ${res.status} with non-JSON response.`
        );
      }

      if (!res.ok) {
        throw new Error(payload?.detail || `Server returned HTTP ${res.status}`);
      }

      setResult(payload as PredictionResult);
      saveToHistory(payload as PredictionResult);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Could not reach the local Flask API backend.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSelectFile = useCallback(
    (file: File, autoAnalyze = false) => {
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(file);
      });
      setSelectedFile(file);
      setResult(null);
      setError(null);
      if (autoAnalyze) {
        void runPredict(file);
      }
    },
    [runPredict]
  );

  // Pick up preset image chosen from the global "Choose Images" modal
  useEffect(() => {
    if (!pendingSampleFile) return;
    const file = pendingSampleFile;
    setPendingSampleFile(null);
    handleSelectFile(file, true);
  }, [pendingSampleFile, setPendingSampleFile, handleSelectFile]);

  const handleClear = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    void runPredict(selectedFile);
  };

  return (
    <div className="space-y-8">
      {/* Compact hero */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-[var(--border)]">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>{t.heroTag}</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink)]">
            {t.heroTitle}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {t.heroDescStart}
            <strong className="font-medium text-[var(--ink)]">{t.heroDescBold}</strong>
            {t.heroDescEnd}
          </p>
        </div>

        <Link
          href="/guide"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline shrink-0"
        >
          <span>{t.browseAll}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* Main workspace grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <ImageUploader
            previewUrl={previewUrl}
            fileName={selectedFile?.name ?? null}
            isLoading={isLoading}
            onSelectFile={(f) => handleSelectFile(f, false)}
            onClear={handleClear}
            onAnalyze={handleAnalyze}
          />

          <div className="rounded-xl border border-[var(--border)] bg-white p-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-sm font-semibold text-[var(--ink)]">~9.9M</div>
              <div className="text-[11px] text-[var(--ink-muted)]">{t.statParams}</div>
            </div>
            <div className="border-x border-[var(--border)]">
              <div className="text-sm font-semibold text-[var(--ink)]">256×256</div>
              <div className="text-[11px] text-[var(--ink-muted)]">{t.statInput}</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-[var(--ink)]">15</div>
              <div className="text-[11px] text-[var(--ink-muted)]">{t.statClasses}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-sm text-rose-900">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-semibold">{t.errorTitle}</div>
                <p className="text-xs leading-relaxed text-rose-800">{error}</p>
                <p className="text-[11px] text-rose-700 pt-1">
                  {t.errorHintStart}{" "}
                  <code className="bg-rose-100 px-1 py-0.5 rounded">{API_URL}</code>{" "}
                  {t.errorHintMid}{" "}
                  <code className="bg-rose-100 px-1 py-0.5 rounded">
                    googlenet_plantdisease.pth
                  </code>{" "}
                  {t.errorHintEnd}
                </p>
              </div>
            </div>
          )}

          {result ? (
            <ResultPanel result={result} />
          ) : (
            <div className="rounded-xl border border-[var(--border)] bg-white p-8 shadow-xs space-y-6">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-[var(--ink)]">
                  {t.readyTitle}
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">{t.readySub}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#f9faf9] border border-[var(--border)] p-3.5 space-y-1.5">
                  <Leaf className="w-4 h-4 text-[var(--accent)]" />
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    {t.cardSingleTitle}
                  </div>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    {t.cardSingleDesc}
                  </p>
                </div>
                <div className="rounded-lg bg-[#f9faf9] border border-[var(--border)] p-3.5 space-y-1.5">
                  <Layers className="w-4 h-4 text-[var(--accent)]" />
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    {t.cardInceptionTitle}
                  </div>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    {t.cardInceptionDesc}
                  </p>
                </div>
                <div className="rounded-lg bg-[#f9faf9] border border-[var(--border)] p-3.5 space-y-1.5">
                  <Cpu className="w-4 h-4 text-[var(--accent)]" />
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    {t.cardLocalTitle}
                  </div>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    {t.cardLocalDesc}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
