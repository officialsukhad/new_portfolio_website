import { ImageResponse } from "next/og";
import { site } from "../lib/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "#f1e6cf", background: "radial-gradient(circle at 82% 22%, #ffb347 0%, #ff7a18 9%, #3a1458 30%, #08040f 62%)" }}>
        <div style={{ fontSize: 110, fontFamily: "serif", color: "#ff9a2e", letterSpacing: -2 }}>{site.name}</div>
        <div style={{ fontSize: 38, marginTop: 18, color: "#8dff3a" }}>{site.tagline}</div>
        <div style={{ fontSize: 28, marginTop: 34, opacity: 0.7 }}>Linux · Networking · Infrastructure · After dark</div>
      </div>
    ),
    size,
  );
}
