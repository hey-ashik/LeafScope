"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Clock, Images, Leaf, ScanLine } from "lucide-react";
import { UI_TEXT } from "@/data/translations";
import { useAppContext } from "./AppContext";
import { API_URL, type HealthResponse } from "./types";

export function BrandHeader() {
  const pathname = usePathname();
  const { lang, setLang, setPickerOpen } = useAppContext();
  const t = UI_TEXT[lang];
  const [status, setStatus] = useState<"checking" | "ready" | "missing" | "offline">("checking");

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        const res = await fetch(`${API_URL}/health`, { cache: "no-store" });
        if (!res.ok) throw new Error("unhealthy");
        const data: HealthResponse = await res.json();
        if (!active) return;
        setStatus(data.model_loaded ? "ready" : "missing");
      } catch {
        if (!active) return;
        setStatus("offline");
      }
    };
    check();
    const timer = setInterval(check, 20000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const pillMap = {
    checking: {
      text: t.statusChecking,
      cls: "bg-slate-100 text-slate-600 border-slate-200",
      dot: "bg-slate-400",
    },
    ready: {
      text: t.statusReady,
      cls: "bg-emerald-50 text-emerald-800 border-emerald-200",
      dot: "bg-emerald-500",
    },
    missing: {
      text: t.statusMissing,
      cls: "bg-amber-50 text-amber-800 border-amber-200",
      dot: "bg-amber-500",
    },
    offline: {
      text: t.statusOffline,
      cls: "bg-rose-50 text-rose-800 border-rose-200",
      dot: "bg-rose-500",
    },
  }[status];

  const navClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
      active
        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
        : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-slate-100/80"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-white/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center shadow-xs group-hover:bg-[#164d33] transition-colors">
            <Leaf className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-[15px] tracking-tight text-[var(--ink)]">
              LeafScope
            </div>
            <div className="text-[11px] text-[var(--ink-muted)] hidden sm:block">
              {t.brandSub}
            </div>
          </div>
        </Link>

        {/* Navigation: Diagnose | History | Choose Images | Disease Guide */}
        <nav className="flex items-center gap-1 overflow-x-auto">
          <Link href="/" className={navClass(pathname === "/")}>
            <ScanLine className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">{t.navDiagnose}</span>
          </Link>

          <Link href="/history" className={navClass(pathname === "/history")}>
            <Clock className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">{t.navHistory}</span>
          </Link>

          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className={navClass(false)}
          >
            <Images className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">{t.navChooseImages}</span>
          </button>

          <Link href="/guide" className={navClass(pathname === "/guide")}>
            <BookOpen className="w-4 h-4 shrink-0" />
            <span className="hidden md:inline">{t.navGuide}</span>
          </Link>
        </nav>

        {/* Right: Clean English / বাংলা radio toggle + API status */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="radiogroup"
            aria-label="Language selector"
            className="inline-flex items-center rounded-full border border-[#dadce0] bg-[#f8f9fa] p-0.5 shadow-2xs"
          >
            <button
              type="button"
              role="radio"
              aria-checked={lang === "en"}
              onClick={() => setLang("en")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                lang === "en"
                  ? "bg-white text-[#1a73e8] shadow-xs ring-1 ring-[#dadce0]/80"
                  : "text-[#5f6368] hover:text-[#202124]"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full border transition-colors ${
                  lang === "en"
                    ? "border-[#1a73e8] bg-[#1a73e8]"
                    : "border-[#9aa0a6] bg-transparent"
                }`}
              />
              <span>English</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={lang === "bn"}
              onClick={() => setLang("bn")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                lang === "bn"
                  ? "bg-white text-[#1a73e8] shadow-xs ring-1 ring-[#dadce0]/80"
                  : "text-[#5f6368] hover:text-[#202124]"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full border transition-colors ${
                  lang === "bn"
                    ? "border-[#1a73e8] bg-[#1a73e8]"
                    : "border-[#9aa0a6] bg-transparent"
                }`}
              />
              <span>বাংলা</span>
            </button>
          </div>

          <div
            className={`hidden lg:inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs font-medium ${pillMap.cls}`}
            title={`Backend: ${API_URL}`}
          >
            <span className={`w-2 h-2 rounded-full ${pillMap.dot}`} />
            <span>{pillMap.text}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
