import { ImageResponse } from "next/og";
import { commitTotal, displayTotal, lanes } from "@/lib/history";

// Social preview card in the Git Line style: a spine with each project branching off it
export const alt = "Muhamad Ramdhani · Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Edge runtime: static prerender of ImageResponse fails on Windows builds (Invalid URL)
export const runtime = "edge";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "64px 72px", background: "#0f1114", color: "#e9ebee", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#e9ebee" }}>Muhamad Ramdhani</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 40 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 800, letterSpacing: -3 }}>{displayTotal(commitTotal())} commits.</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 12, color: "#a6adb7" }}>Full-Stack Developer · muhamadramdhani.vercel.app</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", gap: 10 }}>
          {lanes.map((l, i) => (
            <div key={l.slug} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: 40 + i * 70, height: 2, background: "#e9ebee" }} />
              <div style={{ width: 1060 - i * 70 - 40 - 40, height: 6, borderRadius: 3, background: l.color, opacity: l.ops ? 0.55 : 1 }} />
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
