import { lanes, timelineRange, toTime } from "@/lib/history";
import { ribbonOffset, xOfTime } from "@/lib/year3d";

// Static front view of the 3D year: server-rendered poster and the WebGL fallback
export function YearPoster() {
  const range = timelineRange();
  const W = 1350, H = 1000, mid = H / 2;
  const X = (t: number) => Math.round(W / 2 + xOfTime(t, range) * 118);
  const Y = (oy: number) => Math.round(mid - oy * 150);
  const maxCommits = Math.max(...lanes.map((l) => l.commits));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <path d={`M${X(range.t0) - 10} ${mid} H${X(range.t1) + 30}`} stroke="var(--spine)" strokeWidth="3" fill="none" />
      {lanes.map((l, i) => {
        const { y } = ribbonOffset(i, lanes.length, l.commits / maxCommits);
        return l.segs.map((s, si) => {
          const open = s.end === "open";
          const a = X(toTime(s.start)), b = open ? X(range.t1) + 30 : Math.max(X(toTime(s.end)), a + 16);
          const k = Math.min(40, (b - a) / 2.2), ly = Y(y);
          const d = `M${a} ${mid} C${a + k * 0.5} ${mid} ${a + k * 0.5} ${ly} ${a + k} ${ly} H${open ? b : b - k}` +
            (open ? "" : ` C${b - k * 0.5} ${ly} ${b - k * 0.5} ${mid} ${b} ${mid}`);
          return <path key={`${l.slug}-${si}`} d={d} stroke={l.color} strokeWidth="4" fill="none" strokeDasharray={l.ops ? "10 10" : undefined} opacity={l.ops ? 0.6 : 1} />;
        });
      })}
    </svg>
  );
}
