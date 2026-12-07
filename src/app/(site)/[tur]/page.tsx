import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AcikKart, Bolum, BosDurum, DuyuruSatiri, KoyuKart, SayfaBasligi, gecikme } from "@/components/Parcalar";
import { TURLER, turBul } from "@/lib/turler";
import { icerikListesi, icerikSayisi } from "@/lib/veri";

type Girdi = { params: Promise<{ tur: string }>; searchParams: Promise<{ sayfa?: string }> };

const SAYFA_BOYU = 12;

export async function generateMetadata({ params }: Girdi): Promise<Metadata> {
  const tur = turBul((await params).tur);
  if (!tur) return {};
  return { title: TURLER[tur].cogul, description: TURLER[tur].aciklama };
}

export default async function ListeSayfasi({ params, searchParams }: Girdi) {
  const tur = turBul((await params).tur);
  if (!tur) notFound();
  const t = TURLER[tur];
  const sayfa = Math.max(1, Math.min(500, Number((await searchParams).sayfa) || 1));
  const [liste, toplam] = await Promise.all([icerikListesi(tur, SAYFA_BOYU, (sayfa - 1) * SAYFA_BOYU), icerikSayisi(tur)]);
  const sayfaSayisi = Math.max(1, Math.ceil(toplam / SAYFA_BOYU));
  if (sayfa > 1 && liste.length === 0) notFound();

  return (
    <>
      <SayfaBasligi etiket={`${toplam} kayıt`} baslik={t.cogul} aciklama={t.aciklama} />
      <Bolum>
        {liste.length === 0 ? (
          <BosDurum>Henüz {t.tekil.toLocaleLowerCase("tr-TR")} eklenmedi.</BosDurum>
        ) : tur === "duyuru" ? (
          <ul className="mx-auto flex max-w-3xl flex-col gap-2">
            {liste.map((i, n) => (
              <li key={i.id} data-belir style={gecikme(n % 6)}>
                <DuyuruSatiri i={i} />
              </li>
            ))}
          </ul>
        ) : tur === "etkinlik" ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {liste.map((i, n) => (
              <div key={i.id} data-belir style={gecikme(n % 3)}>
                <KoyuKart i={i} oncelik={n < 2} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {liste.map((i, n) => (
              <div key={i.id} data-belir style={gecikme(n % 3)}>
                <AcikKart i={i} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </div>
            ))}
          </div>
        )}

        {sayfaSayisi > 1 && (
          <nav aria-label="Sayfalar" className="mt-12 flex items-center justify-center gap-3">
            {sayfa > 1 ? (
              <Link href={`/${t.yol}?sayfa=${sayfa - 1}`} className="dugme dugme-cizgi">
                Önceki
              </Link>
            ) : (
              <span className="dugme dugme-cizgi" aria-disabled="true">
                Önceki
              </span>
            )}
            <span className="text-[14.5px] text-ikincil">
              {sayfa} / {sayfaSayisi}
            </span>
            {sayfa < sayfaSayisi ? (
              <Link href={`/${t.yol}?sayfa=${sayfa + 1}`} className="dugme dugme-cizgi">
                Sonraki
              </Link>
            ) : (
              <span className="dugme dugme-cizgi" aria-disabled="true">
                Sonraki
              </span>
            )}
          </nav>
        )}
      </Bolum>
    </>
  );
}
