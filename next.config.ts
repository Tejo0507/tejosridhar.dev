import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Everything the page loads comes from this site; nothing is fetched from third parties in the browser.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), hid=(), midi=(), magnetometer=(), gyroscope=(), accelerometer=(), display-capture=(), interest-cohort=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// People type or share these; the site is one page, so send them to the right section.
const sectionPaths = ["about", "work", "projects", "research", "skills", "github", "experience", "contact"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // The old .me domain still points here: send it to the one real address
      // so Google never sees a second copy of the site.
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "(www\\.)?tejosridhar\\.me" }],
        destination: "https://www.tejosridhar.dev/:path*",
        permanent: true,
      },
      // Section paths always point at the same section, so the redirect is permanent.
      ...sectionPaths.map((s) => ({
        source: `/${s}`,
        destination: `/#${s === "projects" ? "work" : s}`,
        permanent: true,
      })),
      { source: "/home", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:p(resume|cv|resume.pdf|cv.pdf)", destination: "/Tejo_Sridhar_Resume.pdf", permanent: false },
    ];
  },
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The résumé should not be indexed by search engines.
      { source: "/:file(.*\\.pdf)", headers: [{ key: "X-Robots-Tag", value: "noindex, noarchive" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
};

export default nextConfig;
