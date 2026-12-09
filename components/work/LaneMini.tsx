import { timelineRange, toTime, type Lane } from "@/lib/history";

// One lane on the year axis, for the top of a case-study page
export function LaneMini({ lane }: { lane: Lane }) {
  const W = 860, { t0, t1 } = timelineRange();
  const X = (t: number) => 20 + ((t - t0) / (t1 - t0)) * (W - 40);
  return (
    <svg className="mini" viewBox={`0 0 ${W} 64`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`M10 40 H${W - 10}`} stroke="var(--ink3)" strokeWidth="1.5" />
      {lane.segs.map((s, i) => {
        const open = s.end === "open", a = X(toTime(s.start)), b = open ? W - 10 : Math.max(X(toTime(s.end)), a + 24);
        const d = `M${a} 40 C${a + 8} 40 ${a + 4} 16 ${a + 14} 16 H${open ? b : b - 14}` + (open ? "" : ` C${b - 4} 16 ${b - 8} 40 ${b} 40`);
        return <path key={i} d={d} stroke={lane.color} strokeWidth="3" fill="none" strokeDasharray={lane.ops ? "6 6" : undefined} />;
      })}
    </svg>
  );
}
