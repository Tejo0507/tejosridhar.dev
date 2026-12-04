import { ImageResponse } from "next/og";

export const alt = "Tejo Sridhar M V S | AI/ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share card for LinkedIn, X, WhatsApp, Slack and search results.
const heat = ["#16090a", "#4a100b", "#8e1b12", "#d2361f", "#f2a33a", "#fbe3b0"];
const cols = 14;
const rows = 12;
// Deterministic "heat" field, brightest towards the top right, like the hero.
const cell = (x: number, y: number) => {
  const v = Math.sin(x * 1.7 + y * 0.9) * 0.5 + Math.cos(x * 0.6 - y * 1.3) * 0.5;
  const bias = (x / cols) * 0.9 + (1 - y / rows) * 0.6;
  return heat[Math.max(0, Math.min(5, Math.round((v * 0.5 + 0.5) * 2 + bias * 2.4)))];
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0c0f", color: "#f4f4f5" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 0 72px 80px", width: 700 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa" }}>tejosridhar.dev</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>Tejo Sridhar M V S</div>
            <div style={{ fontSize: 38, color: "#f2a33a", marginTop: 18 }}>AI/ML Engineer · Chennai</div>
            <div style={{ fontSize: 28, color: "#a1a1aa", marginTop: 26, lineHeight: 1.35 }}>
              Systems that check their own work, and research on how far we can trust what models say.
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#71717a" }}>Morphism Engine · LLM quantization · Interpretability</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", width: 500, height: 630, padding: 40, gap: 4, alignContent: "center" }}>
          {Array.from({ length: cols * rows }, (_, i) => (
            <div key={i} style={{ width: 26, height: 26, borderRadius: 3, background: cell(i % cols, Math.floor(i / cols)) }} />
          ))}
        </div>
      </div>
    ),
    size
  );
}
