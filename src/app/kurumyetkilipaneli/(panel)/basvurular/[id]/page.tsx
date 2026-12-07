import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { basvuruDurumu, basvuruSil } from "@/app/kurumyetkilipaneli/eylemler";
import { SilDugmesi } from "@/components/yonetim/Formlar";
import { PanelBasligi } from "@/components/yonetim/Ortak";
import { vt, schema } from "@/db";
import { tarihYaz } from "@/lib/bicim";
import { yoneticiGerekli } from "@/lib/oturum";
import { BASVURU_TURLERI, DURUMLAR, type BasvuruTuru, type Durum } from "@/lib/turler";

function Satir({ ad, children }: { ad: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 px-4 py-3.5 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-[14px] text-ikincil">{ad}</dt>
      <dd className="text-[15.5px] break-words whitespace-pre-line">{children || "—"}</dd>
    </div>
  );
}

export default async function BasvuruDetayi({ params }: { params: Promise<{ id: string }> }) {
  await yoneticiGerekli();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const db = await vt();
  const [b] = await db.select().from(schema.basvurular).where(eq(schema.basvurular.id, id));
  if (!b) notFound();

  return (
    <div className="max-w-3xl">
      <Link href="/kurumyetkilipaneli/basvurular" className="text-[14px] text-ikincil underline underline-offset-2">
        ← Başvurular
      </Link>
      <div className="mt-4">
        <PanelBasligi baslik={b.ogrenciAd} aciklama={`${BASVURU_TURLERI[b.tur as BasvuruTuru]?.ad} başvurusu · ${tarihYaz(b.olusturma, true)}`} />
      </div>

      <div className="mb-6 rounded-2xl bg-yumusak p-4">
        <p className="mb-2.5 text-[14px] font-medium">Durum</p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(DURUMLAR) as Durum[]).map((d) => (
            <form key={d} action={basvuruDurumu.bind(null, b.id, d)}>
              <button type="submit" aria-pressed={b.durum === d} className={`dugme !min-h-10 ${b.durum === d ? "dugme-koyu" : "bg-white hover:bg-cerceve"}`}>
                {DURUMLAR[d]}
              </button>
            </form>
          ))}
        </div>
      </div>

      <dl className="divide-y divide-cizgi rounded-2xl border border-cizgi">
        <Satir ad="Öğrenci">{b.ogrenciAd}</Satir>
        {b.tcKimlik && <Satir ad="T.C. kimlik no">{b.tcKimlik}</Satir>}
        {b.ogrenciTelefon && (
          <Satir ad={b.veliTelefon ? "Öğrenci telefonu" : "Telefon"}>
            <a href={`tel:${b.ogrenciTelefon}`} className="font-medium underline underline-offset-2">
              {b.ogrenciTelefon}
            </a>
          </Satir>
        )}
        <Satir ad="Sınıf">{b.sinif}</Satir>
        <Satir ad="Okulu">{b.mevcutOkul}</Satir>
        {b.sinavOturumu && <Satir ad="Sınav oturumu">{b.sinavOturumu}</Satir>}
        {b.veliAd && (
          <>
            <Satir ad="Veli">{b.veliAd}</Satir>
            <Satir ad="Veli telefonu">
              <a href={`tel:${b.veliTelefon}`} className="font-medium underline underline-offset-2">
                {b.veliTelefon}
              </a>
            </Satir>
            <Satir ad="E-posta">{b.veliEposta && <a href={`mailto:${b.veliEposta}`} className="underline underline-offset-2">{b.veliEposta}</a>}</Satir>
          </>
        )}
        {b.mesaj && <Satir ad="Not">{b.mesaj}</Satir>}
        <Satir ad="KVKK onayı">{tarihYaz(b.kvkkOnayZamani, true)}</Satir>
        <Satir ad="SMS / e-posta izni">{b.iletiIzniZamani ? `Verdi · ${tarihYaz(b.iletiIzniZamani, true)}` : "Vermedi"}</Satir>
      </dl>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cizgi p-4">
        <p className="max-w-md text-[14.5px] text-ikincil">Veli verilerinin silinmesini isterse ya da başvuru artık gerekli değilse silebilirsiniz.</p>
        <SilDugmesi eylem={basvuruSil.bind(null, b.id)} soru="Bu başvuru kalıcı olarak silinsin mi?" metin="Başvuruyu sil" />
      </div>
    </div>
  );
}
