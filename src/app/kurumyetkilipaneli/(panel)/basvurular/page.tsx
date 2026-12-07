import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Bildirim, Bos, PanelBasligi, Rozet } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { tarihYaz } from "@/lib/bicim";
import { yoneticiGerekli } from "@/lib/oturum";
import { BASVURU_TURLERI, DURUMLAR, type BasvuruTuru, type Durum } from "@/lib/turler";

const TON = { yeni: "turuncu", arandi: "mavi", tamamlandi: "yesil" } as const;

export default async function Basvurular({ searchParams }: { searchParams: Promise<{ tur?: string; silindi?: string }> }) {
  await yoneticiGerekli();
  const p = await searchParams;
  const tur = p.tur && p.tur in BASVURU_TURLERI ? (p.tur as BasvuruTuru) : null;
  const db = await vt();
  const liste = await db
    .select()
    .from(schema.basvurular)
    .where(tur ? eq(schema.basvurular.tur, tur) : undefined)
    .orderBy(desc(schema.basvurular.olusturma))
    .limit(1000);

  const sekmeler = [{ ad: "Tümü", deger: null as string | null }, ...Object.entries(BASVURU_TURLERI).map(([k, v]) => ({ ad: v.ad, deger: k }))];

  return (
    <>
      <PanelBasligi baslik="Başvurular" aciklama={`${liste.length} başvuru`} />
      <Bildirim p={p} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-full bg-yumusak p-1">
          {sekmeler.map((s) => (
            <Link
              key={s.ad}
              href={s.deger ? `/kurumyetkilipaneli/basvurular?tur=${s.deger}` : "/kurumyetkilipaneli/basvurular"}
              className={`rounded-full px-3.5 py-2 text-[14px] font-medium ${tur === s.deger ? "bg-white shadow-kart" : "text-ikincil"}`}
            >
              {s.ad}
            </Link>
          ))}
        </div>
        {liste.length > 0 && (
          <a href={`/kurumyetkilipaneli/basvurular/disa-aktar${tur ? `?tur=${tur}` : ""}`} className="dugme dugme-cizgi !min-h-10">
            Excel için indir
          </a>
        )}
      </div>
      {liste.length === 0 ? (
        <Bos>Henüz başvuru yok.</Bos>
      ) : (
        <ul className="divide-y divide-cizgi rounded-2xl border border-cizgi">
          {liste.map((b) => (
            <li key={b.id}>
              <Link href={`/kurumyetkilipaneli/basvurular/${b.id}`} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3.5 hover:bg-yumusak md:grid-cols-[1.4fr_1fr_1fr_auto]">
                <span className="min-w-0">
                  <span className="block truncate text-[15.5px] font-medium">{b.ogrenciAd}</span>
                  <span className="block text-[13.5px] text-ikincil">
                    {[BASVURU_TURLERI[b.tur as BasvuruTuru]?.ad, b.sinif].filter(Boolean).join(" · ")}
                  </span>
                </span>
                <span className="hidden min-w-0 md:block">
                  <span className="block truncate text-[14.5px]">{b.veliAd || "—"}</span>
                  <span className="block text-[13.5px] text-ikincil">{b.veliTelefon || b.ogrenciTelefon}</span>
                </span>
                <span className="hidden text-[13.5px] text-ikincil md:block">{tarihYaz(b.olusturma, true)}</span>
                <Rozet ton={TON[b.durum as Durum] ?? "gri"}>{DURUMLAR[b.durum as Durum] ?? b.durum}</Rozet>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
