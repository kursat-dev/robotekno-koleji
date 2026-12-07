/**
 * Tek seferlik: eski sitedeki (roboteknokoleji.com/kadromuz) kadro listesini ve fotoğrafları yeni veritabanına aktarır.
 * Fotoğraflar Vercel Blob'a (public depo) kopyalanır. Yeniden çalıştırılabilir: var olan kişiyi yeniden eklemez,
 * yalnızca fotoğrafı eksik olanların fotoğrafını tamamlar.
 * Kullanım: npx tsx --env-file=.env.local scripts/kadro-aktar.ts
 */
import { randomBytes } from "node:crypto";
import { put } from "@vercel/blob";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../src/db/schema";

const U = "https://roboteknokoleji.com/wp-content/uploads/";
const KADRO: [string, string, string | null][] = [
  ["Tuğrul Ünal", "Kampüs Müdürü", "2022/12/Fotograflar_0001_SMM01622.jpg"],
  ["Ahmet Hakan Ünal", "Kurucu Müdür", "2022/11/17.jpg"],
  ["Ümit Fazıl Bayram", "Kurum Müdürü / İngilizce Öğretmeni", "2022/10/SMM00512.jpg"],
  ["Betül Dursun", "Türk Dili ve Edebiyatı / Müdür Yardımcısı", "2022/12/Fotograflar_0009_SMM01600.jpg"],
  ["Aleyna Mutlu", "Psikolojik Danışman / Rehberlik Öğretmeni", "2025/09/MUTLU.png"],
  ["Emre Sarıgan", "Beden Eğitimi / Müdür Yardımcısı", "2025/04/Adsiz-300-x-240-piksel-11.png"],
  ["Yasemin Yılmaz", "Tarih Öğretmeni", "2024/08/yasemin-yilmaz-scaled.jpg"],
  ["Elif Zehra Erol", "Psikolojik Danışman / Rehberlik Öğretmeni", "2025/04/ELIF-ZEHRA-OK.png"],
  ["Elif Ünal", "Tarih Öğretmeni", "2024/04/elif.jpeg"],
  ["Emel Köksal", "Kimya Öğretmeni", "2022/10/7.jpg"],
  ["Fatma Pervan", "Fen Bilimleri Öğretmeni", "2024/04/fatma.jpeg"],
  ["Havva Akdoğan", "Biyoloji Öğretmeni", "2025/09/hhh.png"],
  ["Muhammet Şahin", "Elektrik Elektronik Öğretmeni", "2025/09/muhammet-hoca.png"],
  ["Metin Yıldırım", "Elektrik-Elektronik Teknolojisi Öğretmeni", "2022/10/24.jpg"],
  ["Merve Türk", "Türk Dili ve Edebiyatı Öğretmeni", "2024/04/merve.jpeg"],
  ["Tuğba İlyas", "Matematik Öğretmeni", "2025/04/Adsiz-300-x-240-piksel-2.png"],
  ["Selma Yılmaz", "İngilizce Öğretmeni", "2025/09/selma.png"],
  ["Ömer Can Aydın", "Coğrafya Öğretmeni", "2025/09/Adsiz-300-x-240-piksel-1.png"],
  ["Feyza Baltürk", "Elektrik-Elektronik Mühendisi", "2025/09/Adsiz-300-x-240-piksel-8.png"],
  ["Sevgül Karabacak", "Türk Dili ve Edebiyatı Öğretmeni", "2025/09/Adsiz-300-x-240-piksel-3.png"],
  ["Zafer Karbuz", "Matematik Öğretmeni", "2022/10/12.jpg"],
  ["Yaren Şimşek", "İngilizce Öğretmeni", "2024/09/yaren.jpeg"],
  ["Asiye Baytar", "Din Kültürü ve Ahlak Bilgisi Öğretmeni", "2025/03/ASIYE-H.png"],
  ["Hülya Karabacak", "Beden Eğitimi ve Spor Öğretmeni", "2022/10/19.jpg"],
  ["Ahmed Salih", "Elektrik-Elektronik Teknolojisi Öğretmeni", "2024/04/Adsiz-300-x-240-piksel-9.png"],
  ["Sinem Çolak", "Felsefe Öğretmeni", "2025/09/Adsiz-300-x-240-piksel-4.png"],
  ["Emine Kurukız", "Türk Dili ve Edebiyatı Öğretmeni", "2025/09/Adsiz-300-x-240-piksel-6.png"],
  ["Halim Boyacı", "Matematik Öğretmeni", "2025/09/Adsiz-300-x-240-piksel-5.png"],
  ["Aleyna Kara", "İngilizce Öğretmeni", "2025/09/A-KARA.png"],
  ["Burcu Kara", "Müzik Öğretmeni", "2025/03/bb.jpg"],
  // Eski sayfada unvanı yazmayan ya da fotoğrafı belirsiz olanlar: panelden tamamlanacak.
  ["Tuğba Sarıgan", "", null],
  ["Dilara Güner", "", "2024/04/dilara-1-okkkk-1024x797.jpg"],
  ["İclal İrem Bayraktar", "", "2026/03/irem-h-300x244.png"],
  ["Zerrin Seyis", "Yardımcı Personel", "2022/10/30.jpg"],
  ["Şengül Bıyıklı", "Yardımcı Personel", "2022/11/22.jpg"],
  ["Emrah Kuşdil", "Kantin Sorumlusu", "2022/12/Fotograflar_0000_SMM01624.jpg"],
];

function tur(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8) return { uzanti: "jpg", mime: "image/jpeg" };
  if (b.subarray(1, 4).toString() === "PNG") return { uzanti: "png", mime: "image/png" };
  if (b.toString("ascii", 8, 12) === "WEBP") return { uzanti: "webp", mime: "image/webp" };
  return null;
}

async function main() {
  if (!process.env.DATABASE_URL || !process.env.BLOB_READ_WRITE_TOKEN) throw new Error("DATABASE_URL ve BLOB_READ_WRITE_TOKEN gerekli.");
  const istemci = postgres(process.env.DATABASE_URL, { max: 1 });
  const db = drizzle(istemci, { schema });
  const mevcut = new Map((await db.select().from(schema.kadro)).map((k) => [k.ad, k]));

  let sira = 0;
  for (const [ad, unvan, foto] of KADRO) {
    sira += 10;
    const kayit = mevcut.get(ad);
    if (kayit?.gorsel) continue;
    let gorsel: string | null = null;
    if (foto) {
      try {
        const yanit = await fetch(U + foto, { headers: { "User-Agent": "Mozilla/5.0 (site tasima)" } });
        if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`);
        const veri = Buffer.from(await yanit.arrayBuffer());
        const t = tur(veri);
        if (!t || veri.length > 8 * 1024 * 1024) throw new Error("tür/boyut uygun değil");
        gorsel = (await put(`gorseller/kadro/${randomBytes(10).toString("hex")}.${t.uzanti}`, veri, { access: "public", contentType: t.mime, addRandomSuffix: false })).url;
      } catch (h) {
        console.log(`  ! ${ad}: fotoğraf alınamadı (${(h as Error).message})`);
      }
      await new Promise((r) => setTimeout(r, 1200));
    }
    if (kayit) {
      if (gorsel) await db.update(schema.kadro).set({ gorsel }).where(eq(schema.kadro.id, kayit.id));
    } else await db.insert(schema.kadro).values({ ad, unvan, gorsel, sira });
    console.log(`${String(sira / 10).padStart(2)} ${ad}${gorsel ? "" : "  (fotoğrafsız)"}`);
  }
  await istemci.end();
}

main().catch((h) => {
  console.error(h.message);
  process.exit(1);
});
