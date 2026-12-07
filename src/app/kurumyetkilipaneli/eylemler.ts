"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { vt, schema } from "@/db";
import { girdidenTarih, slugYap } from "@/lib/bicim";
import { gorselAdresiGecerli, gorselKaydet } from "@/lib/depolama";
import { hizSiniri, hizSiniriSifirla, istemciIp, sahteDogrula, sifreDogrula, sifreHashle } from "@/lib/guvenlik";
import { digerOturumlariKapat, oturumAc, oturumKapat, yoneticiGerekli } from "@/lib/oturum";
import { DURUMLAR, TURLER, turMu } from "@/lib/turler";

export type Durum = { hata?: string; tamam?: string; alanlar?: Record<string, string> } | null;

const { icerikler, kadro, basvurular, yoneticiler } = schema;

/* ---------- Giriş / çıkış ---------- */

export async function girisYap(_: Durum, form: FormData): Promise<Durum> {
  const eposta = String(form.get("eposta") ?? "").trim().toLowerCase().slice(0, 200);
  const sifre = String(form.get("sifre") ?? "").slice(0, 200);
  const HATA = "E-posta ya da şifre hatalı.";
  if (!eposta || !sifre) return { hata: HATA };

  const ip = await istemciIp();
  const ipIzni = await hizSiniri(`giris:ip:${ip}`, 20, 15 * 60);
  const hesapIzni = await hizSiniri(`giris:hesap:${eposta}`, 8, 15 * 60);
  if (!ipIzni || !hesapIzni) return { hata: "Çok fazla deneme yapıldı. Lütfen 15 dakika sonra yeniden deneyin." };

  const db = await vt();
  const [y] = await db.select().from(yoneticiler).where(eq(yoneticiler.eposta, eposta));
  if (!y) {
    await sahteDogrula(sifre);
    return { hata: HATA };
  }
  if (!(await sifreDogrula(sifre, y.sifreHash))) return { hata: HATA };

  // İki adımlı doğrulama eklendiğinde: y.ikiAdimEtkin ise burada oturum açmak yerine
  // kısa ömürlü bir "doğrulama bekliyor" kaydı oluşturulup kod sayfasına yönlendirilecek.

  await hizSiniriSifirla(`giris:hesap:${eposta}`);
  await oturumAc(y.id);
  redirect("/kurumyetkilipaneli");
}

export async function cikisYap(): Promise<void> {
  await oturumKapat();
  redirect("/kurumyetkilipaneli/giris");
}

export async function sifreDegistir(_: Durum, form: FormData): Promise<Durum> {
  const ben = await yoneticiGerekli();
  const eski = String(form.get("eski") ?? "");
  const yeni = String(form.get("yeni") ?? "");
  const tekrar = String(form.get("tekrar") ?? "");
  if (yeni.length < 12) return { hata: "Yeni şifre en az 12 karakter olmalı." };
  if (yeni.length > 200) return { hata: "Yeni şifre çok uzun." };
  if (yeni !== tekrar) return { hata: "Yeni şifreler birbirini tutmuyor." };
  if (!(await hizSiniri(`sifre:${ben.id}`, 8, 15 * 60))) return { hata: "Çok fazla deneme. Lütfen daha sonra yeniden deneyin." };
  const db = await vt();
  const [y] = await db.select().from(yoneticiler).where(eq(yoneticiler.id, ben.id));
  if (!y || !(await sifreDogrula(eski, y.sifreHash))) return { hata: "Mevcut şifre hatalı." };
  await db.update(yoneticiler).set({ sifreHash: await sifreHashle(yeni) }).where(eq(yoneticiler.id, ben.id));
  await digerOturumlariKapat(ben.id);
  return { tamam: "Şifreniz değiştirildi. Diğer cihazlardaki oturumlar kapatıldı." };
}

/* ---------- Görsel ---------- */

export async function gorselYukle(form: FormData): Promise<{ url?: string; hata?: string }> {
  await yoneticiGerekli();
  const dosya = form.get("dosya");
  if (!(dosya instanceof File)) return { hata: "Dosya seçilmedi." };
  return gorselKaydet(dosya);
}

/* ---------- İçerik (haber, duyuru, etkinlik, başarı) ---------- */

const metin = (en: number) => z.string().trim().max(en);
const gorselAlani = z
  .string()
  .trim()
  .refine((u) => u === "" || gorselAdresiGecerli(u), "Görsel adresi geçersiz.");

const icerikSemasi = z.object({
  baslik: metin(160).min(3, "Başlık en az 3 karakter olmalı."),
  ozet: metin(400),
  icerik: metin(20000),
  gorsel: gorselAlani,
  yer: metin(160),
  tarih: z.string(),
  oneCikan: z.boolean(),
  yayinda: z.boolean(),
});

function alanHatalari(h: z.ZodError): Record<string, string> {
  const s: Record<string, string> = {};
  for (const i of h.issues) s[String(i.path[0])] ??= i.message;
  return s;
}

async function benzersizSlug(tur: string, baslik: string, haricId?: number): Promise<string> {
  const db = await vt();
  const temel = slugYap(baslik);
  for (let i = 1; i < 50; i++) {
    const aday = i === 1 ? temel : `${temel}-${i}`;
    const [var_] = await db
      .select({ id: icerikler.id })
      .from(icerikler)
      .where(and(eq(icerikler.tur, tur), eq(icerikler.slug, aday), haricId ? ne(icerikler.id, haricId) : undefined));
    if (!var_) return aday;
  }
  return `${temel}-${Date.now()}`;
}

export async function icerikKaydet(tur: string, id: number | null, _: Durum, form: FormData): Promise<Durum> {
  await yoneticiGerekli();
  if (!turMu(tur)) return { hata: "Geçersiz içerik türü." };
  const s = icerikSemasi.safeParse({
    baslik: form.get("baslik") ?? "",
    ozet: form.get("ozet") ?? "",
    icerik: form.get("icerik") ?? "",
    gorsel: form.get("gorsel") ?? "",
    yer: form.get("yer") ?? "",
    tarih: form.get("tarih") ?? "",
    oneCikan: form.get("oneCikan") === "on",
    yayinda: form.get("yayinda") === "on",
  });
  if (!s.success) return { hata: "Lütfen işaretli alanları düzeltin.", alanlar: alanHatalari(s.error) };
  const tarih = girdidenTarih(s.data.tarih);
  if (!tarih) return { hata: "Lütfen işaretli alanları düzeltin.", alanlar: { tarih: "Geçerli bir tarih seçin." } };

  const db = await vt();
  const deger = {
    baslik: s.data.baslik,
    ozet: s.data.ozet,
    icerik: s.data.icerik.replace(/\r\n/g, "\n"),
    gorsel: s.data.gorsel || null,
    yer: tur === "etkinlik" ? s.data.yer || null : null,
    tarih,
    oneCikan: tur === "haber" ? s.data.oneCikan : false,
    yayinda: s.data.yayinda,
    guncelleme: new Date(),
  };
  if (id === null) {
    await db.insert(icerikler).values({ ...deger, tur, slug: await benzersizSlug(tur, deger.baslik) });
  } else {
    // Yayımlanmış bağlantılar bozulmasın diye başlık değişse de adres (slug) korunur.
    const sonuc = await db.update(icerikler).set(deger).where(and(eq(icerikler.id, id), eq(icerikler.tur, tur))).returning({ id: icerikler.id });
    if (sonuc.length === 0) return { hata: "Kayıt bulunamadı." };
  }
  revalidatePath("/", "layout");
  redirect(`/kurumyetkilipaneli/icerik/${TURLER[tur].yol}?kaydedildi=1`);
}

export async function icerikSil(tur: string, id: number): Promise<void> {
  await yoneticiGerekli();
  if (!turMu(tur)) return;
  const db = await vt();
  await db.delete(icerikler).where(and(eq(icerikler.id, id), eq(icerikler.tur, tur)));
  revalidatePath("/", "layout");
  redirect(`/kurumyetkilipaneli/icerik/${TURLER[tur].yol}?silindi=1`);
}

/* ---------- Kadro ---------- */

const kadroSemasi = z.object({
  ad: metin(120).min(3, "Ad soyad en az 3 karakter olmalı."),
  unvan: metin(120),
  hakkinda: metin(2000),
  gorsel: gorselAlani,
  sira: z.coerce.number().int().min(0).max(9999).catch(0),
  yayinda: z.boolean(),
});

export async function kadroKaydet(id: number | null, _: Durum, form: FormData): Promise<Durum> {
  await yoneticiGerekli();
  const s = kadroSemasi.safeParse({
    ad: form.get("ad") ?? "",
    unvan: form.get("unvan") ?? "",
    hakkinda: form.get("hakkinda") ?? "",
    gorsel: form.get("gorsel") ?? "",
    sira: form.get("sira") ?? 0,
    yayinda: form.get("yayinda") === "on",
  });
  if (!s.success) return { hata: "Lütfen işaretli alanları düzeltin.", alanlar: alanHatalari(s.error) };
  const db = await vt();
  const deger = { ...s.data, gorsel: s.data.gorsel || null };
  if (id === null) await db.insert(kadro).values(deger);
  else await db.update(kadro).set(deger).where(eq(kadro.id, id));
  revalidatePath("/", "layout");
  redirect("/kurumyetkilipaneli/kadro?kaydedildi=1");
}

export async function kadroSil(id: number): Promise<void> {
  await yoneticiGerekli();
  const db = await vt();
  await db.delete(kadro).where(eq(kadro.id, id));
  revalidatePath("/", "layout");
  redirect("/kurumyetkilipaneli/kadro?silindi=1");
}

/* ---------- Başvurular ---------- */

export async function basvuruDurumu(id: number, durum: string): Promise<void> {
  await yoneticiGerekli();
  if (!(durum in DURUMLAR)) return;
  const db = await vt();
  await db.update(basvurular).set({ durum }).where(eq(basvurular.id, id));
  revalidatePath("/kurumyetkilipaneli", "layout");
}

export async function basvuruSil(id: number): Promise<void> {
  await yoneticiGerekli();
  const db = await vt();
  await db.delete(basvurular).where(eq(basvurular.id, id));
  revalidatePath("/kurumyetkilipaneli", "layout");
  redirect("/kurumyetkilipaneli/basvurular?silindi=1");
}
