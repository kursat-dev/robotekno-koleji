import { notFound } from "next/navigation";
import { IcerikFormu } from "@/components/yonetim/Formlar";
import { PanelBasligi } from "@/components/yonetim/Ortak";
import { girdiTarihi } from "@/lib/bicim";
import { yoneticiGerekli } from "@/lib/oturum";
import { TURLER, turBul } from "@/lib/turler";

export default async function YeniIcerik({ params }: { params: Promise<{ tur: string }> }) {
  await yoneticiGerekli();
  const tur = turBul((await params).tur);
  if (!tur) notFound();
  const t = TURLER[tur];
  return (
    <div className="max-w-3xl">
      <PanelBasligi baslik={`Yeni ${t.tekil.toLocaleLowerCase("tr-TR")}`} />
      <IcerikFormu tur={tur} turAdi={t.tekil} geriYol={`/kurumyetkilipaneli/icerik/${t.yol}`} kayit={null} tarihDegeri={girdiTarihi(new Date())} />
    </div>
  );
}
