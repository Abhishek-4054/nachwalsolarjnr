import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = `${siteConfig.name} - Rooftop Solar Installation in Mandi, Himachal Pradesh`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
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
          background: "linear-gradient(135deg, #0F5132 0%, #092D1C 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              background: "linear-gradient(135deg, #16A34A, #0F5132)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
            }}
          >
            ☀️
          </div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>Nachwal Solar Agency</div>
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, marginTop: 48, maxWidth: 900, lineHeight: 1.15 }}>
          Powering Himachal, One Rooftop at a Time
        </div>
        <div style={{ fontSize: 26, marginTop: 24, color: "#FACC15", fontWeight: 600 }}>
          PM Surya Ghar Yojana &middot; Rooftop Solar &middot; Mandi District
        </div>
      </div>
    ),
    { ...size }
  );
}
