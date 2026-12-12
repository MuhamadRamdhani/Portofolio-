"use client";

import { useEffect, useRef, type RefObject } from "react";
import { LANE_HOVER } from "@/components/hero/Hero";
import { dotTimes, lanes, makeYOf, milestones, monthTicks, segmentPath, timelineRange, toTime } from "@/lib/history";

// The compressed gap runs from the end of the first period milestone to the next milestone
const first = milestones[0];
const AXIS_START = toTime(first.date) - 31 * 864e5;
const GAP_FROM = toTime(first.end ?? first.date);
const GAP_TO = toTime(milestones[1].date);

// Vertical commit graph: anchored to each section's top, revealed down to the reading line
export function GitGraph({ listRef }: { listRef: RefObject<HTMLDivElement> }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current, list = listRef.current;
    if (!svg || !list) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hover = -1, reveal = reduce ? Infinity : 0, raf = 0;
    // Dimming is opt-in from here, so the list stays readable without JS or with reduced motion
    if (!reduce) list.dataset.reveal = "";

    const draw = () => {
      const H = list.offsetHeight, W = svg.parentElement?.clientWidth ?? 0;
      if (!H || !W) return;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const narrow = W < 120, spineX = 12, gap = narrow ? 9 : 14, laneX = (i: number) => 30 + i * gap;
      const items = Array.from(list.children) as HTMLElement[];
      const anchors = [{ t: AXIS_START, y: 0 }, ...items.map((el) => ({ t: toTime(el.dataset.start!), y: el.offsetTop + 30 }))];
      const yOf = makeYOf(anchors, H);
      const yGapA = yOf(GAP_FROM), yGapB = yOf(GAP_TO);
      let o = `<defs><clipPath id="rv"><rect x="-20" y="0" width="${W + 40}" height="${Math.max(0, Math.min(H, reveal))}"/></clipPath></defs><g clip-path="url(#rv)">`;
      o += `<path d="M${spineX} 0 V${yGapA}" stroke="var(--spine)" stroke-width="2" fill="none"/>`;
      o += `<path d="M${spineX} ${yGapA} V${yGapB}" stroke="var(--ink3)" stroke-width="2" stroke-dasharray="2 6" fill="none"/>`;
      o += `<path d="M${spineX} ${yGapB} V${H}" stroke="var(--spine)" stroke-width="2" fill="none"/>`;
      for (const tick of monthTicks(timelineRange())) {
        const y = yOf(tick);
        o += `<path d="M${spineX - 4} ${y} h8" stroke="var(--ink3)" stroke-width="1"/>`;
      }
      lanes.forEach((l, i) => {
        const x = laneX(i), dim = hover >= 0 && hover !== i ? 0.15 : 1;
        l.segs.forEach((s) => {
          const d = segmentPath({ spineX, laneX: x, ya: yOf(toTime(s.start)), yb: yOf(toTime(s.end)), open: s.end === "open", bottom: H });
          o += `<path d="${d}" stroke="${l.color}" stroke-width="2.2" fill="none" opacity="${dim}"${l.ops ? ' stroke-dasharray="5 6"' : ""}/>`;
        });
        const seg0 = (t: number) => l.segs.filter((s) => toTime(s.start) <= t).pop()!;
        dotTimes(l).forEach((t, k) => {
          const ya = yOf(toTime(seg0(t).start));
          let y = yOf(t);
          if (y < ya + 30) y = ya + 30 + (k % 4) * 6;
          o += `<circle cx="${x}" cy="${y.toFixed(1)}" r="2.4" fill="${l.color}" opacity="${dim}"/>`;
        });
        if (l.segs[l.segs.length - 1].end === "open") o += `<path d="M${x - 4} ${H - 8} L${x} ${H} L${x + 4} ${H - 8}" fill="${l.color}" opacity="${dim}"/>`;
      });
      items.forEach((el) => {
        const y = yOf(toTime(el.dataset.start!));
        if (el.dataset.lane !== undefined) {
          const l = lanes[Number(el.dataset.lane)];
          o += `<circle cx="${laneX(Number(el.dataset.lane))}" cy="${y + 28}" r="5" fill="var(--bg)" stroke="${l.color}" stroke-width="2"/>`;
        } else if (el.dataset.ms) {
          o += `<circle cx="${spineX}" cy="${y}" r="6" fill="var(--bg)" stroke="var(--spine)" stroke-width="2.4"/>`;
        }
      });
      svg.innerHTML = o + "</g>";
      // A commit lights up once the drawn line has reached its node
      items.forEach((el) => el.classList.toggle("lit", el.offsetTop + 30 <= reveal));
    };

    const onScroll = () => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const top = list.getBoundingClientRect().top;
        reveal = window.innerHeight * 0.72 - top - 40;
        draw();
      });
    };
    const onHover = (e: Event) => { hover = (e as CustomEvent<number>).detail; draw(); };

    const ro = new ResizeObserver(() => { onScroll(); draw(); });
    ro.observe(list);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(LANE_HOVER, onHover);
    document.fonts?.ready.then(() => { onScroll(); draw(); });
    onScroll();
    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(LANE_HOVER, onHover);
      delete list.dataset.reveal;
    };
  }, [listRef]);

  return <svg ref={svgRef} />;
}
