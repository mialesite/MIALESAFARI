import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The default X-Powered-By header advertises the framework and its version
  // surface to anyone probing the site, and nothing in the app depends on it.
  poweredByHeader: false,
  images: {
    // AVIF was measured against WebP on this library and lost: at the same
    // quality number the AVIF derivatives came out 45-70% larger, and the
    // quality that finally breaks even (55 at effort 9) costs about 56s of CPU
    // per derivative, which an on-demand optimizer cannot spend. Staying on WebP.
    formats: ["image/webp"],
    // Library sources are capped at 1600px wide, so widths above that would
    // only ever return an upscale. 828 and 896 sit between the standard device
    // widths because they are what this layout needs on a retina screen: the
    // archive tile measures 405px and the expedition card 427px at 1440, so
    // without these two rungs both round up from 810/854 to the 1024 rung and
    // pay for a third more pixels than they display.
    deviceSizes: [320, 420, 640, 768, 828, 896, 1024, 1280, 1600],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    qualities: [60, 70, 75, 80],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Only the client's own CMS uploads remain remote; every editorial photo
    // ships from /images.
    remotePatterns: [{ protocol: "https", hostname: "uploads.mushazsafari.com" }],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
