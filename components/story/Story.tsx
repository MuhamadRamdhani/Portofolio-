"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { useLang } from "@/components/LanguageProvider";
import { GitGraph } from "@/components/story/GitGraph";
import { lanes, orderStory, timelineRange, type LaneSlug, type MilestoneKey } from "@/lib/history";

const END = new Date(timelineRange().t1).toISOString().slice(0, 10);
const cssVar = (c: string) => ({ ["--c" as string]: c }) as CSSProperties;

export function Story() {
  const { t } = useLang();
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <section className="story gut" id="work">
      <div className="inner">
        <h2 className="hd">{t.story.heading}</h2>
        <div className="grid">
          <div className="gitcol" aria-hidden="true">
            <GitGraph listRef={listRef} />
          </div>
          <div ref={listRef}>
            {orderStory().map((e) => {
              if (e.kind === "milestone") {
                const key = e.key as MilestoneKey;
                return (
                  <article key={key} className="commit ms" data-start={e.date} data-ms={key} style={cssVar("var(--spine)")}>
                    <div className="meta"><span>{e.date.slice(0, 7)}</span><span className="branch">tag {key}</span></div>
                    <h3>{t.story.milestones[key]}</h3>
                    {key === "diskominfo" && <p className="note">{t.story.gapNote}</p>}
                  </article>
                );
              }
              const i = lanes.findIndex((l) => l.slug === e.key);
              const l = lanes[i], c = t.lanes[l.slug as LaneSlug];
              return (
                <article key={l.slug} id={`work-${l.slug}`} className="commit" data-start={e.date} data-lane={i} style={cssVar(l.color)}>
                  <div className="meta">
                    <span>{e.date.slice(0, 7)}</span>
                    <span className="branch">{c.branch}</span>
                    <span className="pill">{c.status}</span>
                  </div>
                  <div>
                    <h3>{c.title}</h3>
                    <p className="one">{c.one}</p>
                    {l.ops && <p className="opsnote">{t.story.opsNote}</p>}
                    {l.slug === "coffee-store" && <div className="shot">{t.story.shot}</div>}
                  </div>
                  <ul className="f">
                    {c.facts.map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}
                  </ul>
                  <div className="foot">
                    <span className="stack">{c.stack}</span>
                    <Link className="more" href={`/work/${l.slug}`}>{t.work.read}</Link>
                  </div>
                </article>
              );
            })}
            <div className="commit end" data-start={END} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
