import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cv } from "@/lib/cv";
import type { Lang } from "@/lib/content";
import "./cv.css";

export const dynamicParams = false;
export const metadata: Metadata = { title: "CV", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "id" }];
}

// Print layout for the PDF export: one column, system fonts, ATS-friendly
export default function CvPage({ params }: { params: { lang: string } }) {
  if (params.lang !== "en" && params.lang !== "id") notFound();
  const d = cv(params.lang as Lang);
  const [tSummary, tExp, tProj, tSkills, tCerts, tEdu, tOther] = d.titles;
  const h = d.header;
  return (
    <div className="cv">
      <header>
        <h1>{h.name}</h1>
        <p className="role">{h.role} · {h.location}</p>
        <p className="contact">{h.email}<span data-phone /> · {h.linkedin} · {h.github} · {h.portfolio}</p>
      </header>
      <section><h2>{tSummary}</h2><p>{d.summary}</p></section>
      <section>
        <h2>{tExp}</h2>
        {d.experience.map((r) => (
          <div className="role-block" key={r.title + r.period}>
            <div className="row"><b>{r.title} · {r.org}</b><span>{r.period}</span></div>
            <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        ))}
      </section>
      <section><h2>{tProj}</h2><ul>{d.projects.map((p) => <li key={p}>{p}</li>)}</ul></section>
      <section><h2>{tSkills}</h2>{d.skills.map((s) => <p className="tight" key={s}>{s}</p>)}</section>
      <section><h2>{tCerts}</h2><ul>{d.certifications.map((c) => <li key={c}>{c}</li>)}</ul></section>
      <section><h2>{tEdu}</h2><p>{d.education.join(" · ")}</p></section>
      <section><h2>{tOther}</h2><ul>{d.other.map((o) => <li key={o}>{o}</li>)}</ul></section>
    </div>
  );
}
