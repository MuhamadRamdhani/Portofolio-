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
  const [tSummary, tEdu, tExp, tProj, tCerts, tOrg, tSkills] = d.titles;
  const h = d.header, ed = d.education;
  return (
    <div className="cv">
      <header>
        <h1>{h.name}</h1>
        <p className="role">{h.role} | {h.location}</p>
        <p className="contact">{h.email}<span data-phone /> | {h.linkedin} | {h.github} | {h.portfolio}</p>
      </header>
      <section><h2>{tSummary}</h2><p className="just">{d.summary}</p></section>
      <section>
        <h2>{tEdu}</h2>
        <div className="row"><span><b>{ed.school}</b> | {ed.degree}</span><i>{ed.period}</i></div>
        <ul>{ed.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
      </section>
      <section><h2>{tExp}</h2><Roles roles={d.experience} /></section>
      <section><h2>{tProj}</h2><ul>{d.projects.map((p) => <li key={p}><Labeled text={p} /></li>)}</ul></section>
      <section>
        <h2>{tCerts}</h2>
        <ul>
          {d.certifications.map((c) => {
            const [name, ...rest] = c.split(" · ");
            return <li key={c}><b>{name}</b>{rest.length > 0 && ` · ${rest.join(" · ")}`}</li>;
          })}
        </ul>
      </section>
      <section><h2>{tOrg}</h2><Roles roles={d.organisation} /></section>
      <section><h2>{tSkills}</h2>{d.skills.map((s) => <p className="tight" key={s}><Labeled text={s} /></p>)}</section>
    </div>
  );
}

// "Title | Org ... period" rows with bullets (work and organisational experience)
function Roles({ roles }: { roles: { title: string; org: string; period: string; bullets: string[] }[] }) {
  return (
    <>
      {roles.map((r) => (
        <div className="role-block" key={r.title + r.period}>
          <div className="row"><span><b>{r.title}</b> | {r.org}</span><i>{r.period}</i></div>
          <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
      ))}
    </>
  );
}

// "Label: rest" -> bold label, plain rest (skills groups and project names)
function Labeled({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i < 0) return <>{text}</>;
  return <><b>{text.slice(0, i + 1)}</b>{text.slice(i + 1)}</>;
}
