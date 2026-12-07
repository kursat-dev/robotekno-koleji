import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { desc, eq } from "drizzle-orm";
import { Bildirim, Bos, PanelBasligi, Rozet } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { tarihYaz } from "@/lib/bicim";
import { yoneticiGerekli } from "@/lib/oturum";
import { TURLER, turBul } from "@/lib/turler";

type Girdi = { params: Promise<{ tur: string }>; searchParams: Promise<{ kaydedildi?: string; silindi?: string }> };

export default async function IcerikListesi({ params, searchParams }: Girdi) {
  await yoneticiGerekli();
  const tur = turBul((await params).tur);
  if (!tur) notFound();
  const t = TURLER[tur];
  const db = await vt();
  const liste = await db.select().from(schema.icerikler).where(eq(schema.icerikler.tur, tur)).orderBy(desc(schema.icerikler.tarih), desc(schema.icerikler.id)).limit(500);

  return (
    <>
      <PanelBasligi baslik={t.cogul} aciklama={`${liste.length} kayıt`} eylem={{ ad: `${t.tekil} ekle`, yol: `/kurumyetkilipaneli/icerik/${t.yol}/yeni` }} />
      <Bildirim p={await searchParams} />
      {liste.length === 0 ? (
        <Bos>Henüz {t.tekil.toLocaleLowerCase("tr-TR")} eklenmedi. Sağ üstteki düğmeyle ilkini ekleyebilirsiniz.</Bos>
      ) : (
        <ul className="divide-y divide-cizgi rounded-2xl border border-cizgi">
          {liste.map((i) => (
            <li key={i.id}>
              <Link href={`/kurumyetkilipaneli/icerik/${t.yol}/${i.id}`} className="flex items-center gap-4 px-3 py-3 hover:bg-yumusak sm:px-4">
                {tur !== "duyuru" && (
                  <span className="relative hidden size-14 shrink-0 overflow-hidden rounded-xl bg-yumusak sm:block">
                    {i.gorsel && <Image src={i.gorsel} alt="" fill sizes="56px" className="object-cover" />}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15.5px] font-medium">{i.baslik}</span>
                  <span className="block text-[13.5px] text-ikincil">{tarihYaz(i.tarih, tur === "etkinlik")}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center">
                  {i.oneCikan && <Rozet ton="mavi">Öne çıkan</Rozet>}
                  {i.yayinda ? <Rozet ton="yesil">Yayında</Rozet> : <Rozet>Taslak</Rozet>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
