import "server-only";
import { imzala } from "./guvenlik";

/** Formla birlikte gönderilen imzalı zaman damgası (bot koruması). */
export function formDamgasi(): string {
  const t = String(Date.now());
  return `${t}.${imzala(`form:${t}`)}`;
}
