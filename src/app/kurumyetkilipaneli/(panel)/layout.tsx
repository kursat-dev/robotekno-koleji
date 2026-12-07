import type { Metadata } from "next";
import Link from "next/link";
import { and, count, eq } from "drizzle-orm";
import { cikisYap } from "@/app/kurumyetkilipaneli/eylemler";
import { Marka } from "@/components/Marka";
import { PanelMenu } from "@/components/yonetim/PanelMenu";
import { vt, schema } from "@/db";
import { yoneticiGerekli } from "@/lib/oturum";
import { TURLER, TUR_LISTESI } from "@/lib/turler";

export const metadata: Metadata = { title: { default: "Yönetim", template: "%s | Yönetim" }, robots: { index: false, follow: false } };

export default async function PanelDuzeni({ children }: { children: React.ReactNode }) {
  const ben = await yoneticiGerekli();
  const db = await vt();
  const [{ n: yeni }] = await db.select({ n: count() }).from(schema.basvurular).where(and(eq(schema.basvurular.durum, "yeni")));

  const ogeler = [
    { ad: "Genel bakış", yol: "/kurumyetkilipaneli" },
    ...TUR_LISTESI.map((t) => ({ ad: TURLER[t].cogul, yol: `/kurumyetkilipaneli/icerik/${TURLER[t].yol}` })),
    { ad: "Kadro", yol: "/kurumyetkilipaneli/kadro" },
    { ad: "Başvurular", yol: "/kurumyetkilipaneli/basvurular", rozet: yeni },
    { ad: "Hesabım", yol: "/kurumyetkilipaneli/hesap" },
  ];

  return (
    <div className="mx-auto max-w-[1280px] p-2 sm:p-3 lg:grid lg:grid-cols-[250px_1fr] lg:gap-3">
      <aside className="rounded-[22px] bg-white p-3 lg:sticky lg:top-3 lg:h-[calc(100dvh-1.5rem)] lg:p-4">
        <div className="flex h-full flex-col gap-3 lg:gap-6">
          <div className="flex items-center justify-between px-1.5 pt-1">
            <Marka />
            <form action={cikisYap} className="lg:hidden">
              <button type="submit" className="rounded-full border border-cizgi px-3 py-1.5 text-[13.5px] font-medium">
                Çıkış
              </button>
            </form>
          </div>
          <PanelMenu ogeler={ogeler} />
          <div className="mt-auto hidden flex-col gap-2 border-t border-cizgi pt-4 lg:flex">
            <p className="truncate px-1.5 text-[13.5px] text-soluk">{ben.ad || ben.eposta}</p>
            <Link href="/" target="_blank" className="dugme dugme-cizgi !min-h-10">
              Siteyi görüntüle
            </Link>
            <form action={cikisYap}>
              <button type="submit" className="dugme w-full !min-h-10 text-ikincil hover:bg-yumusak">
                Çıkış yap
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="mt-2 min-w-0 rounded-[22px] bg-white p-5 sm:p-8 lg:mt-0 lg:min-h-[calc(100dvh-1.5rem)]">{children}</main>
    </div>
  );
}
