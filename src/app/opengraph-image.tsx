import { ImageResponse } from "next/og";

export const alt = "Tejo Sridhar M V S, AI/ML engineer in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share card for LinkedIn, X, WhatsApp, Slack and search results.
// Top band: the hero's heat grid spelling "tejo". Below it: name, role, address.

const heat = ["#120809", "#2a0e0c", "#4a120d", "#8e1b12", "#d2361f", "#f2a33a", "#fbe3b0"];

// 5x9 lowercase glyphs (rows 7 and 8 are the descender), drawn at 2x.
const glyphs: Record<string, string[]> = {
  t: [".#...", ".#...", "####.", ".#...", ".#...", ".#..#", "..##.", ".....", "....."],
  e: [".....", ".....", ".###.", "#...#", "#####", "#....", ".####", ".....", "....."],
  j: ["....#", ".....", "...##", "....#", "....#", "....#", "....#", "#...#", ".###."],
  o: [".....", ".....", ".###.", "#...#", "#...#", "#...#", ".###.", ".....", "....."],
};

const COLS = 80;
const ROWS = 22;
const SCALE = 2;
const PITCH = 15; // 12px cell + 3px gap

function field() {
  const on = new Set<string>();
  const word = "tejo";
  const width = (word.length * 6 - 1) * SCALE;
  const x0 = Math.floor((COLS - width) / 2);
  const y0 = Math.floor((ROWS - 9 * SCALE) / 2);
  [...word].forEach((ch, i) =>
    glyphs[ch].forEach((row, y) =>
      [...row].forEach((c, x) => {
        if (c !== "#") return;
        for (let dy = 0; dy < SCALE; dy++)
          for (let dx = 0; dx < SCALE; dx++) on.add(`${x0 + (i * 6 + x) * SCALE + dx},${y0 + y * SCALE + dy}`);
      })
    )
  );
  // deterministic noise so every build draws the same card
  const noise = (x: number, y: number) => {
    const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return s - Math.floor(s);
  };
  const near = (x: number, y: number) =>
    on.has(`${x - 1},${y}`) || on.has(`${x + 1},${y}`) || on.has(`${x},${y - 1}`) || on.has(`${x},${y + 1}`);
  const cells: string[] = [];
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++) {
      const n = noise(x, y);
      const level = on.has(`${x},${y}`) ? 4 + Math.round(n * 2) : near(x, y) ? 1 + Math.round(n) : n > 0.8 ? 1 : 0;
      cells.push(heat[level]);
    }
  return cells;
}

/** Host Grotesk, the site's heading font. Falls back to the default font if Google is unreachable. */
async function hostGrotesk(weight: number) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@${weight}`)
    ).text();
    const url = /src: url\((.+?)\) format\('(opentype|truetype)'\)/.exec(css)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

const name = "Tejo Sridhar M V S";
const role = "AI/ML engineer in Chennai";
const line = "I build LLM tools and research how far we can trust them.";
const domain = "tejosridhar.dev";

export default async function OpenGraphImage() {
  const [bold, regular] = await Promise.all([hostGrotesk(600), hostGrotesk(500)]);
  const fonts = [
    ...(bold ? [{ name: "Host Grotesk", data: bold, weight: 600 as const }] : []),
    ...(regular ? [{ name: "Host Grotesk", data: regular, weight: 500 as const }] : []),
  ];
  const cells = field();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0b0c0f",
          color: "#f4f4f5",
          fontFamily: fonts.length ? "Host Grotesk" : undefined,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", width: COLS * PITCH, height: ROWS * PITCH, margin: "28px auto 0" }}>
          {cells.map((c, i) => (
            <div key={i} style={{ width: PITCH - 3, height: PITCH - 3, marginRight: 3, marginBottom: 3, borderRadius: 2, background: c }} />
          ))}
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "flex-end", justifyContent: "space-between", padding: "0 64px 52px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -2, lineHeight: 1 }}>{name}</div>
            <div style={{ fontSize: 30, fontWeight: 500, color: "#a1a1aa", marginTop: 16 }}>{role}</div>
            <div style={{ fontSize: 26, fontWeight: 500, color: "#71717a", marginTop: 8 }}>{line}</div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 500, color: "#f2a33a" }}>{domain}</div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
