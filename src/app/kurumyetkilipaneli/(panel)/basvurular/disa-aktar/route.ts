import { desc, eq } from "drizzle-orm";
import { vt, schema } from "@/db";
import { tarihYaz } from "@/lib/bicim";
import { yonetici } from "@/lib/oturum";
import { BASVURU_TURLERI, DURUMLAR, type BasvuruTuru, type Durum } from "@/lib/turler";

/** Hücre başındaki = + - @ karakterleri Excel'de formül sayılmasın diye etkisizleştirilir. */
function hucre(deger: string): string {
  const d = /^[=+\-@\t\r]/.test(deger) ? `'${deger}` : deger;
  return `"${d.replace(/"/g, '""')}"`;
}

export async function GET(istek: Request) {
  if (!(await yonetici())) return new Response("Yetkisiz", { status: 401 });
  const turParam = new URL(istek.url).searchParams.get("tur");
  const tur = turParam && turParam in BASVURU_TURLERI ? turParam : null;
  const db = await vt();
  const liste = await db
    .select()
    .from(schema.basvurular)
    .where(tur ? eq(schema.basvurular.tur, tur) : undefined)
    .orderBy(desc(schema.basvurular.olusturma));

  const satirlar = [
    ["Tarih", "Başvuru", "Öğrenci", "T.C. kimlik no", "Öğrenci telefonu", "Sınıf", "Okulu", "Sınav oturumu", "Veli", "Veli telefonu", "E-posta", "Not", "SMS / e-posta izni", "Durum"],
    ...liste.map((b) => [
      tarihYaz(b.olusturma, true),
      BASVURU_TURLERI[b.tur as BasvuruTuru]?.ad ?? b.tur,
      b.ogrenciAd,
      b.tcKimlik,
      b.ogrenciTelefon,
      b.sinif,
      b.mevcutOkul,
      b.sinavOturumu,
      b.veliAd,
      b.veliTelefon,
      b.veliEposta,
      b.mesaj,
      b.iletiIzniZamani ? "Evet" : "Hayır",
      DURUMLAR[b.durum as Durum] ?? b.durum,
    ]),
  ];
  // BOM + noktalı virgül: Türkçe Excel doğrudan, Türkçe karakterler bozulmadan açar.
  const csv = "﻿" + satirlar.map((s) => s.map(hucre).join(";")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="basvurular-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
