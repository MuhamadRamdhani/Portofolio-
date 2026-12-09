"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useLang } from "@/components/LanguageProvider";
import { LaneMini } from "@/components/work/LaneMini";
import type { Lane } from "@/lib/history";

export function WorkBody({ lane }: { lane: Lane }) {
  const { t } = useLang();
  const c = t.lanes[lane.slug], w = t.work;
  return (
    <article className="work" style={{ ["--c" as string]: lane.color } as CSSProperties}>
      <div className="inner gut">
        <Link className="back" href={`/#work-${lane.slug}`}>{w.back}</Link>
        <h1>{c.title}</h1>
        <div className="meta">
          <span className="branch">{c.branch}</span>
          <span className="pill">{c.status}</span>
          <span>{lane.ops ? w.ops : `${lane.commits} ${w.commits}`}</span>
        </div>
        <p className="one">{c.one}</p>
        <LaneMini lane={lane} />
        <h2>{w.context}</h2>
        <p>{c.detail.context}</p>
        <h2>{w.did}</h2>
        <ul>{c.detail.did.map((d) => <li key={d}>{d}</li>)}</ul>
        <h2>{w.result}</h2>
        <ul className="res">{c.detail.result.map((d) => <li key={d}>{d}</li>)}</ul>
        <h2>{w.stack}</h2>
        <p className="mono">{c.stack}</p>
        <h2>{w.next}</h2>
        <p>{c.detail.next}</p>
      </div>
    </article>
  );
}
