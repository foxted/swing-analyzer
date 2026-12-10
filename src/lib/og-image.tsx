import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Swing Analysis by Roundr. Drop a golf swing video, get a score.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoSrc = `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public/logo.svg"))).toString("base64")}`;

/** Shared OG / Twitter share image. Warm Roundr palette, logo, wordmark, domain. */
export function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "#faf8f5",
          color: "#1c1a17",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={72} height={72} alt="" />
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600, letterSpacing: -0.4 }}>Roundr</div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: -1.4,
            lineHeight: 1.1,
          }}
        >
          Swing Analysis
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            maxWidth: 780,
            fontSize: 28,
            color: "#6e6960",
            lineHeight: 1.35,
          }}
        >
          Drop a clip. Get posture, tempo and a score. Then track how it shows up on the course.
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 22, color: "#a24a2e" }}>roundr.golf</div>
      </div>
    ),
    { ...size },
  );
}
