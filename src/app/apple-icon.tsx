import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same 3×3 ember grid as icon.svg, as a PNG for iOS and Android home screens.
const grid = ["#4a100b", "#d2361f", "#8e1b12", "#f2a33a", "#fbe3b0", "#d2361f", "#8e1b12", "#f2a33a", "#4a100b"];

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0b0c0f", display: "flex", flexWrap: "wrap", padding: 30, gap: 6 }}>
        {grid.map((c, i) => (
          <div key={i} style={{ width: 36, height: 36, background: c }} />
        ))}
      </div>
    ),
    size
  );
}
