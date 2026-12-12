"use client";

import { useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { contact, site, socials } from "@/lib/data";

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const mailRef = useRef<HTMLElement>(null);

  // Clipboard can be refused; fall back to selecting the address
  const copy = () => {
    const select = () => {
      const el = mailRef.current;
      if (!el) return;
      const r = document.createRange();
      r.selectNodeContents(el);
      const s = window.getSelection();
      s?.removeAllRanges();
      s?.addRange(r);
    };
    try {
      navigator.clipboard.writeText(contact.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }, select);
    } catch {
      select();
    }
  };

  return (
    <section className="head gut" id="contact">
      <div className="inner">
        <p className="meta">HEAD → now</p>
        <h2>{t.contact.heading}</h2>
        <p className="body">{t.contact.body}</p>
        <div className="mail">
          <code ref={mailRef}>{contact.email}</code>
          <button className="chip" type="button" onClick={copy}>{copied ? t.contact.copied : t.contact.copy}</button>
        </div>
        <div className="btns">
          <a className="btn" href={socials.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a className="btn" href={socials.github} target="_blank" rel="noopener">GitHub ↗</a>
          {socials.upwork && <a className="btn" href={socials.upwork} target="_blank" rel="noopener">Upwork ↗</a>}
          <a className="btn" href={site.cv.en} target="_blank" rel="noopener">CV (EN)</a>
          <a className="btn" href={site.cv.id} target="_blank" rel="noopener">CV (ID)</a>
        </div>
        <p className="prod">{t.contact.production} · {t.contact.note}</p>
      </div>
    </section>
  );
}
