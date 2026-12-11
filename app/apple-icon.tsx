import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0f1f", color: "#fff", fontSize: 84, fontWeight: 800, letterSpacing: -3 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 140, height: 140, borderRadius: 70, background: "#e11d2e" }}>EF</div>
      </div>
    ),
    size
  );
}
