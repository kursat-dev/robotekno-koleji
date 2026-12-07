import Image from "next/image";
import Link from "next/link";
import type { Icerik, KadroUyesi } from "@/db/schema";
import { kisaTarih, tarihYaz } from "@/lib/bicim";
import { TURLER, type Tur } from "@/lib/turler";
import { Simge } from "./Simge";

export function icerikYolu(i: Pick<Icerik, "tur" | "slug">): string {
  return `/${TURLER[i.tur as Tur].yol}/${i.slug}`;
}

/** CSS'teki gecikme değişkeni: sıradaki öğeler art arda belirir. */
export const gecikme = (n: number) => ({ "--g": n }) as React.CSSProperties;

/** Beyaz ya da açık gri bölüm paneli. */
export function Bolum({ children, gri = false, className = "", id }: { children: React.ReactNode; gri?: boolean; className?: string; id?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 rounded-panel px-5 py-16 sm:px-10 sm:py-24 ${gri ? "bg-yumusak" : "bg-white"} ${className}`}>
      {children}
    </section>
  );
}

/** Turuncu yıldızlı küçük üst etiket. */
export function UstEtiket({ children, acik = false, className = "" }: { children: React.ReactNode; acik?: boolean; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-[12.5px] font-medium tracking-[0.02em] uppercase ${acik ? "text-white/85" : "text-murekkep"} ${className}`}>
      <Simge ad="yildiz" boyut={13} className="text-vurgu" />
      {children}
    </p>
  );
}

/** Sözcük sözcük netleşen iki tonlu metin: koyu ana cümle + soluk devam cümlesi. */
export function Sozcukler({ koyu, soluk }: { koyu: string; soluk?: string }) {
  const a = koyu.split(" ");
  const b = soluk ? soluk.split(" ") : [];
  return (
    <>
      {a.map((s, i) => (
        <span key={`a${i}`}>
          <span className="s" style={{ "--i": i } as React.CSSProperties}>
            {s}
          </span>{" "}
        </span>
      ))}
      {b.map((s, i) => (
        <span key={`b${i}`} className="text-soluk">
          <span className="s" style={{ "--i": a.length + i } as React.CSSProperties}>
            {s}
          </span>{" "}
        </span>
      ))}
    </>
  );
}

/**
 * Bölüm başlığı. Üç düzen (Lerova'daki gibi):
 *  - varsayılan: solda yıldızlı etiket + iki tonlu başlık, sağda düğme
 *  - ikiSutun: solda küçük etiket, sağda iki tonlu başlık ve altında düğme
 *  - ortali: ortada etiket + büyük başlık + açıklama
 */
export function BolumBasligi({
  etiket,
  baslik,
  devam,
  baglanti,
  duzen = "sol",
}: {
  etiket?: string;
  baslik: string;
  devam?: string;
  baglanti?: { ad: string; yol: string };
  duzen?: "sol" | "ikiSutun" | "ortali";
}) {
  const dugme = baglanti && (
    <Link href={baglanti.yol} className="dugme dugme-cizgi shrink-0" data-belir style={gecikme(2)}>
      {baglanti.ad}
    </Link>
  );
  if (duzen === "ortali")
    return (
      <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center sm:mb-14">
        {etiket && <UstEtiket className="mb-5">{etiket}</UstEtiket>}
        <h2 data-belir="sozcuk" className="text-[36px] leading-[1.02] tracking-[-0.055em] sm:text-[52px] lg:text-[68px]">
          <Sozcukler koyu={baslik} />
        </h2>
        {devam && (
          <p data-belir style={gecikme(2)} className="mt-5 max-w-md text-[16px] leading-[1.5] text-ikincil sm:text-[18px]">
            {devam}
          </p>
        )}
        {baglanti && <div className="mt-7">{dugme}</div>}
      </div>
    );
  if (duzen === "ikiSutun")
    return (
      <div className="mb-10 grid gap-5 sm:mb-14 lg:grid-cols-[1fr_1.8fr]">
        {etiket && <p className="text-[13.5px] text-ikincil lg:pt-3">{etiket}</p>}
        <div>
          <h2 data-belir="sozcuk" className="max-w-[760px] text-[28px] leading-[1.16] tracking-[-0.05em] sm:text-[38px] lg:text-[44px]">
            <Sozcukler koyu={baslik} soluk={devam} />
          </h2>
          {baglanti && <div className="mt-7">{dugme}</div>}
        </div>
      </div>
    );
  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[680px]">
        {etiket && <UstEtiket className="mb-5">{etiket}</UstEtiket>}
        <h2 data-belir="sozcuk" className="text-[28px] leading-[1.16] tracking-[-0.05em] sm:text-[38px] lg:text-[44px]">
          <Sozcukler koyu={baslik} soluk={devam} />
        </h2>
      </div>
      {baglanti && <div className="self-start md:self-auto">{dugme}</div>}
    </div>
  );
}

/** Görsel; yoksa lacivert desenli alan. */
export function Gorsel({ src, alt, sizes, oncelik = false, className = "" }: { src: string | null; alt: string; sizes: string; oncelik?: boolean; className?: string }) {
  if (!src)
    return (
      <div aria-hidden="true" className={`desen absolute inset-0 ${className}`}>
        <div className="halkalar absolute inset-0" />
      </div>
    );
  return <Image src={src} alt={alt} fill sizes={sizes} priority={oncelik} className={`object-cover ${className}`} />;
}

/** Koyu, görsel zeminli kart (Lerova kurs kartı). */
export function KoyuKart({ i, rozet, sizes, buyuk = false, oncelik = false }: { i: Icerik; rozet?: string; sizes: string; buyuk?: boolean; oncelik?: boolean }) {
  return (
    <Link href={icerikYolu(i)} className={`group kalkan relative flex overflow-hidden rounded-kart bg-gece text-white ${buyuk ? "min-h-[440px] sm:min-h-[540px]" : "aspect-[4/5] min-h-[380px] w-full"}`}>
      <Gorsel src={i.gorsel} alt="" sizes={sizes} oncelik={oncelik} className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/5 via-[#0a0a0c]/35 to-[#0a0a0c]/90" />
      <span className="ok-daire absolute top-4 right-4">
        <Simge ad="capraz" boyut={15} />
      </span>
      <div className="relative mt-auto flex w-full flex-col gap-3 p-5 sm:p-6">
        <h3 className={buyuk ? "text-[26px] leading-[1.12] sm:text-[40px] sm:leading-[1.08]" : "text-[22px] leading-[1.18]"}>{i.baslik}</h3>
        {i.ozet && <p className={`line-clamp-2 text-white/80 ${buyuk ? "max-w-xl text-[15.5px] leading-[1.5]" : "text-[14.5px] leading-[1.45]"}`}>{i.ozet}</p>}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[13px] text-white/85">
          <span className="flex items-center gap-2.5">
            {rozet && <span className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-murekkep">{rozet}</span>}
            <span className="inline-flex items-center gap-1.5">
              <Simge ad="takvim" boyut={15} />
              {tarihYaz(i.tarih, i.tur === "etkinlik")}
            </span>
          </span>
          {i.yer && (
            <span className="inline-flex items-center gap-1.5">
              <Simge ad="konum" boyut={15} />
              {i.yer}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

/** Açık zeminli haber/başarı kartı (Lerova blog kartı). */
export function AcikKart({ i, sizes }: { i: Icerik; sizes: string }) {
  return (
    <Link href={icerikYolu(i)} className="group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-kart bg-yumusak">
        <Gorsel src={i.gorsel} alt="" sizes={sizes} className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
        <span className="ok-daire absolute top-3.5 right-3.5">
          <Simge ad="capraz" boyut={15} />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.02em] uppercase">
          {TURLER[i.tur as Tur].tekil}
          <span className="text-soluk">·</span>
          <span className="text-soluk">{tarihYaz(i.tarih)}</span>
        </p>
        <h3 className="mt-2.5 text-[20px] leading-[1.25] tracking-[-0.035em]">{i.baslik}</h3>
        {i.ozet && <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] text-ikincil">{i.ozet}</p>}
        <span className="mt-4 self-start border-b border-murekkep pb-0.5 text-[14.5px] font-medium transition-colors group-hover:border-vurgu group-hover:text-vurgu">Devamını oku</span>
      </div>
    </Link>
  );
}

/** Tarih rozetli liste satırı (duyurular). */
export function DuyuruSatiri({ i }: { i: Icerik }) {
  const t = kisaTarih(i.tarih);
  return (
    <Link href={icerikYolu(i)} className="group flex items-center gap-4 rounded-2xl bg-yumusak p-2.5 transition-colors hover:bg-cerceve">
      <span className="grid size-[58px] shrink-0 place-items-center rounded-[14px] bg-white text-center leading-none">
        <span>
          <span className="block text-[20px] font-semibold tracking-[-0.04em]">{t.gun}</span>
          <span className="mt-1 block text-[11.5px] font-medium tracking-[0.02em] text-vurgu uppercase">{t.ay}</span>
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-[16px] leading-[1.3] font-medium tracking-[-0.03em]">{i.baslik}</span>
        {i.ozet && <span className="mt-1 line-clamp-1 text-[13.5px] text-ikincil">{i.ozet}</span>}
      </span>
      <span className="ok-daire mr-1.5">
        <Simge ad="capraz" boyut={15} />
      </span>
    </Link>
  );
}

/** Kadro kartı (Lerova eğitmen kartı): gri çerçeve, siyah-beyaz fotoğraf, üzerine gelince renklenir. */
export function KadroKarti({ k, sizes }: { k: KadroUyesi; sizes: string }) {
  return (
    <article className="group kalkan rounded-kart bg-yumusak p-1.5">
      <div className="flex items-center justify-between px-3 pt-2 pb-2.5">
        <span className="text-[12.5px] text-ikincil">{`{ kadro }`}</span>
        <span className="ok-daire !size-[26px]">
          <Simge ad="capraz" boyut={13} />
        </span>
      </div>
      <div className="relative aspect-[1/1.05] overflow-hidden rounded-[15px] bg-cerceve">
        {k.gorsel ? (
          <Image src={k.gorsel} alt={k.ad} fill sizes={sizes} className="object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.04] group-hover:grayscale-0" />
        ) : (
          <div aria-hidden="true" className="grid size-full place-items-center bg-gradient-to-b from-[#fbfbfc] to-[#dfe1e8] font-serif text-[76px] text-murekkep/35 italic">
            {k.ad.trim().charAt(0)}
          </div>
        )}
      </div>
      <div className="px-3 pt-4 pb-3.5">
        <h3 className="text-[18px] leading-[1.25] tracking-[-0.035em] sm:text-[19px]">{k.ad}</h3>
        <p className="mt-1 min-h-[1.3em] text-[13.5px] leading-[1.35] text-ikincil">{k.unvan}</p>
      </div>
    </article>
  );
}

export function BosDurum({ children }: { children: React.ReactNode }) {
  return <p className="rounded-kart border border-dashed border-cizgi bg-yumusak/60 px-5 py-12 text-center text-[15px] text-ikincil">{children}</p>;
}

/** İç sayfaların üst başlık paneli. */
export function SayfaBasligi({ etiket, baslik, aciklama }: { etiket: string; baslik: string; aciklama?: string }) {
  return (
    <section className="desen relative overflow-hidden rounded-panel px-5 pt-20 pb-10 text-white sm:px-10 sm:pt-28 sm:pb-14">
      <div aria-hidden="true" className="halkalar absolute inset-0" />
      <div className="relative max-w-3xl">
        <UstEtiket acik className="giris mb-5">
          {etiket}
        </UstEtiket>
        <h1 className="text-[40px] leading-[1.02] tracking-[-0.055em] sm:text-[68px]">
          <span className="maske">
            <span style={gecikme(1)}>{baslik}</span>
          </span>
        </h1>
        {aciklama && (
          <p className="giris mt-5 max-w-xl text-[16px] leading-[1.5] text-white/80 sm:text-[17px]" style={gecikme(3)}>
            {aciklama}
          </p>
        )}
      </div>
    </section>
  );
}
