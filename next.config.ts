import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: __dirname },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Adresses de l'ancien site IONOS, pour garder les visites venant de Google.
  async redirects() {
    return [
      { source: "/nos-services", destination: "/services", permanent: true },
      { source: "/nos-services/creation-de-site-internet", destination: "/services#site-internet", permanent: true },
      { source: "/nos-services/montage-d-ordinateur-sur-mesure", destination: "/services#pc-sur-mesure", permanent: true },
      { source: "/nos-services/depannage-et-reparation", destination: "/services#depannage", permanent: true },
      { source: "/nos-services/:path*", destination: "/services", permanent: true },
      { source: "/entretien-et-nettoyage", destination: "/services#maintenance", permanent: true },
      { source: "/newpage", destination: "/services#vente", permanent: true },
      { source: "/newpage1b3c91e5", destination: "/services", permanent: true },
      // Fiches de l'ancienne boutique en ligne (ex. /Office-2019-p138957107).
      { source: "/:fiche(.+-[cp]\\d{6,})", destination: "/services#vente", permanent: true },
    ];
  },
};

export default nextConfig;
