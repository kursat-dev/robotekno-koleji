/** Üretim veritabanına (DATABASE_URL) migrasyonları uygular: npm run db:migrate */
import path from "node:path";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL tanımlı değil.");
  const istemci = postgres(process.env.DATABASE_URL, { max: 1 });
  await migrate(drizzle(istemci), { migrationsFolder: path.join(process.cwd(), "drizzle") });
  await istemci.end();
  console.log("Migrasyonlar uygulandı.");
}

main().catch((h) => {
  console.error(h);
  process.exit(1);
});
