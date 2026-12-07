import type { Metadata } from "next";
import { BasvuruSayfasi } from "@/components/BasvuruSayfasi";
import { BURSLULUK_SON_BASVURU } from "@/lib/site";

export const metadata: Metadata = { title: "Bursluluk Sınavı Başvurusu", description: "Bursluluk sınavı için çevrim içi başvuru formu." };

export default function Sayfa() {
  return (
    <BasvuruSayfasi
      tur="bursluluk"
      sonTarih={BURSLULUK_SON_BASVURU || undefined}
      baslik="Bursluluk Sınavı"
      aciklama="8 ve 9. sınıf öğrencileri için. Sınav 10 Ocak 2027 günü saat 10.00’da. Formu doldurun, bilgi vermek için sizi arayalım."
      adimlar={["Formu doldurup gönderin.", "Sizi arayıp sınav hakkında bilgi verelim.", "Öğrencimiz sınava katılsın; sonucu size bildirelim."]}
    />
  );
}
