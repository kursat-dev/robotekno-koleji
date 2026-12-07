import { SifreFormu } from "@/components/yonetim/Formlar";
import { PanelBasligi } from "@/components/yonetim/Ortak";
import { yoneticiGerekli } from "@/lib/oturum";

export default async function Hesap() {
  const ben = await yoneticiGerekli();
  return (
    <>
      <PanelBasligi baslik="Hesabım" aciklama={ben.eposta} />
      <h2 className="mb-4 text-[20px] tracking-[-0.035em]">Şifre değiştir</h2>
      <SifreFormu />
    </>
  );
}
