/** @type {import('next').NextConfig} */

// Security headers, added 2026-07-30 after a security review. Every response
// carries these. scripts/security-audit.mjs checks they stay present and that
// every third-party host a page loads from is allowed by the CSP below. If you
// add a new external script, embed, image host, or fetch() target anywhere in
// src/, you MUST add its host to the matching CSP directive here, or browsers
// will silently block it in production.
const csp = [
  "default-src 'self'",
  // 'unsafe-inline' is required by Next.js hydration scripts and the GA4 snippet.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self'",
  // GA4 beacons + the contact form's AJAX post to Web3Forms.
  "connect-src 'self' https://*.google-analytics.com https://www.googletagmanager.com https://api.web3forms.com",
  // YouTube demo embeds + Kuula 360 walkthrough embeds + the playable golf demo on /games (GitHub Pages).
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://kuula.co https://pzurisk.github.io",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://api.web3forms.com",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // Clips and pictures rarely change. Repeat visits use the saved copy for a day,
      // then refresh in the background.
      ...["/home/:file*", "/films/:file*", "/images/:file*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
      })),
    ];
  },
  // The site is weddings/elopements and music videos only (rebuild 2026-09). Old service
  // pages keep their code but are unreachable, so their links and rankings flow to the new pages.
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      to("/contact", "/elopements#date"),
      to("/services", "/elopements"),
      to("/wedding-photography", "/elopements"),
      to("/services/wedding-videography", "/elopements"),
      to("/services/wedding-photography", "/elopements"),
      to("/services/music-videos", "/music-videos"),
      to("/services/corporate", "/"),
      to("/services/documentary", "/"),
      to("/services/360-walkthroughs", "/"),
      to("/services/las-vegas-photographer", "/"),
      to("/ai-ads", "/"),
      to("/blog/what-ai-ad-production-costs", "/"),
      to("/blog/the-chair-tattoo-documentary", "/"),
    ];
  },
};

export default nextConfig;
