import type { NextConfig } from "next";

// try.axelp.dev shows the /try page at its root. The rest of the site stays on the main domain.
const onTryDomain = [{ type: "host" as const, value: "try.axelp.dev" }];

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ["terminal.local"],
  // Images are served directly from Supabase Storage or their original URL.
  // This avoids adding a paid image service to a small personal site.
  images: { unoptimized: true },
  // Pages that were prefetched or visited stay in the browser for a few minutes, so moving around is instant.
  experimental: { staleTimes: { dynamic: 120, static: 300 } },
  async rewrites() {
    return { beforeFiles: [{ source: "/", has: onTryDomain, destination: "/try" }], afterFiles: [], fallback: [] };
  },
  async redirects() {
    // Slugs have no dots, so screenshots such as /projects/kanto.jpg still load on the subdomain.
    return [
      { source: "/try", has: onTryDomain, destination: "https://try.axelp.dev/", permanent: false },
      ...["/:page(projects|blog|uses|admin|login)", "/:page(projects|blog|admin)/:path([^.]+)"].map((source) => (
        { source, has: onTryDomain, destination: source.includes(":path") ? "https://axelp.dev/:page/:path" : "https://axelp.dev/:page", permanent: false }
      )),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ] },
      { source: "/admin/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
      { source: "/login", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
    ];
  },
};
export default config;
