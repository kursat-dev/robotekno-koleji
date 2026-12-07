import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const adres = process.env.SITE_ADRESI || "http://localhost:3000";
  // Panel adresi burada bilerek anılmaz; panel sayfaları "noindex" başlığıyla korunur.
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${adres}/sitemap.xml` };
}
