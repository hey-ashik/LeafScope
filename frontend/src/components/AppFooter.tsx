"use client";

import { ExternalLink } from "lucide-react";
import { UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";

export function AppFooter() {
  const { lang } = useAppContext();
  const t = UI_TEXT[lang];

  return (
    <footer className="border-t border-[var(--border)] bg-white/70 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <p>
          {t.footerBased}{" "}
          <span className="font-medium text-[var(--ink)]">{t.footerPaper}</span> —{" "}
          {t.footerJournal}
        </p>
        <p className="inline-flex items-center gap-1.5">
          <span>GoogLeNet (Inception v1) · PyTorch · Flask · Next.js</span>
          <ExternalLink className="w-3 h-3 opacity-50" />
        </p>
      </div>
    </footer>
  );
}
