import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { PanelBasligi, Rozet } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { tarihYaz } from "@/lib/bicim";
import { yoneticiGerekli } from "@/lib/oturum";
import { BASVURU_TURLERI, TURLER, TUR_LISTESI, type BasvuruTuru } from "@/lib/turler";

export default async function GenelBakis() {
  const ben = await yoneticiGerekli();
  const db = await vt();
  const [sayilar, sonBasvurular, [{ n: yeni }]] = await Promise.all([
    db.select({ tur: schema.icerikler.tur, n: count() }).from(schema.icerikler).groupBy(schema.icerikler.tur),
    db.select().from(schema.basvurular).orderBy(desc(schema.basvurular.olusturma)).limit(5),
    db.select({ n: count() }).from(schema.basvurular).where(eq(schema.basvurular.durum, "yeni")),
  ]);
  const adet = (t: string) => sayilar.find((s) => s.tur === t)?.n ?? 0;

  return (
    <>
      <PanelBasligi baslik={`Hoş geldiniz${ben.ad ? `, ${ben.ad}` : ""}`} aciklama="Sitedeki içerikleri buradan yönetebilirsiniz." />

      <h2 className="etiket mb-3">Hızlı ekle</h2>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {TUR_LISTESI.map((t) => (
          <Link key={t} href={`/kurumyetkilipaneli/icerik/${TURLER[t].yol}/yeni`} className="group rounded-2xl border border-cizgi p-4 transition-colors hover:border-murekkep">
            <span className="text-[13.5px] text-soluk">{adet(t)} kayıt</span>
            <span className="mt-6 block text-[18px] font-medium tracking-[-0.035em]">+ {TURLER[t].tekil} ekle</span>
          </Link>
        ))}
      </div>

      <div className="mt-10 mb-3 flex items-center justify-between">
        <h2 className="etiket">
          Son başvurular {yeni > 0 && <span className="ml-1 rounded-full bg-vurgu px-2 py-0.5 text-white normal-case">{yeni} yeni</span>}
        </h2>
        <Link href="/kurumyetkilipaneli/basvurular" className="text-[14px] font-medium underline underline-offset-2">
          Tümünü gör
        </Link>
      </div>
      {sonBasvurular.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-cizgi bg-yumusak/60 px-5 py-10 text-center text-[15px] text-ikincil">Henüz başvuru yok.</p>
      ) : (
        <ul className="divide-y divide-cizgi rounded-2xl border border-cizgi">
          {sonBasvurular.map((b) => (
            <li key={b.id}>
              <Link href={`/kurumyetkilipaneli/basvurular/${b.id}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3.5 hover:bg-yumusak">
                <span className="min-w-0">
                  <span className="block truncate text-[15.5px] font-medium">{b.ogrenciAd}</span>
                  <span className="block text-[13.5px] text-ikincil">
                    {[BASVURU_TURLERI[b.tur as BasvuruTuru]?.ad, b.sinif, tarihYaz(b.olusturma, true)].filter(Boolean).join(" · ")}
                  </span>
                </span>
                {b.durum === "yeni" && <Rozet ton="turuncu">Yeni</Rozet>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
