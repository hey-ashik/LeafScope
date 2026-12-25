"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/data/translations";

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  pendingSampleFile: File | null;
  setPendingSampleFile: (file: File | null) => void;
  pickerOpen: boolean;
  setPickerOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = "leafscope_lang_v1";

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [pendingSampleFile, setPendingSampleFile] = useState<File | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "bn") setLangState(saved);
    } catch {
      // ignore
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "bn" : "en");

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        pendingSampleFile,
        setPendingSampleFile,
        pickerOpen,
        setPickerOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return ctx;
}
