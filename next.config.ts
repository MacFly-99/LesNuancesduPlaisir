import type { NextConfig } from "next";

// Détecte si on est en production (sur Vercel)
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  // Masque la version de Next.js
  poweredByHeader: false,

  async headers() {
    // En local, on ne met AUCUN header pour ne pas casser le HMR (Fast Refresh)
    if (!isProd) {
      return [];
    }

    // En production, on active le bouclier
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "X-Frame-Options",
            // SAMEORIGIN est requis pour que l'iframe de Cal.com s'affiche
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
