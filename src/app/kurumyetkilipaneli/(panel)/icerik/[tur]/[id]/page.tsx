import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { IcerikFormu } from "@/components/yonetim/Formlar";
import { PanelBasligi } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { girdiTarihi } from "@/lib/bicim";
import { yoneticiGerekli } from "@/lib/oturum";
import { TURLER, turBul } from "@/lib/turler";

export default async function IcerikDuzenle({ params }: { params: Promise<{ tur: string; id: string }> }) {
  await yoneticiGerekli();
  const p = await params;
  const tur = turBul(p.tur);
  const id = Number(p.id);
  if (!tur || !Number.isInteger(id)) notFound();
  const t = TURLER[tur];
  const db = await vt();
  const [kayit] = await db.select().from(schema.icerikler).where(and(eq(schema.icerikler.id, id), eq(schema.icerikler.tur, tur)));
  if (!kayit) notFound();
  return (
    <div className="max-w-3xl">
      <PanelBasligi baslik={`${t.tekil} düzenle`} />
      {kayit.yayinda && (
        <p className="-mt-3 mb-6 text-[14.5px]">
          <Link href={`/${t.yol}/${kayit.slug}`} target="_blank" className="underline underline-offset-2">
            Sitede görüntüle ↗
          </Link>
        </p>
      )}
      <IcerikFormu key={kayit.guncelleme.getTime()} tur={tur} turAdi={t.tekil} geriYol={`/kurumyetkilipaneli/icerik/${t.yol}`} kayit={kayit} tarihDegeri={girdiTarihi(kayit.tarih)} />
    </div>
  );
}
