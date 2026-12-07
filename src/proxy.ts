import { NextRequest, NextResponse } from "next/server";
import { CEREZ } from "@/lib/cerez";

export function proxy(istek: NextRequest) {
  const yol = istek.nextUrl.pathname;

  // İlk süzgeç: oturum çerezi yoksa yönetim sayfalarına hiç girilmez.
  // Asıl yetki denetimi her sayfada ve her sunucu eyleminde ayrıca yapılır.
  if (yol.startsWith("/kurumyetkilipaneli") && yol !== "/kurumyetkilipaneli/giris" && !istek.cookies.has(CEREZ)) {
    return NextResponse.redirect(new URL("/kurumyetkilipaneli/giris", istek.url));
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const gelistirme = process.env.NODE_ENV === "development";
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${gelistirme ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https://*.public.blob.vercel-storage.com",
    "font-src 'self'",
    `connect-src 'self'${gelistirme ? " ws:" : ""}`,
    "frame-src https://www.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(gelistirme ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const basliklar = new Headers(istek.headers);
  basliklar.set("x-nonce", nonce);
  basliklar.set("Content-Security-Policy", csp);

  const yanit = NextResponse.next({ request: { headers: basliklar } });
  yanit.headers.set("Content-Security-Policy", csp);
  yanit.headers.set("X-Content-Type-Options", "nosniff");
  yanit.headers.set("X-Frame-Options", "DENY");
  yanit.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  yanit.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), browsing-topics=()");
  yanit.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  if (!gelistirme) yanit.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  if (yol.startsWith("/kurumyetkilipaneli")) {
    yanit.headers.set("Cache-Control", "no-store");
    yanit.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return yanit;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico|marka/|yuklemeler/).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
