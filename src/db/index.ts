import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

export type Vt = PostgresJsDatabase<typeof schema>;

const MIGRASYON = path.join(process.cwd(), "drizzle");

async function baglan(): Promise<Vt> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const { default: postgres } = await import("postgres");
    return drizzle(postgres(url, { max: 5, prepare: false }), { schema });
  }
  if (process.env.NODE_ENV === "production" && !process.env.YEREL_VT) {
    throw new Error("DATABASE_URL tanımlı değil.");
  }
  // Yerel geliştirme: kurulum gerektirmeyen gömülü Postgres (PGlite). Veriler .veri/ klasöründe durur.
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  mkdirSync(path.join(process.cwd(), ".veri"), { recursive: true });
  const vt = drizzle(new PGlite(path.join(process.cwd(), ".veri", "pglite")), { schema });
  await migrate(vt, { migrationsFolder: MIGRASYON });
  return vt as unknown as Vt;
}

const g = globalThis as unknown as { __vt?: Promise<Vt> };

export function vt(): Promise<Vt> {
  return (g.__vt ??= baglan());
}

export { schema };
