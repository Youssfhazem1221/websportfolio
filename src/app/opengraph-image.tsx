import { ImageResponse } from "next/og";

// Rendered once at build time (the site is a static export).
export const dynamic = "force-static";

export const alt = "Youssf Hazem, data analyst and GenAI engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same seeded pile as the hero, so the card looks like the page it links to
function dots() {
  let s = 7;
  const r = () => ((s = (s * 1664525 + 1013904223) % 4294967296), s / 4294967296);
  const g = () => (r() + r() + r() + r() - 2) / 2;
  return Array.from({ length: 420 }, () => ({ x: 600 + g() * 440, y: 400 + g() * 150 }));
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f2f2f0",
          color: "#111113",
          padding: 72,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {dots().map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: 7,
              height: 7,
              borderRadius: 7,
              background: i % 21 === 0 ? "#d93a1f" : "rgba(17,17,19,0.8)",
            }}
          />
        ))}
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.04, letterSpacing: -2.5, maxWidth: 900 }}>
          2,000 support messages, and the 93 the AI got wrong
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <div style={{ display: "flex" }}>Youssf Hazem</div>
          <div style={{ display: "flex", color: "#6b6b72" }}>Data analyst and GenAI engineer, Cairo</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
