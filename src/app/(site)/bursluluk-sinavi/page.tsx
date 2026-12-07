import type { Metadata } from "next";
import { BasvuruSayfasi } from "@/components/BasvuruSayfasi";

export const metadata: Metadata = { title: "Bursluluk Sınavı Başvurusu", description: "Bursluluk sınavı için çevrim içi başvuru formu." };

export default function Sayfa() {
  return (
    <BasvuruSayfasi
      tur="bursluluk"
      baslik="Bursluluk Sınavı"
      aciklama="Bursluluk sınavına katılmak için formu doldurun; sınav tarihi ve yeri için sizi arayalım."
      adimlar={["Formu doldurup gönderin.", "Sizi arayıp sınav günü ve saati hakkında bilgi verelim.", "Öğrencimiz sınava katılsın; sonucu size bildirelim."]}
    />
  );
}
