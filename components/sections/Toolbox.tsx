"use client";

import { useLang } from "@/components/LanguageProvider";
import { lanes } from "@/lib/history";

// Display name → word to look for in a lane's stack and facts
const KEYWORD: Record<string, string> = {
  "Node.js (Fastify)": "Fastify",
  "Tailwind CSS": "Tailwind",
  "OAuth (TikTok & Instagram APIs)": "TikTok",
  "Linux (Ubuntu)": "Linux",
  "MinIO/S3": "MinIO",
};

export function Toolbox() {
  const { t } = useLang();
  const usedIn = (item: string) => {
    const kw = KEYWORD[item] ?? item;
    return lanes.filter((l) => {
      const c = t.lanes[l.slug];
      return `${c.stack} ${c.facts.map((f) => f[1]).join(" ")}`.includes(kw);
    });
  };
  return (
    <section className="sec gut" id="toolbox">
      <div className="inner">
        <h2 className="hd">{t.toolbox.heading}</h2>
        <div className="tools">
          {t.toolbox.groups.map((g) => (
            <div key={g.name}>
              <div className="lbl">{g.name}</div>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>
                    {it}
                    <span className="dots" aria-hidden="true">
                      {usedIn(it).map((l) => <i key={l.slug} style={{ background: l.color }} />)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
