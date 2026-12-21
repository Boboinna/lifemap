import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#c9b08a", color: "#2a2622" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 64 }}>
          <div style={{ width: 60, height: 60, borderRadius: 30, background: "#b3342b" }} />
          LifeMap
        </div>
        <div style={{ fontSize: 84, marginTop: 30, lineHeight: 1.05 }}>Your memories, strung into a story.</div>
        <div style={{ fontSize: 34, marginTop: 30, color: "#4a3f33" }}>Pin the places. Pull the thread. Keep the people.</div>
      </div>
    ),
    size,
  );
}
