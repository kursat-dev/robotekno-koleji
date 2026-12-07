import { Bolum, SayfaBasligi } from "@/components/Parcalar";
import { Simge } from "@/components/Simge";
import { formDamgasi } from "@/lib/damga";
import { SITE } from "@/lib/site";
import { BasvuruFormu } from "./BasvuruFormu";

export function BasvuruSayfasi({
  tur,
  baslik,
  aciklama,
  adimlar,
  sonTarih,
}: {
  tur: "bursluluk" | "erken_kayit";
  baslik: string;
  aciklama: string;
  adimlar: string[];
  sonTarih?: string;
}) {
  return (
    <>
      <SayfaBasligi etiket="başvuru" baslik={baslik} aciklama={aciklama} />
      <Bolum>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            {sonTarih && (
              <div className="mb-8 flex items-center gap-3.5 rounded-kart bg-murekkep p-5 text-white">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-vurgu">
                  <Simge ad="takvim" boyut={20} />
                </span>
                <span>
                  <span className="block text-[13px] text-white/75">Son başvuru tarihi</span>
                  <span className="block text-[22px] font-medium tracking-[-0.04em]">{sonTarih}</span>
                </span>
              </div>
            )}
            <h2 className="text-[24px] leading-[1.2] tracking-[-0.045em]">Nasıl ilerliyor?</h2>
            <ol className="mt-6 flex flex-col gap-4">
              {adimlar.map((a, n) => (
                <li key={a} className="flex gap-3.5 text-[15.5px] leading-[1.5] text-ikincil">
                  <span className="mt-0.5 h-fit shrink-0 rounded-full bg-murekkep px-2 py-0.5 text-[11.5px] font-medium text-white">{String(n + 1).padStart(2, "0")}</span>
                  {a}
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-kart bg-yumusak p-5">
              <p className="text-[14.5px] text-ikincil">Formla uğraşmak istemez misiniz?</p>
              <a href={`tel:${SITE.telefonBaglanti}`} className="mt-2 flex items-center gap-2 text-[21px] font-medium tracking-[-0.04em]">
                <Simge ad="telefon" /> {SITE.telefon}
              </a>
            </div>
          </aside>
          <BasvuruFormu tur={tur} damga={formDamgasi()} />
        </div>
      </Bolum>
    </>
  );
}
