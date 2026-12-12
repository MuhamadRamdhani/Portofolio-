"use client";

import { useLang } from "@/components/LanguageProvider";

export function Credentials() {
  const { t } = useLang();
  const c = t.credentials;
  return (
    <section className="sec gut" id="credentials">
      <div className="inner">
        <h2 className="hd">{c.heading}</h2>
        <div className="creds">
          <div>
            <div className="lbl">{c.certsHeading}</div>
            {c.certs.map((cert) => (
              <div className="cert" key={cert.name}>
                <b>{cert.name}</b>
                <span className="lbl">{cert.date}</span>
                <span>{cert.issuer}{cert.id ? ` · ID ${cert.id}` : ""}</span>
              </div>
            ))}
          </div>
          <div className="edu">
            <div className="lbl">{c.educationHeading}</div>
            {c.education.map((line) => <p key={line}>{line}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
