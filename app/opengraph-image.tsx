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
          background: "linear-gradient(135deg, #F9FAF9 0%, #E2ECE9 55%, #B8D0D8 100%)",
          borderLeft: "16px solid #B7791F",
        }}
      >
        <div style={{ display: "flex", fontSize: 120, fontWeight: 800, color: "#1B2B2F" }}>
          Stock<span style={{ color: "#B7791F" }}>Story</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 40, color: "#5B7075" }}>
          See how stocks moved, and the news that explains why.
        </div>
        <div style={{ marginTop: 48, display: "flex", fontSize: 30, color: "#15803D" }}>
          Indian + US markets
        </div>
      </div>
    ),
    size,
  );
}