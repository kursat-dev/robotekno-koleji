import "server-only";
import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { sql } from "drizzle-orm";
import { headers } from "next/headers";
import { vt, schema } from "@/db";

const N = 32768;
const R = 8;
const P = 1;
const UZUNLUK = 64;

function turet(sifre: string, tuz: Buffer, n = N): Promise<Buffer> {
  return new Promise((coz, reddet) =>
    scrypt(sifre.normalize("NFKC"), tuz, UZUNLUK, { N: n, r: R, p: P, maxmem: 128 * n * R * 2 }, (h, anahtar) =>
      h ? reddet(h) : coz(anahtar),
    ),
  );
}

export async function sifreHashle(sifre: string): Promise<string> {
  const tuz = randomBytes(16);
  const ozet = await turet(sifre, tuz);
  return `scrypt$${N}$${tuz.toString("base64")}$${ozet.toString("base64")}`;
}

export async function sifreDogrula(sifre: string, kayit: string): Promise<boolean> {
  const [alg, n, tuz, ozet] = kayit.split("$");
  if (alg !== "scrypt" || !n || !tuz || !ozet) return false;
  const beklenen = Buffer.from(ozet, "base64");
  const hesaplanan = await turet(sifre, Buffer.from(tuz, "base64"), Number(n));
  return beklenen.length === hesaplanan.length && timingSafeEqual(beklenen, hesaplanan);
}

/** Kullanıcı bulunamadığında da aynı süre harcansın diye kullanılan sahte doğrulama. */
export async function sahteDogrula(sifre: string): Promise<void> {
  await turet(sifre, Buffer.alloc(16));
}

export function sha256(deger: string): string {
  return createHash("sha256").update(deger).digest("hex");
}

export function rastgeleAnahtar(bayt = 32): string {
  return randomBytes(bayt).toString("base64url");
}

function gizli(): string {
  const g = process.env.GIZLI_ANAHTAR;
  if (g && g.length >= 32) return g;
  if (process.env.NODE_ENV === "production") throw new Error("GIZLI_ANAHTAR tanımlı değil ya da çok kısa.");
  return "yalnizca-yerel-gelistirme-icin-gizli-anahtar";
}

export function imzala(deger: string): string {
  return createHmac("sha256", gizli()).update(deger).digest("base64url");
}

export function imzaDogru(deger: string, imza: string): boolean {
  const a = Buffer.from(imzala(deger));
  const b = Buffer.from(imza);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function istemciIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "bilinmiyor";
}

/**
 * Sabit pencereli hız sınırı. İzin varsa true döner ve sayacı artırır.
 * Anahtarlar özetlenerek saklanır (IP adresi düz metin tutulmaz).
 */
export async function hizSiniri(anahtar: string, enFazla: number, pencereSn: number): Promise<boolean> {
  const db = await vt();
  const t = schema.hizSinirlari;
  const k = sha256(anahtar);
  const sonraki = new Date(Date.now() + pencereSn * 1000);
  const [satir] = await db
    .insert(t)
    .values({ anahtar: k, sayac: 1, sifirlanma: sonraki })
    .onConflictDoUpdate({
      target: t.anahtar,
      set: {
        sayac: sql`case when ${t.sifirlanma} < now() then 1 else ${t.sayac} + 1 end`,
        sifirlanma: sql`case when ${t.sifirlanma} < now() then ${sonraki.toISOString()}::timestamptz else ${t.sifirlanma} end`,
      },
    })
    .returning({ sayac: t.sayac });
  return satir.sayac <= enFazla;
}

export async function hizSiniriSifirla(anahtar: string): Promise<void> {
  const db = await vt();
  await db.delete(schema.hizSinirlari).where(sql`${schema.hizSinirlari.anahtar} = ${sha256(anahtar)}`);
}
