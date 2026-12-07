export const TURLER = {
  haber: { yol: "haberler", tekil: "Haber", cogul: "Haberler", aciklama: "Okulumuzdan haberler ve gelişmeler." },
  duyuru: { yol: "duyurular", tekil: "Duyuru", cogul: "Duyurular", aciklama: "Veli ve öğrencilerimiz için güncel duyurular." },
  etkinlik: { yol: "etkinlikler", tekil: "Etkinlik", cogul: "Etkinlikler", aciklama: "Okulumuzda düzenlenen etkinlikler." },
  basari: { yol: "basarilar", tekil: "Başarı", cogul: "Başarılar", aciklama: "Öğrencilerimizin ve okulumuzun başarıları." },
} as const;

export type Tur = keyof typeof TURLER;

export const TUR_LISTESI = Object.keys(TURLER) as Tur[];

export function turBul(yol: string): Tur | null {
  return TUR_LISTESI.find((t) => TURLER[t].yol === yol) ?? null;
}

export function turMu(deger: string): deger is Tur {
  return deger in TURLER;
}

export const BASVURU_TURLERI = {
  bursluluk: { ad: "Bursluluk Sınavı", yol: "/bursluluk-sinavi" },
  erken_kayit: { ad: "Erken Kayıt", yol: "/erken-kayit" },
} as const;
export type BasvuruTuru = keyof typeof BASVURU_TURLERI;

export const DURUMLAR = { yeni: "Yeni", arandi: "Arandı", tamamlandi: "Tamamlandı" } as const;
export type Durum = keyof typeof DURUMLAR;
