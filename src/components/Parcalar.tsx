import Image from "next/image";
import Link from "next/link";
import type { Icerik, KadroUyesi } from "@/db/schema";
import { kisaTarih, tarihYaz } from "@/lib/bicim";
import { TURLER, type Tur } from "@/lib/turler";
import { Simge } from "./Simge";

export function icerikYolu(i: Pick<Icerik, "tur" | "slug">): string {
  return `/${TURLER[i.tur as Tur].yol}/${i.slug}`;
}

/** Beyaz ya da açık gri bölüm paneli. */
export function Bolum({
  children,
  gri = false,
  className = "",
  id,
}: {
  children: React.ReactNode;
  gri?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 rounded-panel px-5 py-14 sm:px-10 sm:py-20 ${gri ? "bg-yumusak" : "bg-white"} ${className}`}>
      {children}
    </section>
  );
}

/** Lerova'daki iki tonlu başlık: koyu ana cümle + gri devam cümlesi. */
export function BolumBasligi({
  etiket,
  baslik,
  devam,
  baglanti,
  ortali = false,
}: {
  etiket?: string;
  baslik: string;
  devam?: string;
  baglanti?: { ad: string; yol: string };
  ortali?: boolean;
}) {
  return (
    <div className={`mb-9 flex flex-col gap-5 sm:mb-12 ${ortali ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={ortali ? "max-w-2xl" : "max-w-[640px]"}>
        {etiket && <p className="etiket mb-4">{`{ ${etiket} }`}</p>}
        <h2 className="text-[28px] leading-[1.16] tracking-[-0.05em] sm:text-[38px]">
          {baslik}
          {devam && <span className="text-soluk"> {devam}</span>}
        </h2>
      </div>
      {baglanti && (
        <Link href={baglanti.yol} className="dugme dugme-cizgi shrink-0 self-start md:self-auto">
          {baglanti.ad}
        </Link>
      )}
    </div>
  );
}

/** Görsel yoksa gösterilen desenli alan. */
export function Gorsel({
  src,
  alt,
  sizes,
  oncelik = false,
  className = "",
}: {
  src: string | null;
  alt: string;
  sizes: string;
  oncelik?: boolean;
  className?: string;
}) {
  if (!src) return <div aria-hidden="true" className={`desen absolute inset-0 ${className}`}><div className="halkalar absolute inset-0" /></div>;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={oncelik} className={`object-cover ${className}`} />;
}

/** Koyu, görsel zeminli kart (Lerova kurs kartı). */
export function KoyuKart({ i, rozet, sizes, buyuk = false, oncelik = false }: { i: Icerik; rozet?: string; sizes: string; buyuk?: boolean; oncelik?: boolean }) {
  return (
    <Link
      href={icerikYolu(i)}
      className={`group relative flex overflow-hidden rounded-kart bg-gece text-white ${buyuk ? "min-h-[420px] sm:min-h-[520px]" : "aspect-[4/5] min-h-[360px]"}`}
    >
      <Gorsel src={i.gorsel} alt="" sizes={sizes} oncelik={oncelik} className="transition-transform duration-700 group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/35 to-black/90" />
      <div className="relative mt-auto flex w-full flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {rozet && <span className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-murekkep">{rozet}</span>}
          <span className="inline-flex items-center gap-1.5 text-[13px] text-white/80">
            <Simge ad="takvim" boyut={15} />
            {tarihYaz(i.tarih, i.tur === "etkinlik")}
          </span>
        </div>
        <h3 className={buyuk ? "text-[26px] leading-[1.14] sm:text-[38px] sm:leading-[1.1]" : "text-[21px] leading-[1.2]"}>{i.baslik}</h3>
        {i.ozet && <p className={`line-clamp-2 text-white/80 ${buyuk ? "max-w-xl text-[15.5px] leading-[1.5]" : "text-[14.5px] leading-[1.45]"}`}>{i.ozet}</p>}
        {i.yer && (
          <p className="inline-flex items-center gap-1.5 text-[13px] text-white/80">
            <Simge ad="konum" boyut={15} />
            {i.yer}
          </p>
        )}
      </div>
    </Link>
  );
}

/** Açık zeminli haber/başarı kartı (Lerova blog kartı). */
export function AcikKart({ i, sizes }: { i: Icerik; sizes: string }) {
  return (
    <Link href={icerikYolu(i)} className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-kart bg-yumusak">
        <Gorsel src={i.gorsel} alt="" sizes={sizes} className="transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-1 flex-col px-1 pt-4">
        <p className="flex items-center gap-2 text-[13px] text-soluk">
          <span className="rounded-full bg-cerceve px-2.5 py-1 font-medium text-ikincil">{TURLER[i.tur as Tur].tekil}</span>
          {tarihYaz(i.tarih)}
        </p>
        <h3 className="mt-3 text-[20px] leading-[1.25] tracking-[-0.035em] decoration-1 underline-offset-4 group-hover:underline">{i.baslik}</h3>
        {i.ozet && <p className="mt-2 line-clamp-2 text-[15px] leading-[1.55] text-ikincil">{i.ozet}</p>}
        <span className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-medium">
          Devamını oku <Simge ad="ok" boyut={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

/** Tarih rozetli liste satırı (duyurular). */
export function DuyuruSatiri({ i }: { i: Icerik }) {
  const t = kisaTarih(i.tarih);
  return (
    <Link href={icerikYolu(i)} className="group flex items-center gap-4 rounded-2xl p-2.5 transition-colors hover:bg-yumusak">
      <span className="grid size-[58px] shrink-0 place-items-center rounded-[14px] bg-yumusak text-center leading-none transition-colors group-hover:bg-white">
        <span>
          <span className="block text-[20px] font-semibold tracking-[-0.04em]">{t.gun}</span>
          <span className="mt-1 block text-[11.5px] font-medium uppercase tracking-[0.02em] text-ikincil">{t.ay}</span>
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-[16px] font-medium leading-[1.3] tracking-[-0.03em]">{i.baslik}</span>
        {i.ozet && <span className="mt-1 line-clamp-1 text-[13.5px] text-ikincil">{i.ozet}</span>}
      </span>
      <Simge ad="capraz" className="shrink-0 text-soluk transition-colors group-hover:text-murekkep" />
    </Link>
  );
}

export function KadroKarti({ k, sizes }: { k: KadroUyesi; sizes: string }) {
  return (
    <article>
      <div className="relative aspect-[4/5] overflow-hidden rounded-kart bg-yumusak">
        {k.gorsel ? (
          <Image src={k.gorsel} alt={k.ad} fill sizes={sizes} className="object-cover" />
        ) : (
          <div aria-hidden="true" className="grid size-full place-items-center bg-gradient-to-b from-[#fbfbfc] to-[#e2e3e8] font-serif text-[72px] italic text-soluk">
            {k.ad.trim().charAt(0)}
          </div>
        )}
      </div>
      <h3 className="mt-4 px-1 text-[19px] leading-[1.25] tracking-[-0.035em]">{k.ad}</h3>
      {k.unvan && <p className="mt-1 px-1 text-[14.5px] text-ikincil">{k.unvan}</p>}
    </article>
  );
}

export function BosDurum({ children }: { children: React.ReactNode }) {
  return <p className="rounded-kart border border-dashed border-cizgi bg-yumusak/60 px-5 py-10 text-center text-[15px] text-ikincil">{children}</p>;
}

/** İç sayfaların üst başlık paneli. */
export function SayfaBasligi({ etiket, baslik, aciklama }: { etiket: string; baslik: string; aciklama?: string }) {
  return (
    <section className="desen relative overflow-hidden rounded-panel px-5 pt-16 pb-10 text-white sm:px-10 sm:pt-24 sm:pb-14">
      <div aria-hidden="true" className="halkalar absolute inset-0" />
      <div className="relative max-w-3xl">
        <p className="mb-4 flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.02em] text-white/80">
          <Simge ad="yildiz" boyut={14} className="text-vurgu" />
          {etiket}
        </p>
        <h1 className="text-[40px] leading-[1.02] tracking-[-0.055em] sm:text-[68px]">{baslik}</h1>
        {aciklama && <p className="mt-5 max-w-xl text-[16px] leading-[1.5] text-white/80 sm:text-[17px]">{aciklama}</p>}
      </div>
    </section>
  );
}
