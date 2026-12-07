import type { Metadata } from "next";
import { Bolum, SayfaBasligi } from "@/components/Parcalar";
import { Simge } from "@/components/Simge";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "İletişim", description: `${SITE.ad} adres, telefon ve konum bilgileri.` };

export default function IletisimSayfasi() {
  const harita = `https://www.google.com/maps?q=${encodeURIComponent(SITE.haritaSorgu)}&hl=tr&z=16&output=embed`;
  const yolTarifi = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.haritaSorgu)}`;
  return (
    <>
      <SayfaBasligi etiket="iletişim" baslik="Bize ulaşın" aciklama="Sorularınız için arayın, yazın ya da okulumuza gelin." />
      <Bolum>
        <div className="grid gap-3 lg:grid-cols-[1fr_1.5fr]" data-belir>
          <div className="flex flex-col gap-2">
            <a href={`tel:${SITE.telefonBaglanti}`} className="group rounded-kart bg-yumusak p-6 transition-colors hover:bg-cerceve">
              <p className="etiket flex items-center gap-2">
                <Simge ad="telefon" boyut={15} /> Telefon
              </p>
              <p className="mt-6 text-[26px] tracking-[-0.045em]">{SITE.telefon}</p>
            </a>
            <a href={`mailto:${SITE.eposta}`} className="rounded-kart bg-yumusak p-6 transition-colors hover:bg-cerceve">
              <p className="etiket flex items-center gap-2">
                <Simge ad="eposta" boyut={15} /> E-posta
              </p>
              <p className="mt-6 text-[19px] tracking-[-0.035em] break-all">{SITE.eposta}</p>
            </a>
            <div className="rounded-kart bg-yumusak p-6">
              <p className="etiket flex items-center gap-2">
                <Simge ad="konum" boyut={15} /> Adres
              </p>
              <p className="mt-6 text-[19px] leading-[1.3] tracking-[-0.035em]">{SITE.adres}</p>
              <a href={yolTarifi} target="_blank" rel="noopener noreferrer" className="dugme dugme-koyu mt-5">
                Yol tarifi al <Simge ad="capraz" boyut={16} />
              </a>
            </div>
            <div className="rounded-kart bg-yumusak p-6">
              <p className="etiket flex items-center gap-2">
                <Simge ad="takvim" boyut={15} /> Çalışma saatleri
              </p>
              <dl className="mt-5 space-y-2 text-[16px]">
                {SITE.calismaSaatleri.map((c) => (
                  <div key={c.gun} className="flex justify-between gap-4">
                    <dt className="text-ikincil">{c.gun}</dt>
                    <dd className="font-medium">{c.saat}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="dugme dugme-cizgi !px-2">
                WhatsApp
              </a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="dugme dugme-cizgi !px-2">
                Instagram
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="dugme dugme-cizgi !px-2">
                Facebook
              </a>
            </div>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-kart bg-yumusak lg:min-h-full">
            <iframe
              title="Okulun haritadaki konumu"
              src={harita}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </Bolum>
    </>
  );
}
