import { ImageResponse } from "next/og";

// Favicon: a branch glyph (spine + one lane) on the Git Line background
export const size = { width: 32, height: 32 };
export const contentType = "image/png";
// Edge runtime: static prerender of ImageResponse fails on Windows builds (Invalid URL)
export const runtime = "edge";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f1114", borderRadius: 7, position: "relative" }}>
        <div style={{ position: "absolute", left: 9, top: 5, width: 3, height: 22, background: "#e9ebee", borderRadius: 2 }} />
        <div style={{ position: "absolute", left: 20, top: 9, width: 3, height: 14, background: "#58d68d", borderRadius: 2 }} />
        <div style={{ position: "absolute", left: 18, top: 5, width: 7, height: 7, background: "#58d68d", borderRadius: 4 }} />
      </div>
    ),
    { ...size },
  );
}
