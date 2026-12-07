import type { Metadata } from "next";
import { Bolum, BosDurum, KadroKarti, SayfaBasligi } from "@/components/Parcalar";
import { kadroListesi } from "@/lib/veri";

export const metadata: Metadata = { title: "Okul Kadrosu", description: "Okulumuzun yönetici ve öğretmen kadrosu." };

export default async function KadroSayfasi() {
  const liste = await kadroListesi();
  return (
    <>
      <SayfaBasligi etiket="kadro" baslik="Okul Kadrosu" aciklama="Yöneticilerimiz ve öğretmenlerimiz." />
      <Bolum>
        {liste.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
            {liste.map((k) => (
              <div key={k.id}>
                <KadroKarti k={k} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
                {k.hakkinda && <p className="mt-2 px-1 text-[14px] leading-[1.5] text-ikincil">{k.hakkinda}</p>}
              </div>
            ))}
          </div>
        ) : (
          <BosDurum>Kadro bilgileri yakında eklenecek.</BosDurum>
        )}
      </Bolum>
    </>
  );
}
