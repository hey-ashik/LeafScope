"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, X } from "lucide-react";
import { SAMPLE_LEAVES, type SampleLeaf } from "@/data/sampleLeaves";
import { localizeClassShort, UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { SEVERITY_STYLES } from "./types";

const CROPS = ["All", "Bell Pepper", "Potato", "Tomato"] as const;

export function SamplePickerModal() {
  const router = useRouter();
  const { lang, pickerOpen, setPickerOpen, setPendingSampleFile } = useAppContext();
  const t = UI_TEXT[lang];
  const [filter, setFilter] = useState<(typeof CROPS)[number]>("All");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pickerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pickerOpen, setPickerOpen]);

  if (!pickerOpen) return null;

  const visible =
    filter === "All"
      ? SAMPLE_LEAVES
      : SAMPLE_LEAVES.filter((item) => item.crop === filter);

  const filterLabel = (crop: (typeof CROPS)[number]) => {
    if (crop === "All") return t.filterAll;
    if (crop === "Bell Pepper") return t.filterPepper;
    if (crop === "Potato") return t.filterPotato;
    return t.filterTomato;
  };

  const handlePick = async (sample: SampleLeaf) => {
    setLoadingId(sample.id);
    setError(null);
    try {
      const res = await fetch(sample.url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const file = new File([blob], sample.filename, {
        type: blob.type || "image/jpeg",
      });
      setPendingSampleFile(file);
      setPickerOpen(false);
      router.push("/");
    } catch {
      setError(t.pickerLoadErr);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#14221b]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={() => setPickerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={t.pickerTitle}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-[var(--border)] bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
          <div>
            <h2 className="text-[15px] font-semibold text-[var(--ink)]">
              {t.pickerTitle}
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">{t.pickerSub}</p>
          </div>
          <button
            type="button"
            onClick={() => setPickerOpen(false)}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[#f7f8f5] text-[var(--ink-muted)] transition hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Crop filter pills */}
        <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[var(--border)] bg-[#fafbfa] px-5 py-2.5">
          {CROPS.map((crop) => {
            const active = filter === crop;
            return (
              <button
                key={crop}
                type="button"
                onClick={() => setFilter(crop)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] bg-white text-[var(--ink-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--ink)]"
                }`}
              >
                {filterLabel(crop)}
              </button>
            );
          })}
        </div>

        {error && (
          <p className="mx-5 mt-3 shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
            {error}
          </p>
        )}

        {/* Preset image grid */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {visible.map((sample) => {
              const style = SEVERITY_STYLES[sample.severity];
              const busy = loadingId === sample.id;
              const title = localizeClassShort(sample.label, sample.short, lang);
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handlePick(sample)}
                  disabled={loadingId !== null}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[#f9faf9] text-left transition hover:border-[var(--accent)] hover:shadow-sm disabled:opacity-60 cursor-pointer"
                >
                  <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-[#eef2ef]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${sample.url}?v=2`}
                      alt={sample.short}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    {busy && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#14221b]/45">
                        <Loader2 className="h-5 w-5 animate-spin text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-start gap-1.5 px-2.5 py-2 min-h-[38px]">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full mt-1.5 ${style.dot}`} />
                    <span className="text-[11px] font-medium leading-tight text-[var(--ink)]">
                      {title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
