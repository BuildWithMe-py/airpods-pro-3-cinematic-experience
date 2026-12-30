import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Exact SHA-256 hash of next/image's hardcoded fill style attribute:
// "position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent"
const nextImageFillStyleHash =
  "'sha256-ZDrxqUOB4m/L0JWL/+gS52g1CRH0l/qwMhjTw5Z/Fsc='";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  `style-src 'self' ${isProd ? `'unsafe-hashes' ${nextImageFillStyleHash}` : "'unsafe-inline'"}`,
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "frame-src 'none'",
  "media-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
].join("; ");

const httpsContentSecurityPolicy = `${contentSecurityPolicy}; upgrade-insecure-requests`;

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), accelerometer=(), gyroscope=(), magnetometer=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,

  cacheComponents: true,
  partialPrefetching: true,
  images: {
    localPatterns: [
      { pathname: "/images/buy/airpods-pro-3-showcase.jpg", search: "" },
      {
        pathname: "/images/hero/vmr-output-jpg-frames/ezgif-frame-001.jpg",
        search: "",
      },
      {
        pathname: "/images/hero/vmr-output-jpg-frames/ezgif-frame-030.jpg",
        search: "",
      },
      {
        pathname: "/images/hero/vmr-output-jpg-frames/ezgif-frame-060.jpg",
        search: "",
      },
    ],
    qualities: [75],
    dangerouslyAllowSVG: false,
    minimumCacheTTL: 2592000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      ...(isProd
        ? [
            {
              source: "/(.*)",
              has: [
                {
                  type: "header" as const,
                  key: "x-forwarded-proto",
                  value: "https",
                },
              ],
              headers: [
                {
                  key: "Content-Security-Policy",
                  value: httpsContentSecurityPolicy,
                },
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains",
                },
              ],
            },
          ]
        : []),
    ];
  },
};

export default nextConfig;