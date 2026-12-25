"use client";

import { useEffect, useState } from "react";
import { Clock, Trash2 } from "lucide-react";
import { localizeClassShort, localizeCropName, UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { SEVERITY_STYLES, type HistoryEntry } from "./types";

const STORAGE_KEY = "leafscope_history_v1";

export function HistoryPanel() {
  const { lang } = useAppContext();
  const t = UI_TEXT[lang];
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch {
      setEntries([]);
    }
  }, []);

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setEntries([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
            {t.historyTitle}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] mt-1">{t.historySub}</p>
        </div>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 text-rose-700 bg-rose-50 text-xs font-medium hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t.historyClear}
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] bg-white p-12 text-center space-y-2">
          <Clock className="w-8 h-8 mx-auto text-[var(--ink-muted)] opacity-60" />
          <p className="text-sm font-medium text-[var(--ink)]">{t.historyEmptyTitle}</p>
          <p className="text-xs text-[var(--ink-muted)]">{t.historyEmptySub}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {entries.map((entry) => {
            const style = SEVERITY_STYLES[entry.severity] || SEVERITY_STYLES.medium;
            const title = localizeClassShort(entry.prediction, entry.short_name, lang);
            const cropLabel = localizeCropName(entry.crop, lang);
            return (
              <div
                key={entry.id}
                className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium text-[var(--ink-muted)]">
                      {cropLabel}
                    </div>
                    <div className="text-sm font-semibold text-[var(--ink)] truncate">
                      {title}
                    </div>
                  </div>
                  <span className={`text-[11px] font-medium border px-2 py-0.5 rounded-md tabular-nums shrink-0 ${style.badge}`}>
                    {entry.confidence.toFixed(1)}%
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)] pt-2 border-t border-[var(--border)]">
                  <span className="truncate max-w-[160px]">{entry.filename}</span>
                  <span>{new Date(entry.timestamp).toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
