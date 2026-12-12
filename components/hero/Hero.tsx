"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { activeMonths, axisLabels, commitTotal, displayTotal, lanes, monthTicks, monthlyPace, timelineRange } from "@/lib/history";
import { Year3D } from "@/components/hero/Year3D";
import { YearPoster } from "@/components/hero/YearPoster";

const TOTAL = commitTotal();
const MONTHS = activeMonths();
const RANGE = timelineRange();
// Per-month pace bars under the 3D year; labels sit on every third month plus the last
const TICKS = monthTicks(RANGE);
const PACE = monthlyPace(RANGE);
const PEAK = Math.max(...PACE);
const LABEL_AT = TICKS.map((_, i) => i % 3 === 0 || i === TICKS.length - 1);

// Lane hover is shared with the story graph through a window event
export const LANE_HOVER = "lane-hover";

export function Hero() {
  const { t, lang } = useLang();
  const [hover, setHover] = useState(-1);
  const [ready, setReady] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const onReady = useCallback(() => setReady(true), []);

  const hoverLane = (i: number) => {
    setHover(i);
    window.dispatchEvent(new CustomEvent(LANE_HOVER, { detail: i }));
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert = () => {};
    let dead = false;
    import("gsap").then(({ gsap }) => {
      if (dead) return;
      const ctx = gsap.context(() => {
        // Headline reveal is pure CSS (starts at first paint); hero copy is not animated so LCP is not delayed
        root.querySelectorAll<HTMLElement>("[data-count]").forEach((b) => {
          const o = { v: 0 }, target = Number(b.dataset.count), suf = b.dataset.suffix ?? "";
          gsap.to(o, { v: target, duration: 2.6, ease: "power2.out", delay: 0.35, onUpdate: () => { b.textContent = Math.round(o.v).toLocaleString("en-US") + suf; } });
        });
      }, root);
      revert = () => ctx.revert();
    });
    return () => {
      dead = true;
      revert();
    };
  }, []);

  const total = displayTotal(TOTAL);
  const floor = Number(total.replace(/\D/g, ""));
  return (
    <section className="hero gut" ref={rootRef}>
      <div className="inner">
        <div>
          <p className="eyebrow"><b>●</b> {t.hero.eyebrow}</p>
          <h1>
            <span className="ln"><span>{t.hero.lines[0].replace("{total}", total)}</span></span>
            <span className="ln"><span className="soft">{t.hero.lines[1]}</span></span>
            <span className="ln"><span className="soft">{t.hero.lines[2]}</span></span>
          </h1>
          <p className="lede"><b>Muhamad Ramdhani.</b> {t.hero.lede}</p>
          <div className="stats lbl">
            <div><b data-count={floor} data-suffix="+">{total}</b>{t.hero.stats.commits}</div>
            <div><b data-count={lanes.length}>{lanes.length}</b>{t.hero.stats.branches}</div>
            <div><b data-count={MONTHS}>{MONTHS}</b>{t.hero.stats.months}</div>
          </div>
        </div>
        <div className="stage">
          <div className={`year${ready ? " ready" : ""}`}>
            <YearPoster />
            <Year3D hover={hover} onReady={onReady} />
          </div>
          <div className="axis" aria-hidden="true" style={{ ["--n" as string]: TICKS.length }}>
            {PACE.map((p, i) => <i key={i} className={i === TICKS.length - 1 ? "now" : undefined} style={{ height: `${p > 0 ? Math.max(8, (p / PEAK) * 100) : 3}%` }} />)}
            {(() => {
              const labels = axisLabels(RANGE, lang);
              let k = 0;
              return TICKS.map((_, i) => <span key={i}>{LABEL_AT[i] ? labels[k++] : ""}</span>);
            })()}
          </div>
          <ul className="legend" onMouseLeave={() => hoverLane(-1)}>
            {lanes.map((l, i) => (
              <li key={l.slug}>
                <button
                  type="button"
                  className={hover === i ? "on" : undefined}
                  style={{ ["--c" as string]: l.color }}
                  onMouseEnter={() => hoverLane(i)}
                  onFocus={() => hoverLane(i)}
                  onBlur={() => hoverLane(-1)}
                  onClick={() => document.getElementById(`work-${l.slug}`)?.scrollIntoView({ behavior: "smooth" })}
                >
                  <i style={{ background: l.color }} />
                  {t.lanes[l.slug].branch}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
