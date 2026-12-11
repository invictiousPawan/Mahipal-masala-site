import analyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = analyzer({ enabled: process.env.ANALYZE === "true" });

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  experimental: { optimizePackageImports: ["lucide-react", "framer-motion"] },
  images: {
    // WebP only: AVIF is smaller but much slower to encode on first request.
    // Add "image/avif" back in front if you host on Vercel or a fast server.
    formats: ["image/webp"],
    minimumCacheTTL: 86400,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};
export default withBundleAnalyzer(nextConfig);
