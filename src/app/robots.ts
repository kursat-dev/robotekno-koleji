import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const adres = process.env.SITE_ADRESI || "http://localhost:3000";
  return { rules: { userAgent: "*", allow: "/", disallow: "/yonetim" }, sitemap: `${adres}/sitemap.xml` };
}
