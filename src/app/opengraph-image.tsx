import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const alt = "Giftery - Branding made memorable. Corporate gifts in Sri Lanka.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/pouch-navy-embossed-bulk.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#FBF7F2" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640, padding: 70 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="64" height="64" viewBox="0 0 100 100">
              <path d="M88 12H33A21 21 0 0 0 12 33V88H64A24 24 0 0 0 88 64V51" fill="none" stroke="#F7931E" strokeWidth="13.5" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 40, letterSpacing: 12, color: "#7c7c7c" }}>GIFTERY</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 76, lineHeight: 1.02, color: "#1F1A17" }}>Branding made</span>
            <span style={{ fontSize: 76, lineHeight: 1.02, color: "#F7931E", fontStyle: "italic" }}>memorable.</span>
            <span style={{ marginTop: 28, fontSize: 28, color: "#6B625B" }}>
              Corporate gifts and branded pouches, delivered across Sri Lanka.
            </span>
          </div>
          <span style={{ fontSize: 24, color: "#BD5D0A" }}>giftery.lk</span>
        </div>
        <div style={{ display: "flex", flex: 1, padding: 30, paddingLeft: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 40 }} />
        </div>
      </div>
    ),
    size,
  );
}
