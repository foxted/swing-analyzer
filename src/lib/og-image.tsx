import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Swing Analysis by Roundr. Drop a golf swing video, get a score.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const wordmarkSvg = (await readFile(join(process.cwd(), "public/roundr-wordmark.svg"), "utf8")).replaceAll(
  "currentColor",
  "#1c1a17",
);
const wordmarkSrc = `data:image/svg+xml;base64,${Buffer.from(wordmarkSvg).toString("base64")}`;

/** Shared OG / Twitter share image. Warm Roundr palette and official wordmark. */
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
        <img src={wordmarkSrc} width={236} height={62} alt="Roundr" />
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
        <div style={{ display: "flex", marginTop: 48, fontSize: 22, color: "#D3542A" }}>roundr.golf</div>
      </div>
    ),
    { ...size },
  );
}
