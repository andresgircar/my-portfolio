import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";
import { tokens } from "@/lib/tokens";

export const alt = `${site.name}: ${hero.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const t = tokens.light;

/** Fetch a static TTF for one weight of a Google font, subset to the text used. */
async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return src ? await (await fetch(src)).arrayBuffer() : null;
  } catch {
    return null; // fall back to the default font rather than failing the build
  }
}

export default async function OpengraphImage() {
  const headline = hero.headline;
  const label = `${site.name.toUpperCase()} · ${site.role.toUpperCase()}`;
  // Short form so the facts row fits on one line.
  const facts = [...hero.facts.slice(0, 2).map((f) => `${f.value} ${f.label}`), "Remote from Colombia"].join("   ·   ");

  const [archivo, grotesk] = await Promise.all([
    googleFont("Archivo", 700, headline),
    googleFont("Space+Grotesk", 500, label + facts),
  ]);
  const fonts = [
    archivo && { name: "Archivo", data: archivo, weight: 700 as const, style: "normal" as const },
    grotesk && { name: "Space Grotesk", data: grotesk, weight: 500 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: t.background,
          color: t.foreground,
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 2, color: t.mutedForeground }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: tokens.accentDecorative }} />
          {label}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Archivo",
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -3,
            maxWidth: 960,
          }}
        >
          {headline}
        </div>
        <div style={{ display: "flex", borderTop: `2px solid ${t.border}`, paddingTop: 28, fontSize: 26, color: t.mutedForeground }}>
          {facts}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
