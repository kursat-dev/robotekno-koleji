import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AcikKart, Bolum, DuyuruSatiri } from "@/components/Parcalar";
import { Simge } from "@/components/Simge";
import { paragraflar, tarihYaz } from "@/lib/bicim";
import { TURLER, turBul } from "@/lib/turler";
import { digerIcerikler, icerikGetir } from "@/lib/veri";

type Girdi = { params: Promise<{ tur: string; slug: string }> };

export async function generateMetadata({ params }: Girdi): Promise<Metadata> {
  const p = await params;
  const tur = turBul(p.tur);
  const i = tur ? await icerikGetir(tur, p.slug) : null;
  if (!i) return {};
  return {
    title: i.baslik,
    description: i.ozet || undefined,
    openGraph: { type: "article", title: i.baslik, description: i.ozet || undefined, publishedTime: i.tarih.toISOString(), images: i.gorsel ? [i.gorsel] : undefined },
  };
}

export default async function DetaySayfasi({ params }: Girdi) {
  const p = await params;
  const tur = turBul(p.tur);
  if (!tur) notFound();
  const i = await icerikGetir(tur, p.slug);
  if (!i) notFound();
  const t = TURLER[tur];
  const digerleri = await digerIcerikler(tur, i.id, 3);

  return (
    <>
      <article className="rounded-panel bg-white px-5 pt-10 pb-14 sm:px-10 sm:pt-14 sm:pb-20">
        <div className="giris mx-auto max-w-3xl">
          <Link href={`/${t.yol}`} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ikincil hover:text-murekkep">
            <Simge ad="ok" boyut={15} className="rotate-180" /> {t.cogul}
          </Link>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-ikincil">
            <span className="rounded-full bg-yumusak px-3 py-1.5 font-medium">{t.tekil}</span>
            <span className="inline-flex items-center gap-1.5">
              <Simge ad="takvim" boyut={15} />
              <time dateTime={i.tarih.toISOString()}>{tarihYaz(i.tarih, tur === "etkinlik")}</time>
            </span>
            {i.yer && (
              <span className="inline-flex items-center gap-1.5">
                <Simge ad="konum" boyut={15} />
                {i.yer}
              </span>
            )}
          </p>
          <h1 className="mt-5 text-[34px] leading-[1.06] tracking-[-0.055em] sm:text-[52px]">{i.baslik}</h1>
          {i.ozet && <p className="mt-5 text-[19px] leading-[1.4] tracking-[-0.03em] text-ikincil sm:text-[21px]">{i.ozet}</p>}
        </div>

        {i.gorsel && (
          <div className="relative mx-auto mt-9 aspect-[16/10] max-w-5xl overflow-hidden rounded-kart bg-yumusak sm:mt-12">
            <Image src={i.gorsel} alt={i.baslik} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
        )}

        <div className="mx-auto mt-9 max-w-3xl space-y-5 text-[17px] leading-[1.7] tracking-[-0.015em] text-[#2b2b2d] sm:mt-12 sm:text-[18px]">
          {paragraflar(i.icerik).map((par, n) => (
            <p key={n} className="whitespace-pre-line">
              {par}
            </p>
          ))}
        </div>
      </article>

      {digerleri.length > 0 && (
        <Bolum gri>
          <h2 className="mb-8 text-[28px] tracking-[-0.05em] sm:text-[34px]">Diğer {t.cogul.toLocaleLowerCase("tr-TR")}</h2>
          {tur === "duyuru" ? (
            <ul className="flex max-w-3xl flex-col gap-1">
              {digerleri.map((d) => (
                <li key={d.id}>
                  <DuyuruSatiri i={d} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {digerleri.map((d) => (
                <AcikKart key={d.id} i={d} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
          )}
        </Bolum>
      )}
    </>
  );
}
