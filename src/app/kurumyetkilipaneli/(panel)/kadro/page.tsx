import Image from "next/image";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Bildirim, Bos, PanelBasligi, Rozet } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { yoneticiGerekli } from "@/lib/oturum";

export default async function KadroListesi({ searchParams }: { searchParams: Promise<{ kaydedildi?: string; silindi?: string }> }) {
  await yoneticiGerekli();
  const db = await vt();
  const liste = await db.select().from(schema.kadro).orderBy(asc(schema.kadro.sira), asc(schema.kadro.id));
  return (
    <>
      <PanelBasligi baslik="Kadro" aciklama={`${liste.length} kişi`} eylem={{ ad: "Kişi ekle", yol: "/kurumyetkilipaneli/kadro/yeni" }} />
      <Bildirim p={await searchParams} />
      {liste.length === 0 ? (
        <Bos>Henüz kimse eklenmedi.</Bos>
      ) : (
        <ul className="divide-y divide-cizgi rounded-2xl border border-cizgi">
          {liste.map((k) => (
            <li key={k.id}>
              <Link href={`/kurumyetkilipaneli/kadro/${k.id}`} className="flex items-center gap-4 px-3 py-3 hover:bg-yumusak sm:px-4">
                <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-yumusak">
                  {k.gorsel && <Image src={k.gorsel} alt="" fill sizes="48px" className="object-cover" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15.5px] font-medium">{k.ad}</span>
                  <span className="block truncate text-[13.5px] text-ikincil">{k.unvan || "—"}</span>
                </span>
                <span className="text-[13px] text-soluk">Sıra {k.sira}</span>
                {!k.yayinda && <Rozet>Gizli</Rozet>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
