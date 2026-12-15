import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/help", destination: "/contact", permanent: true },
      { source: "/support", destination: "/contact", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/legal", destination: "/terms", permanent: true },
      { source: "/impressum", destination: "/terms", permanent: true },
      { source: "/imprint", destination: "/terms", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      { source: "/faqs", destination: "/faq", permanent: true },
      { source: "/questions", destination: "/faq", permanent: true },
      { source: "/services", destination: "/what-we-offer", permanent: true },
      { source: "/features", destination: "/what-we-offer", permanent: true },
      { source: "/tools", destination: "/what-we-offer", permanent: true },
      { source: "/calculators", destination: "/what-we-offer", permanent: true },
      { source: "/offerings", destination: "/what-we-offer", permanent: true },
      { source: "/ubereats-calculator", destination: "/restaurant-delivery", permanent: true },
      { source: "/doordash-calculator", destination: "/restaurant-delivery", permanent: true },
      { source: "/deliverect-calculator", destination: "/restaurant-delivery", permanent: true },
      { source: "/dropshipping-calculator", destination: "/dropshipping", permanent: true },
      { source: "/etsy-calculator", destination: "/dropshipping", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        missing: [{ type: "query", key: "embed", value: "1" }],
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/(.*)",
        has: [{ type: "query", key: "embed", value: "1" }],
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
