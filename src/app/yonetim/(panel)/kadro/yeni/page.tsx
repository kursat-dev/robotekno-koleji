import { KadroFormu } from "@/components/yonetim/Formlar";
import { PanelBasligi } from "@/components/yonetim/Ortak";
import { yoneticiGerekli } from "@/lib/oturum";

export default async function YeniKisi() {
  await yoneticiGerekli();
  return (
    <div className="max-w-3xl">
      <PanelBasligi baslik="Yeni kişi" />
      <KadroFormu kayit={null} />
    </div>
  );
}
