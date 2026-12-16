import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Emmanuel Fadeyi: architect turned cross-border deal maker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const photo = await readFile(join(process.cwd(), "public/img/portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0f1f", color: "#f4f6fb" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px" }}>
          <div style={{ color: "#e11d2e", fontSize: 22, fontWeight: 700, letterSpacing: 6, marginBottom: 28 }}>
            LAGOS · DUBAI · LONDON
          </div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, marginBottom: 28 }}>Emmanuel Fadeyi</div>
          <div style={{ fontSize: 32, lineHeight: 1.3, color: "#a3accb", maxWidth: 560 }}>
            I started by designing buildings, now I facilitate growth across borders.
          </div>
          <div style={{ display: "flex", marginTop: 40, width: 120, height: 6, background: "#e11d2e", borderRadius: 3 }} />
        </div>
        <div style={{ display: "flex", position: "relative", width: 480, height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={480} height={630} style={{ objectFit: "cover", objectPosition: "50% 20%" }} alt="" />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 8, background: "#e11d2e" }} />
        </div>
      </div>
    ),
    size
  );
}
