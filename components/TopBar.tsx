"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { site } from "@/lib/data";

export function TopBar() {
  const { t, lang, toggle } = useLang();
  return (
    <header className="top gut">
      <div className="inner">
        <Link className="logo" href="/">{site.logo}</Link>
        <span className="cmd">{t.top.cmd}</span>
        <button className="chip" type="button" onClick={toggle} aria-label={t.top.lang} data-testid="lang-toggle">
          {lang === "en" ? "ID" : "EN"}
        </button>
        <a className="chip pri" href={site.cv[lang]} target="_blank" rel="noopener">
          {t.top.cv}
        </a>
      </div>
    </header>
  );
}
