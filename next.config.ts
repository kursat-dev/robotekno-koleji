import type { NextConfig } from "next";

// Not: İçerik Güvenlik Politikası (CSP) her istekte üretilen nonce ile src/proxy.ts içinde eklenir.
// Nonce tabanlı CSP statik ön-üretimle bağdaşmadığı için cacheComponents kapalıdır; sayfalar istek anında üretilir.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["@electric-sql/pglite"],
  experimental: {
    serverActions: { bodySizeLimit: "5mb" },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    localPatterns: [{ pathname: "/yuklemeler/**" }, { pathname: "/marka/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
