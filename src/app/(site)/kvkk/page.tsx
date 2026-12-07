import type { Metadata } from "next";
import { Bolum, SayfaBasligi } from "@/components/Parcalar";
import { SITE, VERI_SORUMLUSU } from "@/lib/site";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", description: "Kişisel verilerin işlenmesine ilişkin aydınlatma metni." };

// Bu metin sitenin gerçekte topladığı verilere göre hazırlanmış bir taslaktır; okulun hukuk danışmanınca gözden geçirilmelidir.
const BOLUMLER: { baslik: string; paragraflar: string[]; liste?: string[] }[] = [
  {
    baslik: "1. Veri sorumlusu",
    paragraflar: [
      `6698 sayılı Kişisel Verilerin Korunması Kanunu (“Kanun”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${SITE.ad}’ni işleten ${VERI_SORUMLUSU} (“Okul”) tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
      `Adres: ${SITE.adres}`,
    ],
  },
  {
    baslik: "2. İşlenen kişisel veriler",
    paragraflar: ["Bu sitedeki Erken Kayıt ve Bursluluk Sınavı başvuru formları aracılığıyla yalnızca aşağıdaki veriler toplanır:"],
    liste: [
      "Öğrenciye ait: ad soyad, sınıf, hâlen öğrenim gördüğü okul",
      "Yalnızca Bursluluk Sınavı başvurusunda öğrenciye ait: T.C. kimlik numarası, telefon numarası ve seçilen sınav oturumu",
      "Veliye ait: ad soyad, cep telefonu numarası, e-posta adresi (isteğe bağlı)",
      "Formda “eklemek istedikleriniz” alanına kendi isteğinizle yazdığınız bilgiler",
      "Başvurunun yapıldığı tarih ve saat ile açık rıza onayının verildiği zaman",
      "Ticari elektronik ileti izni verip vermediğiniz ve izin verdiyseniz zamanı",
    ],
  },
  {
    baslik: "3. İşleme amaçları",
    paragraflar: ["Kişisel verileriniz yalnızca şu amaçlarla işlenir:"],
    liste: [
      "Erken kayıt ve bursluluk sınavı başvurularının alınması ve değerlendirilmesi",
      "Başvuruyla ilgili olarak veliyle iletişime geçilmesi; sınav, görüşme ve kayıt süreçleri hakkında bilgi verilmesi",
      "Bursluluk sınavına katılacak öğrencinin kimliğinin doğrulanması ve sınav kaydının oluşturulması",
      "Başvuru kayıtlarının tutulması ve yasal yükümlülüklerin yerine getirilmesi",
      "Yalnızca ayrıca izin vermeniz hâlinde: e-posta ve SMS ile duyuru, bülten, kutlama, anket ve kampanya bilgisi gönderilmesi",
    ],
  },
  {
    baslik: "4. Toplama yöntemi ve hukuki sebep",
    paragraflar: [
      "Verileriniz, bu sitedeki başvuru formlarını doldurup göndermeniz yoluyla elektronik ortamda toplanır.",
      "Veriler; Kanun’un 5. maddesinin 1. fıkrası uyarınca formda verdiğiniz açık rızaya ve 2. fıkrası uyarınca bir sözleşmenin kurulmasıyla doğrudan doğruya ilgili olması ile Okul’un meşru menfaati hukuki sebeplerine dayanılarak işlenir. 18 yaşından küçük öğrencilere ait veriler, velisinin onayıyla işlenir.",
    ],
  },
  {
    baslik: "5. Aktarım",
    paragraflar: [
      "Kişisel verileriniz satılmaz. Ticari elektronik ileti izni verdiyseniz iletişim bilgileriniz, yalnızca SMS ve e-posta gönderiminin yapılabilmesi için, gerekli güvenlik önlemleri alınarak bu hizmeti sağlayan firmalarla paylaşılır. Veriler, sitenin barındırma ve veritabanı hizmetini sağlayan hizmet sağlayıcıların sunucularında saklanır; bu sunucular yurt dışında bulunabilir. Veriler ayrıca yalnızca yasal bir zorunluluk bulunması hâlinde yetkili kamu kurum ve kuruluşlarıyla paylaşılabilir.",
    ],
  },
  {
    baslik: "6. Saklama süresi",
    paragraflar: [
      "Başvuru verileri, başvurunun sonuçlandırılması için gereken süre boyunca ve her hâlde ilgili eğitim-öğretim yılının sonuna kadar saklanır; kayıtla sonuçlanmayan başvurulara ait veriler bu sürenin sonunda silinir. Talebiniz hâlinde verileriniz daha önce de silinir.",
    ],
  },
  {
    baslik: "7. Haklarınız",
    paragraflar: ["Kanun’un 11. maddesi uyarınca Okul’a başvurarak:"],
    liste: [
      "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme",
      "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
      "Verilerin aktarıldığı üçüncü kişileri bilme",
      "Eksik ya da yanlış işlenmiş verilerin düzeltilmesini isteme",
      "Kanun’da öngörülen şartlar çerçevesinde verilerin silinmesini ya da yok edilmesini isteme",
      "Verdiğiniz açık rızayı dilediğiniz zaman geri alma",
      "Verilerin kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
    ],
  },
];

export default function KvkkSayfasi() {
  return (
    <>
      <SayfaBasligi etiket="Kişisel veriler" baslik="KVKK Aydınlatma Metni" aciklama="Başvuru formlarında paylaştığınız bilgileri nasıl kullandığımızı buradan okuyabilirsiniz." />
      <Bolum>
        <div className="mx-auto max-w-3xl text-[16.5px] leading-[1.7] text-[#2b2f3a]">
          {BOLUMLER.map((b) => (
            <section key={b.baslik} className="mb-10" data-belir>
              <h2 className="mb-3 text-[24px] tracking-[-0.045em] text-murekkep sm:text-[26px]">{b.baslik}</h2>
              {b.paragraflar.map((p) => (
                <p key={p} className="mb-3">
                  {p}
                </p>
              ))}
              {b.liste && (
                <ul className="mt-1 list-disc space-y-1.5 pl-5 marker:text-vurgu">
                  {b.liste.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section data-belir className="rounded-kart bg-yumusak p-6">
            <h2 className="mb-2 text-[22px] tracking-[-0.045em] text-murekkep">Başvuru</h2>
            <p>
              Haklarınıza ilişkin taleplerinizi{" "}
              <a href={`mailto:${SITE.eposta}`} className="font-medium underline underline-offset-2">
                {SITE.eposta}
              </a>{" "}
              adresine e-posta göndererek ya da yukarıdaki adrese yazılı olarak iletebilirsiniz. Talebiniz en geç otuz gün içinde yanıtlanır.
            </p>
          </section>
        </div>
      </Bolum>
    </>
  );
}
