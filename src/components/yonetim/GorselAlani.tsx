"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gorselYukle } from "@/app/kurumyetkilipaneli/eylemler";

const EN_UZUN_KENAR = 2000;

/** Büyük fotoğrafları (ör. telefon kamerası) yüklemeden önce tarayıcıda küçültür. */
async function kucult(dosya: File): Promise<Blob> {
  if (dosya.size < 1.5 * 1024 * 1024) return dosya;
  const resim = await createImageBitmap(dosya);
  const oran = Math.min(1, EN_UZUN_KENAR / Math.max(resim.width, resim.height));
  const tuval = document.createElement("canvas");
  tuval.width = Math.round(resim.width * oran);
  tuval.height = Math.round(resim.height * oran);
  tuval.getContext("2d")!.drawImage(resim, 0, 0, tuval.width, tuval.height);
  return new Promise((coz, reddet) => tuval.toBlob((b) => (b ? coz(b) : reddet(new Error("dönüştürülemedi"))), "image/jpeg", 0.86));
}

export function GorselAlani({ baslangic, ad = "gorsel", etiket = "Görsel" }: { baslangic: string | null; ad?: string; etiket?: string }) {
  const [url, setUrl] = useState(baslangic ?? "");
  const [durum, setDurum] = useState<{ yukleniyor?: boolean; hata?: string }>({});
  const girdi = useRef<HTMLInputElement>(null);

  async function sec(e: React.ChangeEvent<HTMLInputElement>) {
    const dosya = e.target.files?.[0];
    if (!dosya) return;
    setDurum({ yukleniyor: true });
    try {
      const form = new FormData();
      form.set("dosya", await kucult(dosya), "gorsel");
      const sonuc = await gorselYukle(form);
      if (sonuc.url) {
        setUrl(sonuc.url);
        setDurum({});
      } else setDurum({ hata: sonuc.hata ?? "Görsel yüklenemedi." });
    } catch {
      setDurum({ hata: "Görsel yüklenemedi. Lütfen başka bir fotoğraf deneyin." });
    }
    if (girdi.current) girdi.current.value = "";
  }

  return (
    <div>
      <p className="mb-1.5 text-[15px] font-medium">{etiket}</p>
      <input type="hidden" name={ad} value={url} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-cizgi bg-yumusak sm:w-52">
          {url ? (
            <Image src={url} alt="Seçilen görsel" fill sizes="208px" className="object-cover" />
          ) : (
            <span className="grid size-full place-items-center text-[14px] text-soluk">Görsel yok</span>
          )}
        </div>
        <div className="flex flex-col items-start gap-2">
          <input ref={girdi} id={`${ad}-dosya`} type="file" accept="image/jpeg,image/png,image/webp" onChange={sec} className="sr-only" />
          <label htmlFor={`${ad}-dosya`} className={`dugme dugme-koyu cursor-pointer ${durum.yukleniyor ? "pointer-events-none opacity-60" : ""}`}>
            {durum.yukleniyor ? "Yükleniyor…" : url ? "Görseli değiştir" : "Görsel seç"}
          </label>
          {url && !durum.yukleniyor && (
            <button type="button" onClick={() => setUrl("")} className="text-[14px] text-[#b42318] underline underline-offset-2">
              Görseli kaldır
            </button>
          )}
          <p className="text-[13.5px] text-soluk">JPG, PNG ya da WebP. Büyük fotoğraflar otomatik küçültülür.</p>
          {durum.hata && (
            <p role="alert" className="text-[14px] text-[#b42318]">
              {durum.hata}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
