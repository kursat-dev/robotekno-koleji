import "server-only";
import { cache } from "react";
import { and, eq, gt, lt } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { vt, schema } from "@/db";
import { rastgeleAnahtar, sha256 } from "./guvenlik";
import { CEREZ } from "./cerez";

const SURE_SN = 60 * 60 * 12; // 12 saat

export async function oturumAc(yoneticiId: number): Promise<void> {
  const db = await vt();
  const anahtar = rastgeleAnahtar();
  const sonKullanma = new Date(Date.now() + SURE_SN * 1000);
  await db.delete(schema.oturumlar).where(lt(schema.oturumlar.sonKullanma, new Date()));
  await db.insert(schema.oturumlar).values({ id: sha256(anahtar), yoneticiId, sonKullanma });
  (await cookies()).set(CEREZ, anahtar, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SURE_SN,
  });
}

export async function oturumKapat(): Promise<void> {
  const c = await cookies();
  const anahtar = c.get(CEREZ)?.value;
  if (anahtar) {
    const db = await vt();
    await db.delete(schema.oturumlar).where(eq(schema.oturumlar.id, sha256(anahtar)));
  }
  c.delete(CEREZ);
}

export async function digerOturumlariKapat(yoneticiId: number): Promise<void> {
  const anahtar = (await cookies()).get(CEREZ)?.value;
  const db = await vt();
  const hepsi = await db.select({ id: schema.oturumlar.id }).from(schema.oturumlar).where(eq(schema.oturumlar.yoneticiId, yoneticiId));
  const benim = anahtar ? sha256(anahtar) : "";
  for (const o of hepsi) if (o.id !== benim) await db.delete(schema.oturumlar).where(eq(schema.oturumlar.id, o.id));
}

/** Geçerli oturumun yöneticisi; yoksa null. Aynı istekte bir kez sorgulanır. */
export const yonetici = cache(async () => {
  const anahtar = (await cookies()).get(CEREZ)?.value;
  if (!anahtar) return null;
  const db = await vt();
  const [satir] = await db
    .select({ id: schema.yoneticiler.id, eposta: schema.yoneticiler.eposta, ad: schema.yoneticiler.ad })
    .from(schema.oturumlar)
    .innerJoin(schema.yoneticiler, eq(schema.yoneticiler.id, schema.oturumlar.yoneticiId))
    .where(and(eq(schema.oturumlar.id, sha256(anahtar)), gt(schema.oturumlar.sonKullanma, new Date())));
  return satir ?? null;
});

/** Yönetim sayfaları ve eylemleri için: oturum yoksa giriş sayfasına yollar. */
export async function yoneticiGerekli() {
  const y = await yonetici();
  if (!y) redirect("/kurumyetkilipaneli/giris");
  return y;
}
