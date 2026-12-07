import type { Metadata } from "next";
import { BasvuruSayfasi } from "@/components/BasvuruSayfasi";

export const metadata: Metadata = { title: "Erken Kayıt Başvurusu", description: "8, 9 ve 10. sınıflar için erken kayıt başvuru formu." };

export default function Sayfa() {
  return (
    <BasvuruSayfasi
      tur="erken_kayit"
      baslik="Erken Kayıt"
      aciklama="8, 9 ve 10. sınıf öğrencileri için erken kayıt başvurusu. Formu doldurun, sizi arayalım."
      adimlar={["Formu doldurup gönderin.", "Sizi arayıp görüşme için uygun bir gün belirleyelim.", "Okulumuzu gezin, kayıt koşullarını birlikte konuşalım."]}
    />
  );
}
