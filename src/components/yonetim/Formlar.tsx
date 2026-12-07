"use client";

import Link from "next/link";
import { startTransition, useActionState } from "react";
import { girisYap, icerikKaydet, icerikSil, kadroKaydet, kadroSil, sifreDegistir, type Durum } from "@/app/kurumyetkilipaneli/eylemler";
import type { Icerik, KadroUyesi } from "@/db/schema";
import { GorselAlani } from "./GorselAlani";

function Uyari({ durum }: { durum: Durum }) {
  if (durum?.hata)
    return (
      <p role="alert" className="rounded-2xl border border-[#fecdca] bg-[#fef3f2] px-4 py-3 text-[15px] text-[#b42318]">
        {durum.hata}
      </p>
    );
  if (durum?.tamam)
    return (
      <p role="status" className="rounded-2xl border border-[#abefc6] bg-[#ecfdf3] px-4 py-3 text-[15px] text-[#067647]">
        {durum.tamam}
      </p>
    );
  return null;
}

function Alan({ ad, etiket, ipucu, hata, children }: { ad: string; etiket: string; ipucu?: string; hata?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={ad} className="mb-1.5 block text-[15px] font-medium">
        {etiket}
      </label>
      {children}
      {hata ? <p className="mt-1.5 text-[14px] text-[#b42318]">{hata}</p> : ipucu && <p className="mt-1.5 text-[13.5px] text-soluk">{ipucu}</p>}
    </div>
  );
}

function Onay({ ad, etiket, ipucu, isaretli }: { ad: string; etiket: string; ipucu: string; isaretli: boolean }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-cizgi bg-white p-4">
      <input type="checkbox" name={ad} defaultChecked={isaretli} className="mt-0.5 size-5 shrink-0 accent-[#171717]" />
      <span>
        <span className="block text-[15px] font-medium">{etiket}</span>
        <span className="block text-[13.5px] text-ikincil">{ipucu}</span>
      </span>
    </label>
  );
}

/**
 * React, eylem bitince formu kendiliğinden sıfırlar; hata durumunda yazılanlar kaybolmasın diye
 * gönderimi kendimiz başlatırız.
 */
function useForm(eylemFn: (onceki: Durum, form: FormData) => Promise<Durum>) {
  const [durum, eylem, bekliyor] = useActionState(eylemFn, null);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const veri = new FormData(e.currentTarget);
    startTransition(() => eylem(veri));
  };
  return { durum, eylem, bekliyor, onSubmit };
}

function Kaydet({ metin = "Kaydet", bekliyor }: { metin?: string; bekliyor: boolean }) {
  const pending = bekliyor;
  return (
    <button type="submit" disabled={pending} className="dugme dugme-koyu !min-h-[50px] !px-8 !text-[16px]">
      {pending ? "Kaydediliyor…" : metin}
    </button>
  );
}

export function SilDugmesi({ eylem, soru, metin = "Sil" }: { eylem: () => Promise<void>; soru: string; metin?: string }) {
  return (
    <form
      action={eylem}
      onSubmit={(e) => {
        if (!window.confirm(soru)) e.preventDefault();
      }}
    >
      <button type="submit" className="dugme border border-[#fda29b] text-[#b42318] hover:bg-[#fef3f2]">
        {metin}
      </button>
    </form>
  );
}

export function GirisFormu() {
  const { durum, eylem, bekliyor, onSubmit } = useForm(girisYap);
  return (
    <form action={eylem} onSubmit={onSubmit} className="flex flex-col gap-4">
      <Uyari durum={durum} />
      <Alan ad="eposta" etiket="E-posta">
        <input id="eposta" name="eposta" type="email" autoComplete="username" required className="alan" />
      </Alan>
      <Alan ad="sifre" etiket="Şifre">
        <input id="sifre" name="sifre" type="password" autoComplete="current-password" required className="alan" />
      </Alan>
      <Kaydet bekliyor={bekliyor} metin="Giriş yap" />
    </form>
  );
}

export function SifreFormu() {
  const { durum, eylem, bekliyor, onSubmit } = useForm(sifreDegistir);
  return (
    <form action={eylem} onSubmit={onSubmit} className="flex max-w-md flex-col gap-4">
      <Uyari durum={durum} />
      <Alan ad="eski" etiket="Mevcut şifre">
        <input id="eski" name="eski" type="password" autoComplete="current-password" required className="alan" />
      </Alan>
      <Alan ad="yeni" etiket="Yeni şifre" ipucu="En az 12 karakter. Birkaç kelimeden oluşan uzun bir şifre en güvenlisidir.">
        <input id="yeni" name="yeni" type="password" autoComplete="new-password" required minLength={12} className="alan" />
      </Alan>
      <Alan ad="tekrar" etiket="Yeni şifre (tekrar)">
        <input id="tekrar" name="tekrar" type="password" autoComplete="new-password" required minLength={12} className="alan" />
      </Alan>
      <div>
        <Kaydet bekliyor={bekliyor} metin="Şifreyi değiştir" />
      </div>
    </form>
  );
}

export function IcerikFormu({
  tur,
  turAdi,
  geriYol,
  kayit,
  tarihDegeri,
}: {
  tur: "haber" | "duyuru" | "etkinlik" | "basari";
  turAdi: string;
  geriYol: string;
  kayit: Icerik | null;
  tarihDegeri: string;
}) {
  const { durum, eylem, bekliyor, onSubmit } = useForm(icerikKaydet.bind(null, tur, kayit?.id ?? null));
  const h = durum?.alanlar ?? {};
  return (
    <div className="flex flex-col gap-6">
      <form action={eylem} onSubmit={onSubmit} className="flex flex-col gap-5">
        <Uyari durum={durum} />
        <Alan ad="baslik" etiket="Başlık" hata={h.baslik}>
          <input id="baslik" name="baslik" type="text" required maxLength={160} defaultValue={kayit?.baslik ?? ""} className="alan" />
        </Alan>
        <Alan ad="ozet" etiket="Kısa özet" ipucu="Listelerde başlığın altında görünür. Bir iki cümle yeterli." hata={h.ozet}>
          <textarea id="ozet" name="ozet" rows={2} maxLength={400} defaultValue={kayit?.ozet ?? ""} className="alan !min-h-[84px]" />
        </Alan>
        <Alan ad="icerik" etiket="Yazı" ipucu="Paragraflar arasında bir satır boş bırakın." hata={h.icerik}>
          <textarea id="icerik" name="icerik" rows={12} maxLength={20000} defaultValue={kayit?.icerik ?? ""} className="alan !min-h-[280px]" />
        </Alan>
        {tur !== "duyuru" && <GorselAlani baslangic={kayit?.gorsel ?? null} />}
        {tur === "duyuru" && <input type="hidden" name="gorsel" value="" />}
        <div className="grid gap-5 sm:grid-cols-2">
          <Alan ad="tarih" etiket={tur === "etkinlik" ? "Etkinlik tarihi ve saati" : "Tarih"} hata={h.tarih}>
            <input id="tarih" name="tarih" type="datetime-local" required defaultValue={tarihDegeri} className="alan" />
          </Alan>
          {tur === "etkinlik" && (
            <Alan ad="yer" etiket="Yer" ipucu="Örnek: Konferans salonu" hata={h.yer}>
              <input id="yer" name="yer" type="text" maxLength={160} defaultValue={kayit?.yer ?? ""} className="alan" />
            </Alan>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Onay ad="yayinda" etiket="Sitede yayınla" ipucu="İşaretli değilse taslak olarak saklanır, sitede görünmez." isaretli={kayit?.yayinda ?? true} />
          {tur === "haber" && (
            <Onay ad="oneCikan" etiket="Ana sayfada öne çıkar" ipucu="Ana sayfanın en üstündeki büyük haber olur." isaretli={kayit?.oneCikan ?? false} />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-cizgi pt-5">
          <Kaydet bekliyor={bekliyor} metin={kayit ? "Değişiklikleri kaydet" : `${turAdi} ekle`} />
          <Link href={geriYol} className="dugme dugme-cizgi">
            Vazgeç
          </Link>
        </div>
      </form>
      {kayit && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cizgi bg-white p-4">
          <p className="text-[14.5px] text-ikincil">Bu kaydı tamamen silmek için:</p>
          <SilDugmesi eylem={icerikSil.bind(null, tur, kayit.id)} soru={`"${kayit.baslik}" silinsin mi? Bu işlem geri alınamaz.`} />
        </div>
      )}
    </div>
  );
}

export function KadroFormu({ kayit }: { kayit: KadroUyesi | null }) {
  const { durum, eylem, bekliyor, onSubmit } = useForm(kadroKaydet.bind(null, kayit?.id ?? null));
  const h = durum?.alanlar ?? {};
  return (
    <div className="flex flex-col gap-6">
      <form action={eylem} onSubmit={onSubmit} className="flex flex-col gap-5">
        <Uyari durum={durum} />
        <Alan ad="ad" etiket="Ad soyad" hata={h.ad}>
          <input id="ad" name="ad" type="text" required maxLength={120} defaultValue={kayit?.ad ?? ""} className="alan" />
        </Alan>
        <Alan ad="unvan" etiket="Görev / branş" ipucu="Örnek: Okul Müdürü, Matematik Öğretmeni" hata={h.unvan}>
          <input id="unvan" name="unvan" type="text" maxLength={120} defaultValue={kayit?.unvan ?? ""} className="alan" />
        </Alan>
        <Alan ad="hakkinda" etiket="Kısa tanıtım (isteğe bağlı)" hata={h.hakkinda}>
          <textarea id="hakkinda" name="hakkinda" rows={3} maxLength={2000} defaultValue={kayit?.hakkinda ?? ""} className="alan" />
        </Alan>
        <GorselAlani baslangic={kayit?.gorsel ?? null} etiket="Fotoğraf" />
        <Alan ad="sira" etiket="Sıra" ipucu="Küçük sayı önce görünür. Örnek: müdür 1, müdür yardımcısı 2.">
          <input id="sira" name="sira" type="number" inputMode="numeric" min={0} max={9999} defaultValue={kayit?.sira ?? 10} className="alan max-w-40" />
        </Alan>
        <Onay ad="yayinda" etiket="Sitede göster" ipucu="İşaretli değilse sitede görünmez." isaretli={kayit?.yayinda ?? true} />
        <div className="flex flex-wrap items-center gap-3 border-t border-cizgi pt-5">
          <Kaydet bekliyor={bekliyor} metin={kayit ? "Değişiklikleri kaydet" : "Kişi ekle"} />
          <Link href="/kurumyetkilipaneli/kadro" className="dugme dugme-cizgi">
            Vazgeç
          </Link>
        </div>
      </form>
      {kayit && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cizgi bg-white p-4">
          <p className="text-[14.5px] text-ikincil">Bu kişiyi kadrodan silmek için:</p>
          <SilDugmesi eylem={kadroSil.bind(null, kayit.id)} soru={`${kayit.ad} kadrodan silinsin mi?`} />
        </div>
      )}
    </div>
  );
}
