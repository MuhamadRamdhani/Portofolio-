"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "@/lib/content";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  // Active language's copy — components read everything from here.
  t: Dict;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "lang";

const save = (lang: Lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
};

// Server and first client render use English so hydration matches. A saved
// Indonesian preference is applied after mount while the page is still hidden
// by the `lang-pending` class (set by the boot script in app/layout.tsx).
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (saved === "id") setLangState("id");
    else document.documentElement.classList.remove("lang-pending");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === "id") document.documentElement.classList.remove("lang-pending");
  }, [lang]);

  // Persist only on an explicit choice, so a first render never overwrites a saved preference
  const setLang = (next: Lang) => {
    save(next);
    setLangState(next);
  };
  const toggle = () => setLang(lang === "en" ? "id" : "en");

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t: dict[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within a LanguageProvider");
  return ctx;
}
