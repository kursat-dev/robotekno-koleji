import type { Metadata } from "next";
import Link from "next/link";
import { Bolum, SayfaBasligi } from "@/components/Parcalar";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ticari Elektronik İleti İzni",
  description: "Ticari elektronik ileti izni aydınlatma ve onay metni.",
};

// Okulun hâlihazırda kullandığı metindir; değiştirilmeden yayımlanır.
const PARAGRAFLAR = [
  "ÜNALLAR ÖZEL EĞİTİM HİZMETLERİ TİCARET LİMİTED ŞİRKETİ (Bundan sonra “Şirket” olarak anılacaktır.) olarak özel hayatın gizliliğine saygı duyuyor ve önem veriyoruz. Bu nedenle, sizleri 6698 sayılı Kişisel Verilerin Korunması Kanunu (Bundan sonra “KVKK” olarak anılacaktır.) ve Elektronik Ticaretin Düzenlenmesi Hakkında Kanun kapsamında bilgilendirmek isteriz.",
  "Şirket olarak, onay metninin doldurulması suretiyle elde ettiğimiz kimlik ve iletişim bilgilerinizden oluşan kişisel verileriniz, Müşteri Aydınlatma Metni kapsamında, E-posta ve SMS gönderimi faaliyetimize yönelik, ürün ve hizmetlerin pazarlama süreçlerinin planlanması, icrası ve müşteri memnuniyetine yönelik çalışmaların yürütülmesi amaçlarıyla, müşteri memnuniyeti anketlerinin gönderilmesi, özel günlerin kutlanması, bülten gönderimi yapılması ve kampanya, promosyon hizmetlerinin sizlerle paylaşımını sağlamak amacıyla KVKK ve Elektronik Ticaretin Düzenlenmesi Hakkında Kanun kapsamında onayınız alınarak işlenecektir. Kişisel verileriniz, bu doğrultuda SMS ve E-posta gönderiminin gerçekleştirilebilmesi için gerekli güvenlik önlemleri alınarak hizmet aldığımız firmalar ile paylaşılacaktır.",
  "KVKK’nın 11. maddesi kapsamında, ilgili kişi olarak haklarınız bulunmakta olup bu haklarınız ile ilgili taleplerinizi ekte yer alan İlgili Kişi Başvuru Formu’nu kullanmak suretiyle işletebilirsiniz.",
  "Müşteri Aydınlatma Metni’nde belirtilen amaçlar ile bağlantılı ve sınırlı olmak üzere tarafıma elektronik ortamdan E-posta ve SMS gönderilmesine onay veriyorum.",
];

export default function IletiIzniSayfasi() {
  return (
    <>
      <SayfaBasligi etiket="Kişisel veriler" baslik="Ticari Elektronik İleti İzni" aciklama="Aydınlatma ve onay metni." />
      <Bolum>
        <div className="mx-auto max-w-3xl text-[16.5px] leading-[1.7] text-[#2b2f3a]">
          {PARAGRAFLAR.map((p) => (
            <p key={p} className="mb-5" data-belir>
              {p}
            </p>
          ))}
          <section data-belir className="mt-10 rounded-kart bg-yumusak p-6">
            <h2 className="mb-2 text-[22px] tracking-[-0.045em] text-murekkep">İzin isteğe bağlıdır</h2>
            <p>
              Bu onayı vermeden de başvuru yapabilirsiniz. Verdiğiniz izni dilediğiniz zaman{" "}
              <a href={`mailto:${SITE.eposta}`} className="font-medium underline underline-offset-2">
                {SITE.eposta}
              </a>{" "}
              adresine yazarak geri alabilirsiniz. Başvuru formlarındaki verilerin nasıl işlendiğini{" "}
              <Link href="/kvkk" className="font-medium underline underline-offset-2">
                KVKK Aydınlatma Metni
              </Link>
              ’nde okuyabilirsiniz.
            </p>
          </section>
        </div>
      </Bolum>
    </>
  );
}
