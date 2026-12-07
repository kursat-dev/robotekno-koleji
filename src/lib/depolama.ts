import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

export const EN_BUYUK_GORSEL = 4 * 1024 * 1024;

/** Dosya uzantısına ya da tarayıcının bildirdiği türe güvenilmez; ilk baytlara bakılır. */
function turBelirle(b: Buffer): { uzanti: string; mime: string } | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { uzanti: "jpg", mime: "image/jpeg" };
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return { uzanti: "png", mime: "image/png" };
  if (b.length > 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP")
    return { uzanti: "webp", mime: "image/webp" };
  return null;
}

export async function gorselKaydet(dosya: File): Promise<{ url: string } | { hata: string }> {
  if (dosya.size === 0) return { hata: "Dosya boş." };
  if (dosya.size > EN_BUYUK_GORSEL) return { hata: "Görsel 4 MB'tan büyük olamaz." };
  const veri = Buffer.from(await dosya.arrayBuffer());
  const tur = turBelirle(veri);
  if (!tur) return { hata: "Yalnızca JPG, PNG ya da WebP görseller yüklenebilir." };
  const ad = `${new Date().toISOString().slice(0, 7)}/${randomBytes(12).toString("hex")}.${tur.uzanti}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const sonuc = await put(`gorseller/${ad}`, veri, { access: "public", contentType: tur.mime, addRandomSuffix: false });
    return { url: sonuc.url };
  }
  if (process.env.NODE_ENV === "production") return { hata: "Görsel deposu yapılandırılmamış." };
  const hedef = path.join(process.cwd(), "public", "yuklemeler", ad);
  await mkdir(path.dirname(hedef), { recursive: true });
  await writeFile(hedef, veri);
  return { url: `/yuklemeler/${ad}` };
}

/** Veritabanına yazılacak görsel adresi yalnızca kendi depomuzdan olabilir. */
export function gorselAdresiGecerli(url: string): boolean {
  if (/^\/yuklemeler\/[\w\-/]+\.(jpg|png|webp)$/.test(url)) return true;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}
