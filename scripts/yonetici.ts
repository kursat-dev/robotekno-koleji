/**
 * Yönetici hesabı oluşturur ya da şifresini sıfırlar.
 * Kullanım: npm run yonetici -- eposta@ornek.com "Ad Soyad"
 * Şifre sorulur (ya da YONETICI_SIFRE ortam değişkeninden okunur). Yerel veritabanında çalışırken geliştirme sunucusunu durdurun.
 */
import { randomBytes, scrypt } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { eq } from "drizzle-orm";
import * as schema from "../src/db/schema";

async function main() {
  const [eposta, ad = ""] = process.argv.slice(2);
  if (!eposta?.includes("@")) throw new Error('Kullanım: npm run yonetici -- eposta@ornek.com "Ad Soyad"');
  let sifre = process.env.YONETICI_SIFRE ?? "";
  if (!sifre) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    sifre = await rl.question("Şifre (en az 12 karakter): ");
    rl.close();
  }
  if (sifre.length < 12) throw new Error("Şifre en az 12 karakter olmalı.");

  const N = 32768;
  const tuz = randomBytes(16);
  const ozet = await new Promise<Buffer>((coz, reddet) =>
    scrypt(sifre.normalize("NFKC"), tuz, 64, { N, r: 8, p: 1, maxmem: 128 * N * 8 * 2 }, (h, a) => (h ? reddet(h) : coz(a))),
  );
  const sifreHash = `scrypt$${N}$${tuz.toString("base64")}$${ozet.toString("base64")}`;
  const deger = { eposta: eposta.toLowerCase(), ad, sifreHash };

  if (process.env.DATABASE_URL) {
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const { default: postgres } = await import("postgres");
    const istemci = postgres(process.env.DATABASE_URL, { max: 1 });
    const db = drizzle(istemci, { schema });
    await db.insert(schema.yoneticiler).values(deger).onConflictDoUpdate({ target: schema.yoneticiler.eposta, set: { sifreHash, ...(ad ? { ad } : {}) } });
    await db.delete(schema.oturumlar).where(eq(schema.oturumlar.yoneticiId, (await db.select().from(schema.yoneticiler).where(eq(schema.yoneticiler.eposta, deger.eposta)))[0].id));
    await istemci.end();
  } else {
    const { PGlite } = await import("@electric-sql/pglite");
    const { drizzle } = await import("drizzle-orm/pglite");
    const { migrate } = await import("drizzle-orm/pglite/migrator");
    mkdirSync(path.join(process.cwd(), ".veri"), { recursive: true });
    const pg = new PGlite(path.join(process.cwd(), ".veri", "pglite"));
    const db = drizzle(pg, { schema });
    await migrate(db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
    await db.insert(schema.yoneticiler).values(deger).onConflictDoUpdate({ target: schema.yoneticiler.eposta, set: { sifreHash, ...(ad ? { ad } : {}) } });
    await pg.close();
  }
  console.log(`Tamam: ${deger.eposta} hesabı hazır.`);
}

main().catch((h) => {
  console.error(h.message);
  process.exit(1);
});
