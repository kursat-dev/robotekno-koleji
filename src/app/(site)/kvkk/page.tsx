import type { Metadata } from "next";
import { Bolum, SayfaBasligi } from "@/components/Parcalar";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni" };

// YER TUTUCU: Asıl aydınlatma ve açık rıza metinleri okuldan gelince bu sayfaya konacak.
export default function KvkkSayfasi() {
  return (
    <>
      <SayfaBasligi etiket="kişisel veriler" baslik="KVKK Aydınlatma Metni" />
      <Bolum>
        <div className="mx-auto max-w-3xl space-y-5 text-[17px] leading-[1.7] text-[#2b2b2d]">
          <p className="rounded-2xl border border-dashed border-vurgu bg-[#fff4f0] px-5 py-4 text-[15px] text-[#8a2c10]">
            <strong>Yer tutucu metin.</strong> Okulun onayladığı 6698 sayılı Kanun kapsamındaki aydınlatma metni ve açık rıza metni buraya eklenecektir.
            Aşağıdaki başlıklar yalnızca sayfanın düzenini göstermek içindir.
          </p>
          <h2 className="pt-4 text-[26px] tracking-[-0.045em] text-murekkep">Veri sorumlusu</h2>
          <p>{SITE.ad} — {SITE.adres}</p>
          <h2 className="pt-4 text-[26px] tracking-[-0.045em] text-murekkep">Toplanan veriler ve amaç</h2>
          <p>
            Başvuru formlarında öğrencinin adı soyadı, sınıfı ve okulu ile velinin adı soyadı, telefon numarası ve (isteğe bağlı) e-posta adresi
            toplanır. Bu veriler yalnızca başvurunun değerlendirilmesi ve veliyle iletişime geçilmesi amacıyla kullanılır. [Metin okuldan gelecek.]
          </p>
          <h2 className="pt-4 text-[26px] tracking-[-0.045em] text-murekkep">Haklarınız ve başvuru</h2>
          <p>
            Kanun’un 11. maddesindeki haklarınız ve verilerinizin silinmesi talebi için{" "}
            <a href={`mailto:${SITE.eposta}`} className="underline underline-offset-2">
              {SITE.eposta}
            </a>{" "}
            adresine yazabilirsiniz. [Metin okuldan gelecek.]
          </p>
        </div>
      </Bolum>
    </>
  );
}
