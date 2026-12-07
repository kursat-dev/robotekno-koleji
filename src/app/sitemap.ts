import type { MetadataRoute } from "next";
import { TURLER, TUR_LISTESI } from "@/lib/turler";
import { icerikListesi } from "@/lib/veri";

// İçerik veritabanından geldiği için derleme anında değil, istek anında üretilir.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const adres = process.env.SITE_ADRESI || "http://localhost:3000";
  const sabit = ["", "/kadro", "/iletisim", "/bursluluk-sinavi", "/erken-kayit", "/kvkk", ...TUR_LISTESI.map((t) => `/${TURLER[t].yol}`)];
  const icerik = (await Promise.all(TUR_LISTESI.map((t) => icerikListesi(t, 500)))).flat();
  return [
    ...sabit.map((y) => ({ url: `${adres}${y}` })),
    ...icerik.map((i) => ({ url: `${adres}/${TURLER[i.tur as keyof typeof TURLER].yol}/${i.slug}`, lastModified: i.guncelleme })),
  ];
}
