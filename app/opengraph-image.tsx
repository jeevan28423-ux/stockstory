import { ImageResponse } from "next/og";

export const alt = "StockStory \u2014 Movement & Reason Analyzer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#121212",
          borderLeft: "16px solid #E5A93C",
        }}
      >
        <div style={{ display: "flex", fontSize: 120, fontWeight: 800, color: "#EDEDED" }}>
          Stock<span style={{ color: "#E5A93C" }}>Story</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 40, color: "#8E8E8E" }}>
          See how stocks moved, and the news that explains why.
        </div>
        <div style={{ marginTop: 48, display: "flex", fontSize: 30, color: "#22C55E" }}>
          Indian + US markets
        </div>
      </div>
    ),
    size,
  );
}