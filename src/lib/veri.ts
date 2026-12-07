import "server-only";
import { and, asc, count, desc, eq, gte, ne } from "drizzle-orm";
import { vt, schema } from "@/db";
import type { Tur } from "./turler";

const { icerikler, kadro } = schema;

export async function icerikListesi(tur: Tur, adet = 50, atla = 0) {
  const db = await vt();
  return db
    .select()
    .from(icerikler)
    .where(and(eq(icerikler.tur, tur), eq(icerikler.yayinda, true)))
    .orderBy(desc(icerikler.tarih), desc(icerikler.id))
    .limit(adet)
    .offset(atla);
}

export async function icerikSayisi(tur: Tur) {
  const db = await vt();
  const [s] = await db
    .select({ n: count() })
    .from(icerikler)
    .where(and(eq(icerikler.tur, tur), eq(icerikler.yayinda, true)));
  return s.n;
}

export async function icerikGetir(tur: Tur, slug: string) {
  const db = await vt();
  const [s] = await db
    .select()
    .from(icerikler)
    .where(and(eq(icerikler.tur, tur), eq(icerikler.slug, slug), eq(icerikler.yayinda, true)));
  return s ?? null;
}

export async function digerIcerikler(tur: Tur, haricId: number, adet = 3) {
  const db = await vt();
  return db
    .select()
    .from(icerikler)
    .where(and(eq(icerikler.tur, tur), eq(icerikler.yayinda, true), ne(icerikler.id, haricId)))
    .orderBy(desc(icerikler.tarih))
    .limit(adet);
}

/** Öne çıkan haber: işaretli olan en yeni haber; yoksa en yeni haber. */
export async function oneCikanHaber() {
  const db = await vt();
  const [s] = await db
    .select()
    .from(icerikler)
    .where(and(eq(icerikler.tur, "haber"), eq(icerikler.yayinda, true)))
    .orderBy(desc(icerikler.oneCikan), desc(icerikler.tarih))
    .limit(1);
  return s ?? null;
}

/** Yaklaşan etkinlikler önce; yoksa en son yapılanlar. */
export async function etkinlikler(adet = 6) {
  const db = await vt();
  const temel = and(eq(icerikler.tur, "etkinlik"), eq(icerikler.yayinda, true));
  const bugun = new Date(Date.now() - 24 * 3600 * 1000);
  const yaklasan = await db
    .select()
    .from(icerikler)
    .where(and(temel, gte(icerikler.tarih, bugun)))
    .orderBy(asc(icerikler.tarih))
    .limit(adet);
  if (yaklasan.length >= adet) return yaklasan;
  const gecmis = await db.select().from(icerikler).where(temel).orderBy(desc(icerikler.tarih)).limit(adet);
  const idler = new Set(yaklasan.map((e) => e.id));
  return [...yaklasan, ...gecmis.filter((e) => !idler.has(e.id))].slice(0, adet);
}

export async function kadroListesi(adet = 200) {
  const db = await vt();
  return db.select().from(kadro).where(eq(kadro.yayinda, true)).orderBy(asc(kadro.sira), asc(kadro.id)).limit(adet);
}
