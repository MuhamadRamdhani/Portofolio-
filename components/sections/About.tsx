"use client";

import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";
import { site } from "@/lib/data";

export function About() {
  const { t } = useLang();
  const asset = t.lanes["asset-saas"];
  return (
    <section className="sec about gut" id="about">
      <div className="inner">
        <Image className="photo" src={site.photo} alt="Muhamad Ramdhani" width={112} height={140} />
        <div>
          <h2 className="hd">{t.about.heading}</h2>
          {t.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="facts5">
          <div><b>5</b><span>{t.contact.production}</span></div>
          <div><b>4 mo</b><span>{asset.facts[0][1]}</span></div>
          <div><b>86%</b><span>{asset.facts[2][1]}</span></div>
        </div>
      </div>
    </section>
  );
}
