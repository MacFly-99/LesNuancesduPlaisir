import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "./config";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

interface OgImageOptions {
  title: string;
  subtitle?: string;
}

export function renderOgImage({ title, subtitle }: OgImageOptions) {
  const displayUrl = SITE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        background: "linear-gradient(135deg, #faf7f2 0%, #f0e8dc 100%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: "#c97b63",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          NP
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#4a2c3f" }}>
            {SITE_NAME}
          </div>
          <div style={{ fontSize: 20, color: "#8a7a82", marginTop: 4 }}>
            {SITE_TAGLINE}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            color: "#4a2c3f",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 30,
              color: "#8a7a82",
              marginTop: 24,
              lineHeight: 1.3,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          color: "#8a7a82",
        }}
      >
        <div>Sexothérapie · Haut Valromey · France</div>
        <div>{displayUrl}</div>
      </div>
    </div>,
    OG_SIZE,
  );
}
