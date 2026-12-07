import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin", "latin-ext"], display: "swap" });
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin", "latin-ext"],
  style: ["italic", "normal"],
  display: "swap",
});

// Nonce tabanlı güvenlik politikası için bütün sayfalar istek anında üretilir.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_ADRESI || "http://localhost:3000"),
  title: { default: SITE.ad, template: `%s | ${SITE.kisaAd}` },
  description: SITE.aciklama,
  openGraph: { type: "website", locale: "tr_TR", siteName: SITE.ad },
};

export const viewport: Viewport = { themeColor: "#eeeef0", width: "device-width", initialScale: 1 };

export default function KokDuzen({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${manrope.variable} ${bodoni.variable} antialiased`}>
      <body className="min-h-dvh">
        {/* JavaScript kapalıysa kaydırma animasyonları içeriği gizlemesin. */}
        <noscript>
          <style>{`[data-belir],[data-belir] .s{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
