"use server";

import { z } from "zod";
import { vt, schema } from "@/db";
import { hizSiniri, imzaDogru, istemciIp } from "@/lib/guvenlik";
import { BASVURU_SINIFLARI, BURSLULUK_SINIFLARI, SINAV_OTURUMLARI } from "@/lib/site";
import { BASVURU_TURLERI } from "@/lib/turler";

export type BasvuruDurumu = { tamam?: boolean; hata?: string; alanlar?: Record<string, string>; degerler?: Record<string, string> } | null;

const telefon = (v: string) => v.replace(/\D/g, "").replace(/^90/, "").replace(/^0/, "");
const TELEFON_HATASI = "Cep telefonu numarasını 05XX XXX XX XX biçiminde yazın.";

/** T.C. kimlik numarasının biçimini ve denetim hanelerini doğrular. */
function tcGecerli(v: string): boolean {
  if (!/^[1-9]\d{10}$/.test(v)) return false;
  const h = [...v].map(Number);
  const tek = h[0] + h[2] + h[4] + h[6] + h[8];
  const cift = h[1] + h[3] + h[5] + h[7];
  if ((((tek * 7 - cift) % 10) + 10) % 10 !== h[9]) return false;
  return h.slice(0, 10).reduce((a, b) => a + b, 0) % 10 === h[10];
}

const semasi = z
  .object({
  tur: z.enum(Object.keys(BASVURU_TURLERI) as [keyof typeof BASVURU_TURLERI, ...(keyof typeof BASVURU_TURLERI)[]]),
  ogrenciAd: z.string().trim().min(5, "Öğrencinin adını ve soyadını yazın.").max(120),
  sinif: z.union([z.literal(""), z.enum(BASVURU_SINIFLARI, { message: "Sınıf seçin." })]),
  mevcutOkul: z.string().trim().max(160),
  tcKimlik: z.string().transform((v) => v.replace(/\s/g, "")),
  ogrenciTelefon: z.string().transform(telefon),
  sinavOturumu: z.string().trim().max(120),
  veliAd: z.string().trim().max(120),
  veliTelefon: z.string().transform(telefon),
  veliEposta: z.union([z.literal(""), z.email("E-posta adresi geçersiz.").max(160)]),
  mesaj: z.string().trim().max(1000),
  kvkk: z.literal("on", { message: "Devam etmek için onay kutusunu işaretleyin." }),
  iletiIzni: z.literal("on", { message: "Devam etmek için onay kutusunu işaretleyin." }),
  })
  .superRefine((d, ctx) => {
    const hata = (alan: string, message: string) => ctx.addIssue({ code: "custom", path: [alan], message });
    // İki formda da zorunlu: telefon ve okul.
    if (!/^5\d{9}$/.test(d.ogrenciTelefon)) hata("ogrenciTelefon", TELEFON_HATASI);
    if (d.mevcutOkul.length < 2) hata("mevcutOkul", "Okulun adını yazın.");
    if (d.tur === "erken_kayit") {
      if (!d.sinif) hata("sinif", "Sınıf seçin.");
      return;
    }
    // Bursluluk sınavına özel alanlar.
    if (d.sinif && !BURSLULUK_SINIFLARI.includes(d.sinif)) hata("sinif", "Bursluluk sınavına 8 ve 9. sınıflar başvurabilir.");
    if (!tcGecerli(d.tcKimlik)) hata("tcKimlik", "11 haneli T.C. kimlik numarasını kontrol edin.");
    if (d.veliAd.length < 5) hata("veliAd", "Velinin adını ve soyadını yazın.");
    if (!/^5\d{9}$/.test(d.veliTelefon)) hata("veliTelefon", TELEFON_HATASI);
    if (SINAV_OTURUMLARI.length > 0 && !SINAV_OTURUMLARI.includes(d.sinavOturumu)) hata("sinavOturumu", "Sınav oturumu seçin.");
  });

const ALANLAR = ["ogrenciAd", "tcKimlik", "ogrenciTelefon", "sinif", "mevcutOkul", "sinavOturumu", "veliAd", "veliTelefon", "veliEposta", "mesaj"] as const;

export async function basvuruGonder(_: BasvuruDurumu, form: FormData): Promise<BasvuruDurumu> {
  const degerler: Record<string, string> = {};
  for (const a of ALANLAR) degerler[a] = String(form.get(a) ?? "").slice(0, 1000);

  // Bot koruması 1: insanlara görünmeyen tuzak alan dolduysa sessizce "başarılı" de.
  if (String(form.get("web_sitesi") ?? "") !== "") return { tamam: true };

  // Bot koruması 2: imzalı zaman damgası; 3 saniyeden hızlı ya da 6 saatten eski gönderimler reddedilir.
  const [t, imza] = String(form.get("damga") ?? "").split(".");
  const gecen = Date.now() - Number(t);
  if (!t || !imza || !imzaDogru(`form:${t}`, imza) || !(gecen < 6 * 3600 * 1000)) {
    return { hata: "Form süresi dolmuş. Lütfen sayfayı yenileyip yeniden deneyin.", degerler };
  }
  if (gecen < 3000) return { hata: "Form çok hızlı gönderildi. Lütfen birkaç saniye sonra yeniden deneyin.", degerler };

  const s = semasi.safeParse({
    tur: form.get("tur"),
    ...degerler,
    veliEposta: degerler.veliEposta.trim(),
    kvkk: form.get("kvkk") ?? "",
    iletiIzni: form.get("iletiIzni") ?? "",
  });
  if (!s.success) {
    const alanlar: Record<string, string> = {};
    for (const i of s.error.issues) alanlar[String(i.path[0])] ??= i.message;
    return { hata: "Lütfen işaretli alanları düzeltin.", alanlar, degerler };
  }

  // Bot koruması 3: aynı adresten saatte en çok 5 başvuru.
  if (!(await hizSiniri(`basvuru:${await istemciIp()}`, 5, 3600))) {
    return { hata: "Kısa sürede çok fazla başvuru gönderildi. Lütfen daha sonra yeniden deneyin ya da bizi arayın.", degerler };
  }

  const burs = s.data.tur === "bursluluk";
  const db = await vt();
  await db.insert(schema.basvurular).values({
    tcKimlik: burs ? s.data.tcKimlik : "",
    ogrenciTelefon: `0${s.data.ogrenciTelefon}`,
    sinavOturumu: burs && SINAV_OTURUMLARI.length > 0 ? s.data.sinavOturumu : "",
    iletiIzniZamani: new Date(),
    tur: s.data.tur,
    ogrenciAd: s.data.ogrenciAd,
    sinif: s.data.sinif,
    mevcutOkul: s.data.mevcutOkul,
    veliAd: burs ? s.data.veliAd : "",
    veliTelefon: burs ? `0${s.data.veliTelefon}` : "",
    veliEposta: burs ? s.data.veliEposta : "",
    mesaj: "",
    kvkkOnayZamani: new Date(),
  });
  return { tamam: true };
}
