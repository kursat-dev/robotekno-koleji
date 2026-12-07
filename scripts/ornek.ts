/**
 * YALNIZCA YEREL GELİŞTİRME: tasarımı görebilmek için açıkça "örnek" yazan yer tutucu kayıtlar ekler.
 * Gerçek veritabanında çalışmaz. Kullanım: npm run ornek (geliştirme sunucusu kapalıyken)
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import * as schema from "../src/db/schema";

const gun = (n: number) => new Date(Date.now() + n * 86400000);
const YAZI =
  "Bu bir yer tutucu metindir. Gerçek içerik yönetim panelinden eklendiğinde bu yazının yerini alacaktır.\n\nİkinci paragraf, yazı sayfasındaki paragraf aralıklarını ve satır uzunluğunu göstermek için buradadır.";

async function main() {
  if (process.env.DATABASE_URL) throw new Error("Örnek veriler yalnızca yerel veritabanına eklenir.");
  mkdirSync(path.join(process.cwd(), ".veri"), { recursive: true });
  const pg = new PGlite(path.join(process.cwd(), ".veri", "pglite"));
  const db = drizzle(pg, { schema });
  await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
  if ((await db.select().from(schema.icerikler).limit(1)).length > 0) {
    console.log("Veritabanında zaten içerik var; örnek eklenmedi.");
    return pg.close();
  }
  const k = (tur: string, n: number, tarih: Date, ek: Partial<typeof schema.icerikler.$inferInsert> = {}) => ({
    tur,
    baslik: `Örnek ${tur === "basari" ? "başarı" : tur} başlığı ${n} (yer tutucu)`,
    slug: `ornek-${tur}-${n}`,
    ozet: "Yer tutucu özet: gerçek içerik eklendiğinde burada bir iki cümlelik özet görünecek.",
    icerik: YAZI,
    tarih,
    ...ek,
  });
  await db.insert(schema.icerikler).values([
    k("haber", 1, gun(-1), { oneCikan: true }),
    k("haber", 2, gun(-4)),
    k("haber", 3, gun(-9)),
    k("haber", 4, gun(-15)),
    k("duyuru", 1, gun(-1)),
    k("duyuru", 2, gun(-3)),
    k("duyuru", 3, gun(-6)),
    k("duyuru", 4, gun(-12)),
    k("etkinlik", 1, gun(6), { yer: "Yer bilgisi (yer tutucu)" }),
    k("etkinlik", 2, gun(14), { yer: "Yer bilgisi (yer tutucu)" }),
    k("etkinlik", 3, gun(-20), { yer: "Yer bilgisi (yer tutucu)" }),
    k("basari", 1, gun(-7)),
    k("basari", 2, gun(-30)),
    k("basari", 3, gun(-60)),
  ]);
  await db.insert(schema.kadro).values(
    [1, 2, 3, 4].map((n) => ({ ad: `Ad Soyad ${n}`, unvan: "Görev / branş (yer tutucu)", sira: n })),
  );
  await pg.close();
  console.log("Örnek kayıtlar eklendi.");
}

main().catch((h) => {
  console.error(h.message);
  process.exit(1);
});
