"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { basvuruGonder, type BasvuruDurumu } from "@/app/(site)/basvuru-eylem";
import { BASVURU_SINIFLARI, BURSLULUK_SINIFLARI, SINAV_OTURUMLARI } from "@/lib/site";
import { Simge } from "./Simge";

function Alan({
  ad,
  etiket,
  durum,
  zorunlu = false,
  ipucu,
  children,
}: {
  ad: string;
  etiket: string;
  durum: BasvuruDurumu;
  zorunlu?: boolean;
  ipucu?: string;
  children: (ozellikler: { id: string; name: string; defaultValue: string; "aria-invalid": boolean; "aria-describedby"?: string; required: boolean }) => React.ReactNode;
}) {
  const hata = durum?.alanlar?.[ad];
  return (
    <div>
      <label htmlFor={ad} className="mb-1.5 block text-[14.5px] font-medium">
        {etiket} {!zorunlu && <span className="font-normal text-soluk">(isteğe bağlı)</span>}
      </label>
      {children({
        id: ad,
        name: ad,
        defaultValue: durum?.degerler?.[ad] ?? "",
        "aria-invalid": Boolean(hata),
        "aria-describedby": hata ? `${ad}-hata` : ipucu ? `${ad}-ipucu` : undefined,
        required: zorunlu,
      })}
      {hata ? (
        <p id={`${ad}-hata`} className="mt-1.5 text-[13.5px] text-[#b42318]">
          {hata}
        </p>
      ) : (
        ipucu && (
          <p id={`${ad}-ipucu`} className="mt-1.5 text-[13.5px] text-soluk">
            {ipucu}
          </p>
        )
      )}
    </div>
  );
}

export function BasvuruFormu({ tur, damga }: { tur: "bursluluk" | "erken_kayit"; damga: string }) {
  const [durum, gonder, bekliyor] = useActionState(basvuruGonder, null);
  const burs = tur === "bursluluk";
  // İki onay kutusu da işaretlenmeden gönder düğmesi açılmaz.
  const [onaylar, onayla] = useState({ kvkk: false, iletiIzni: false });
  const onayTam = onaylar.kvkk && onaylar.iletiIzni;

  if (durum?.tamam) {
    return (
      <div role="status" className="rounded-kart bg-yumusak p-8 text-center sm:p-12">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#1f9d61] text-white">
          <Simge ad="tamam" boyut={26} />
        </span>
        <h2 className="mt-5 text-[28px] tracking-[-0.05em]">Başvurunuz bize ulaştı.</h2>
        <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-[1.55] text-ikincil">En kısa sürede sizi arayarak bilgi vereceğiz. İlginiz için teşekkür ederiz.</p>
        <Link href="/" className="dugme dugme-koyu mt-7">
          Ana sayfaya dön
        </Link>
      </div>
    );
  }

  return (
    <form
      action={gonder}
      onSubmit={(e) => {
        // React eylem bitince formu sıfırlar; hata durumunda yazılanlar kaybolmasın diye gönderimi kendimiz başlatırız.
        e.preventDefault();
        const veri = new FormData(e.currentTarget);
        startTransition(() => gonder(veri));
      }}
      className="flex flex-col gap-5"
      noValidate
    >
      <input type="hidden" name="tur" value={tur} />
      <input type="hidden" name="damga" value={damga} />
      {/* Botlar için tuzak alan: insanlar görmez, doldurmaz. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="web_sitesi">Bu alanı boş bırakın</label>
        <input id="web_sitesi" name="web_sitesi" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {durum?.hata && (
        <p role="alert" className="rounded-2xl border border-[#fecdca] bg-[#fef3f2] px-4 py-3 text-[14.5px] text-[#b42318]">
          {durum.hata}
        </p>
      )}

      <fieldset className="flex flex-col gap-5">
        {burs && <legend className="etiket mb-4">{`{ öğrenci }`}</legend>}
        <Alan ad="ogrenciAd" etiket="Öğrencinin adı soyadı" durum={durum} zorunlu>
          {(o) => <input {...o} type="text" autoComplete="off" maxLength={120} className="alan" />}
        </Alan>
        <div className="grid gap-5 sm:grid-cols-2">
          {burs && (
            <Alan ad="tcKimlik" etiket="T.C. kimlik numarası" durum={durum} zorunlu ipucu="Öğrencinin 11 haneli kimlik numarası.">
              {(o) => <input {...o} type="text" inputMode="numeric" autoComplete="off" pattern="[0-9]{11}" maxLength={11} className="alan" />}
            </Alan>
          )}
          <div className={burs ? "" : "sm:col-span-2"}>
            <Alan ad="ogrenciTelefon" etiket="Telefon numarası" durum={durum} zorunlu ipucu={burs ? undefined : "Sizi bu numaradan arayacağız."}>
              {(o) => <input {...o} type="tel" inputMode="tel" autoComplete="tel" placeholder="05XX XXX XX XX" maxLength={20} className="alan" />}
            </Alan>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Alan ad="mevcutOkul" etiket={burs ? "Eğitim gördüğü okul" : "Eğitim gördüğü / mezun olduğu okul"} durum={durum} zorunlu>
            {(o) => <input {...o} type="text" autoComplete="off" maxLength={160} className="alan" />}
          </Alan>
          <Alan ad="sinif" etiket="Sınıfı" durum={durum} zorunlu={!burs}>
            {(o) => (
              <select {...o} className="alan">
                <option value="">Seçin</option>
                {(burs ? BURSLULUK_SINIFLARI : BASVURU_SINIFLARI).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
          </Alan>
        </div>
        {burs && SINAV_OTURUMLARI.length > 0 && (
          <Alan ad="sinavOturumu" etiket="Sınav oturumu" durum={durum} zorunlu>
            {(o) => (
              <select {...o} defaultValue={o.defaultValue || (SINAV_OTURUMLARI.length === 1 ? SINAV_OTURUMLARI[0] : "")} className="alan">
                <option value="">Seçin</option>
                {SINAV_OTURUMLARI.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
          </Alan>
        )}
      </fieldset>

      {burs && (
        <fieldset className="mt-3 flex flex-col gap-5">
          <legend className="etiket mb-4">{`{ veli }`}</legend>
          <Alan ad="veliAd" etiket="Velinin adı soyadı" durum={durum} zorunlu>
            {(o) => <input {...o} type="text" autoComplete="name" maxLength={120} className="alan" />}
          </Alan>
          <div className="grid gap-5 sm:grid-cols-2">
            <Alan ad="veliTelefon" etiket="Veli telefon numarası" durum={durum} zorunlu ipucu="Sizi bu numaradan arayacağız.">
              {(o) => <input {...o} type="tel" inputMode="tel" autoComplete="tel" placeholder="05XX XXX XX XX" maxLength={20} className="alan" />}
            </Alan>
            <Alan ad="veliEposta" etiket="Veli e-posta adresi" durum={durum}>
              {(o) => <input {...o} type="email" inputMode="email" autoComplete="email" placeholder="ornek@ornek.com" maxLength={160} className="alan" />}
            </Alan>
          </div>
        </fieldset>
      )}

      <div>
        <label className="flex items-start gap-3 text-[14.5px] leading-[1.5]">
          <input type="checkbox" name="kvkk" required checked={onaylar.kvkk} onChange={(e) => onayla((o) => ({ ...o, kvkk: e.target.checked }))} aria-invalid={Boolean(durum?.alanlar?.kvkk)} className="mt-0.5 size-5 shrink-0 accent-[#171717]" />
          <span>
            <Link href="/kvkk" target="_blank" className="font-medium underline underline-offset-2">
              KVKK Aydınlatma Metni
            </Link>
            ’ni okudum; bu formdaki kişisel verilerin başvurunun değerlendirilmesi ve benimle iletişime geçilmesi amacıyla işlenmesine açık rıza
            veriyorum.
          </span>
        </label>
        {durum?.alanlar?.kvkk && <p className="mt-1.5 pl-8 text-[13.5px] text-[#b42318]">{durum.alanlar.kvkk}</p>}
      </div>

      <label className="flex items-start gap-3 text-[14.5px] leading-[1.5]">
        <input type="checkbox" name="iletiIzni" required checked={onaylar.iletiIzni} onChange={(e) => onayla((o) => ({ ...o, iletiIzni: e.target.checked }))} className="mt-0.5 size-5 shrink-0 accent-[#171717]" />
        <span>
          <Link href="/ticari-ileti-izni" target="_blank" className="font-medium underline underline-offset-2">
            Ticari Elektronik İleti İzni Aydınlatma ve Onay Metni
          </Link>
          ’ni okudum, tarafıma ticari elektronik ileti gönderilmesini onaylıyorum.
        </span>
      </label>

      {!onayTam && <p className="-mb-2 text-[13.5px] text-soluk">Başvuruyu göndermek için iki onay kutusunu da işaretleyin.</p>}

      <button type="submit" disabled={bekliyor || !onayTam} className="dugme dugme-koyu mt-2 disabled:cursor-not-allowed disabled:opacity-40 !min-h-[52px] w-full !text-[16px] sm:w-auto sm:self-start sm:!px-10">
        {bekliyor ? "Gönderiliyor…" : "Başvuruyu gönder"}
      </button>
    </form>
  );
}
